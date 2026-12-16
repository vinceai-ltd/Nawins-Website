import { ATTRIBUTION_FIELDS, normalizeAttribution } from "@shared/attribution";
import { nanoid } from "nanoid";
import { TRPCError } from "@trpc/server";
import { COMMISSION_PARTNERS, COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "../_core/cookies";
import { systemRouter } from "../_core/systemRouter";
import { publicProcedure, router } from "../_core/trpc";
import { z } from "zod";
import {
  completeTaskById, createInquiry, deliverInquiry, reserveInquiryDeal, createJobApplication, createNewsletterSubscription,
  createTask, getCourses, getJobApplications, getTasks,
  getTestimonials, getUniversities, getUniversityById, updateTaskStatus,
  getBlogs, getBlogBySlug, getAllBlogsForAdmin, createBlog, updateBlog, deleteBlog, slugifyTitle,
  createTestimonial, updateTestimonial, deleteTestimonial,
  getSiteSettings, upsertSiteSetting,
  getFaqs, getAllFaqsForAdmin, createFaq, updateFaq, deleteFaq,
  getPartnerUniversities, getAllPartnerUniversitiesForAdmin, createPartnerUniversity, updatePartnerUniversity, deletePartnerUniversity,
  getDestinations, getAllDestinationsForAdmin, createDestination, updateDestination, deleteDestination,
  getNewsArticles,
} from "../db";
import { fetchIndustryNews } from "../_core/newsFetcher";
import { upsertContactAndCreateDeal, upsertContactOnly, isHubspotConfigured, type HubspotDeliveryOutcome } from "../_core/hubspot";
import { buildInquiryHandoff, inquiryQualificationFields } from "../_core/inquiryHandoff";
import { getConfiguredWebhookUrl, sendAutomationWebhook } from "../_core/crm";
import { sendLeadNotificationEmail, getSmtpConfig } from "../_core/email";
import { clientManagerRouter } from "./clientManager.router";

function resolveHubspotRouteKey(source?: string): "contact" | "premium-home-form" | "book-consultation" | "careers" {
  const normalized = (source || "").toLowerCase();
  if (normalized.includes("consultation") || normalized.includes("booking")) return "book-consultation";
  if (normalized.includes("home")) return "premium-home-form";
  if (normalized.includes("career")) return "careers";
  return "contact";
}
 
// ─── Blog admin password check ──────────────────────────────────────────
// NOTE: this mirrors the client-side gate in BlogAdminPage.tsx. Set
// BLOG_ADMIN_PASSWORD in the environment before client handover so the
// password isn't shipped as a hardcoded string.
const BLOG_ADMIN_PASSWORD = process.env.BLOG_ADMIN_PASSWORD;
function assertBlogAdmin(password: string) {
  if (!BLOG_ADMIN_PASSWORD) {
    throw new Error("BLOG_ADMIN_PASSWORD is not configured on the server");
  }
  if (password !== BLOG_ADMIN_PASSWORD) {
    throw new Error("Invalid admin password");
  }
}
// The general admin dashboard (settings, FAQs, partners, destinations,
// testimonials) shares the same password as the blog admin, so site owners
// only need to remember one login.
const assertAdmin = assertBlogAdmin;

function inspectSettledDelivery(
  context: string,
  targets: string[],
  results: PromiseSettledResult<unknown>[]
) {
  let succeeded = 0;
  results.forEach((res, idx) => {
    const target = targets[idx] ?? `target_${idx}`;
    if (res.status === "rejected") {
      console.error(`[${context}] ${target} failed`);
    } else if (res.value === false || res.value == null) {
      console.warn(`[${context}] ${target} did not deliver (failed, unconfigured, or skipped)`);
    } else if (target !== "studentEmail") {
      succeeded++;
    }
  });
  if (succeeded === 0) {
    throw new TRPCError({
      code: "SERVICE_UNAVAILABLE",
      message: "We could not receive your submission. Please try again later.",
    });
  }
}

const inquiryInput = z.object({
  nawins_inquiry_id: z.string().regex(/^[A-Za-z0-9_-]{16,64}$/).optional(),
  inquiryId: z.string().regex(/^[A-Za-z0-9_-]{16,64}$/).optional(),
  name: z.string().min(1),
  email: z.string().email().optional().nullable(),
  phone: z.string().optional(),
  subject: z.string().optional(),
  preferredCourse: z.string().optional(),
  ...inquiryQualificationFields,
  lead_source: z.string().nullish(),
  job_role: z.string().optional(),
  landing_page: z.string().nullish(),
  message: z.string().max(2000).optional(),
  intakeYear: z.number().optional(),
  utm_source: z.string().nullish(),
  utm_medium: z.string().nullish(),
  utm_campaign: z.string().nullish(),
  utm_term: z.string().nullish(),
  utm_content: z.string().nullish(),
  commissionPartner: z.enum(COMMISSION_PARTNERS).optional(),
});

type DeliveryStatus = "succeeded" | "failed" | "skipped";
type InquiryDelivery = {
  targets: Record<"hubspot" | "webhook", DeliveryStatus>;
  attempts: number;
  lastAttemptAt: string;
  hubspot?: HubspotDeliveryOutcome;
  dealReserved?: boolean;
};

export async function retryInquiryDelivery(inquiryId: string) {
  const canCreateDeal = isHubspotConfigured() && await reserveInquiryDeal(inquiryId);
  return deliverInquiry(inquiryId, saved =>
    dispatchInquiry(inquiryId, inquiryInput.parse(saved.submission), saved, canCreateDeal)
  );
}

async function dispatchInquiry(
  inquiryId: string,
  input: z.infer<typeof inquiryInput>,
  saved: { delivery: unknown; createdAt: Date },
  canCreateDeal: boolean,
): Promise<InquiryDelivery> {
  const previous = saved.delivery as InquiryDelivery | null;
  const attribution = normalizeAttribution(input);
  const subject = input.subject || input.preferredCourse || "General Inquiry";
  const source = attribution.lead_source ?? "Website";
  const email = input.email ?? null;
  const phone = input.phone?.trim() || undefined;
  const handoff = buildInquiryHandoff(inquiryId, { ...input, phone, subject });
  let hubspot = previous?.hubspot;

  async function attempt(
    target: keyof InquiryDelivery["targets"],
    configured: boolean,
    send: () => Promise<boolean>,
  ): Promise<DeliveryStatus> {
    if (previous?.targets?.[target] === "succeeded") return "succeeded";
    if (target === "hubspot" && !configured && previous?.targets?.hubspot !== "failed") return "skipped";
    try {
      if (configured && await send()) return "succeeded";
    } catch {
      // Keep provider errors and payloads out of application logs.
    }
    console.warn("[inquiries.create] delivery failed", { inquiryId, target });
    return "failed";
  }

  const [crm, webhook] = await Promise.all([
    attempt("hubspot", isHubspotConfigured(), async () => {
      hubspot = await upsertContactAndCreateDeal({
        routeKey: resolveHubspotRouteKey(attribution.lead_source || subject),
        inquiryId,
        canCreateDeal,
        previous: hubspot,
        lead: {
          fullName: input.name, email, phone, subject, message: input.message,
          handoffBrief: handoff.handoff_brief,
          intakeYear: input.intakeYear, job_role: input.job_role,
          commissionPartner: input.commissionPartner, ...attribution,
          lead_source: source,
        },
      });
      return hubspot.deal.status === "succeeded"
        && (!email || hubspot.association === "succeeded");
    }),
    attempt("webhook", Boolean(getConfiguredWebhookUrl()), () =>
      sendAutomationWebhook("INQUIRY_CREATED", {
        inquiryId, nawins_inquiry_id: inquiryId,
        name: input.name, email, phone: phone ?? null, subject,
        ...handoff,
        preferredCourse: input.preferredCourse, intakeYear: input.intakeYear,
        commissionPartner: input.commissionPartner, message: (input.message || "").slice(0, 300),
        ...attribution, lead_source: source,
        timestamp: saved.createdAt.toISOString(),
        time: saved.createdAt.toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
      })),
  ]);
  return {
    targets: { hubspot: crm, webhook },
    attempts: (previous?.attempts ?? 0) + 1,
    lastAttemptAt: new Date().toISOString(),
    hubspot,
    dealReserved: canCreateDeal
      ? !hubspot || hubspot.dealCreation === "uncertain" || hubspot.deal.status === "succeeded"
      : previous?.dealReserved,
  };
}

export const appRouter = router({
  system: systemRouter,
 
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),
 
  universities: router({
    list: publicProcedure.query(async () => await getUniversities()),
    getById: publicProcedure.input(z.object({ id: z.number() })).query(async ({ input }) => await getUniversityById(input.id)),
  }),
 
  courses: router({
    list: publicProcedure.query(async () => await getCourses()),
  }),
 
  inquiries: router({
    create: publicProcedure
      .input(inquiryInput)
      .mutation(async ({ input }) => {
        if (input.nawins_inquiry_id && input.inquiryId && input.nawins_inquiry_id !== input.inquiryId) {
          throw new TRPCError({ code: "BAD_REQUEST", message: "Inquiry IDs must match." });
        }
        const inquiryId = input.nawins_inquiry_id ?? input.inquiryId ?? nanoid();
        const submission = { ...input };
        for (const field of ATTRIBUTION_FIELDS) delete submission[field];
        Object.assign(submission, normalizeAttribution(input));
        try {
          await createInquiry({
            nawins_inquiry_id: inquiryId,
            name: input.name,
            email: input.email ?? null,
            phone: input.phone?.trim(),
            preferredCourse: input.subject || input.preferredCourse || "General Inquiry",
            message: input.message,
            intakeYear: input.intakeYear,
            submission,
          });
          const delivery = await retryInquiryDelivery(inquiryId);
          return {
            success: true,
            inquiryId,
            nawins_inquiry_id: inquiryId,
            delivery: delivery.targets,
          } as const;
        } catch {
          console.error("[inquiries.create] persistence or checkpoint failed", { inquiryId });
          throw new TRPCError({
            code: "SERVICE_UNAVAILABLE",
            message: "We could not confirm your submission. Please retry.",
          });
        }
      }),
  }),
 
  newsletter: router({
    subscribe: publicProcedure
      .input(z.object({ email: z.string().email(), name: z.string().optional(), interests: z.string().optional() }))
      .mutation(async ({ input }) => {
        const results = await Promise.allSettled([
          createNewsletterSubscription({ email: input.email, name: input.name, interests: input.interests }),
          upsertContactOnly({ fullName: input.name || input.email, email: input.email, lead_source: "newsletter" }),
          sendLeadNotificationEmail({
            name: input.name || input.email,
            email: input.email,
            subject: "Newsletter Subscription",
            source: "Blog Newsletter",
            message: input.interests ? `Interests: ${input.interests}` : "Subscribed via blog newsletter",
          }),
        ]);
        inspectSettledDelivery("newsletter.subscribe", ["db", "hubspot", "adminEmail"], results);
        return { success: true };
      }),
  }),
 
  testimonials: router({
    list: publicProcedure.query(async () => await getTestimonials()),
  }),

  blog: router({
    list: publicProcedure.query(async () => await getBlogs()),
    getBySlug: publicProcedure
      .input(z.object({ slug: z.string() }))
      .query(async ({ input }) => await getBlogBySlug(input.slug)),
  }),

  news: router({
    list: publicProcedure
      .input(z.object({ limit: z.number().optional() }).optional())
      .query(async ({ input }) => await getNewsArticles(input?.limit ?? 20)),
  }),

  siteSettings: router({
    list: publicProcedure.query(async () => await getSiteSettings()),
  }),

  faqs: router({
    list: publicProcedure.query(async () => await getFaqs()),
  }),

  partnerUniversities: router({
    list: publicProcedure.query(async () => await getPartnerUniversities()),
  }),

  destinations: router({
    list: publicProcedure.query(async () => await getDestinations()),
  }),
 
  tasks: router({
    list: publicProcedure.input(z.object({ status: z.enum(["pending", "in_progress", "completed"]).optional() }).optional()).query(async ({ input }) => await getTasks(input?.status)),
    create: publicProcedure.input(z.object({ title: z.string().min(1).max(180), description: z.string().max(1200).optional() }))
      .mutation(async ({ input }) => ({ success: true, data: await createTask({ title: input.title, description: input.description, status: "pending" }) })),
    complete: publicProcedure.input(z.object({ id: z.number().int().positive() }))
      .mutation(async ({ input }) => { const t = await completeTaskById(input.id); return t ? { success: true, data: t } as const : { success: false, message: "Task not found" } as const; }),
    updateStatus: publicProcedure.input(z.object({ id: z.number().int().positive(), status: z.enum(["pending", "in_progress", "completed"]) }))
      .mutation(async ({ input }) => { const t = await updateTaskStatus(input.id, input.status); return t ? { success: true, data: t } as const : { success: false, message: "Task not found" } as const; }),
  }),
 
  jobApplications: router({
    create: publicProcedure
      .input(z.object({
        fullName: z.string().min(1), email: z.string().email(), phone: z.string().optional(),
        city: z.string().optional(), experience: z.string().optional(), position: z.string().min(1),
        resumeFile: z.string().optional(), coverLetter: z.string().optional(),
        utm_source: z.string().optional(), utm_medium: z.string().optional(),
        utm_campaign: z.string().optional(), landing_page: z.string().optional(),
        utm_term: z.string().optional(), utm_content: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        const smtpCfg = getSmtpConfig();
        const careerRecipients = Array.from(
          new Set([smtpCfg.adminTo, process.env.CAREERS_EMAIL || "careers@nawinsedutech.com"].filter(Boolean))
        );
        const { sendCareersNotificationEmail } = await import("../_core/email");
        const results = await Promise.allSettled([
          createJobApplication({ fullName: input.fullName, email: input.email, phone: input.phone, city: input.city, experience: input.experience, position: input.position, resumeFile: input.resumeFile, coverLetter: input.coverLetter }),
          upsertContactAndCreateDeal({ routeKey: "careers", lead: { fullName: input.fullName, email: input.email, phone: input.phone, subject: input.position, lead_source: "careers", job_role: input.position, message: input.coverLetter, utm_source: input.utm_source, utm_medium: input.utm_medium, utm_campaign: input.utm_campaign, landing_page: input.landing_page } }).then(({ contact }) => contact.status === "succeeded"),
          sendCareersNotificationEmail({ to: careerRecipients, fullName: input.fullName, email: input.email, phone: input.phone, city: input.city, position: input.position, experience: input.experience, coverLetter: input.coverLetter }),
        ]);
        inspectSettledDelivery("jobApplications.create", ["db", "hubspot", "careersEmail"], results);
        return { success: true } as const;
      }),
  }),
 
  admin: router({
    jobApplications: publicProcedure
      .input(z.object({ password: z.string(), position: z.string().optional(), status: z.enum(["New", "Reviewing", "Interview Scheduled", "Selected", "Rejected"]).optional() }))
      .query(async ({ input }) => {
        assertAdmin(input.password);
        const { password: _pw, ...filters } = input;
        return await getJobApplications(filters);
      }),

    blogs: router({
      list: publicProcedure
        .input(z.object({ password: z.string() }))
        .query(async ({ input }) => { assertBlogAdmin(input.password); return await getAllBlogsForAdmin(); }),

      create: publicProcedure
        .input(z.object({
          password: z.string(),
          title: z.string().min(1),
          slug: z.string().optional(),
          excerpt: z.string().optional(),
          content: z.string().optional(),
          category: z.string().optional(),
          author: z.string().optional(),
          readTime: z.string().optional(),
          imageUrl: z.string().optional(),
          featured: z.boolean().optional(),
          published: z.boolean().optional(),
        }))
        .mutation(async ({ input }) => {
          assertBlogAdmin(input.password);
          const slug = slugifyTitle(input.slug?.trim() || input.title);
          const created = await createBlog({
            title: input.title,
            slug,
            excerpt: input.excerpt,
            content: input.content,
            category: input.category || "General",
            author: input.author || "Nawins Education",
            readTime: input.readTime || "5 min read",
            imageUrl: input.imageUrl,
            featured: input.featured ? 1 : 0,
            published: input.published === false ? 0 : 1,
          } as any);
          return { success: true, data: created } as const;
        }),

      update: publicProcedure
        .input(z.object({
          password: z.string(),
          id: z.number(),
          title: z.string().min(1).optional(),
          slug: z.string().optional(),
          excerpt: z.string().optional(),
          content: z.string().optional(),
          category: z.string().optional(),
          author: z.string().optional(),
          readTime: z.string().optional(),
          imageUrl: z.string().optional(),
          featured: z.boolean().optional(),
          published: z.boolean().optional(),
        }))
        .mutation(async ({ input }) => {
          assertBlogAdmin(input.password);
          const { password, id, featured, published, slug, ...rest } = input;
          const data: Record<string, unknown> = { ...rest };
          if (slug?.trim()) data.slug = slugifyTitle(slug);
          if (featured !== undefined) data.featured = featured ? 1 : 0;
          if (published !== undefined) data.published = published ? 1 : 0;
          const updated = await updateBlog(id, data as any);
          return { success: true, data: updated } as const;
        }),

      delete: publicProcedure
        .input(z.object({ password: z.string(), id: z.number() }))
        .mutation(async ({ input }) => {
          assertBlogAdmin(input.password);
          await deleteBlog(input.id);
          return { success: true } as const;
        }),
    }),

    // Stats/numbers + contact info — stored as flexible key/value pairs.
    settings: router({
      list: publicProcedure
        .input(z.object({ password: z.string() }))
        .query(async ({ input }) => { assertAdmin(input.password); return await getSiteSettings(); }),

      upsert: publicProcedure
        .input(z.object({
          password: z.string(),
          settingKey: z.string().min(1),
          settingValue: z.string().optional(),
          label: z.string().optional(),
          category: z.string().optional(),
        }))
        .mutation(async ({ input }) => {
          assertAdmin(input.password);
          const { password, ...rest } = input;
          const updated = await upsertSiteSetting(rest as any);
          return { success: true, data: updated } as const;
        }),
    }),

    faqs: router({
      list: publicProcedure
        .input(z.object({ password: z.string() }))
        .query(async ({ input }) => { assertAdmin(input.password); return await getAllFaqsForAdmin(); }),

      create: publicProcedure
        .input(z.object({
          password: z.string(), question: z.string().min(1), answer: z.string().min(1),
          category: z.string().optional(), sortOrder: z.number().optional(), published: z.boolean().optional(),
        }))
        .mutation(async ({ input }) => {
          assertAdmin(input.password);
          const { password, published, ...rest } = input;
          const created = await createFaq({ ...rest, published: published === false ? 0 : 1 } as any);
          return { success: true, data: created } as const;
        }),

      update: publicProcedure
        .input(z.object({
          password: z.string(), id: z.number(), question: z.string().optional(), answer: z.string().optional(),
          category: z.string().optional(), sortOrder: z.number().optional(), published: z.boolean().optional(),
        }))
        .mutation(async ({ input }) => {
          assertAdmin(input.password);
          const { password, id, published, ...rest } = input;
          const data: Record<string, unknown> = { ...rest };
          if (published !== undefined) data.published = published ? 1 : 0;
          const updated = await updateFaq(id, data as any);
          return { success: true, data: updated } as const;
        }),

      delete: publicProcedure
        .input(z.object({ password: z.string(), id: z.number() }))
        .mutation(async ({ input }) => { assertAdmin(input.password); await deleteFaq(input.id); return { success: true } as const; }),
    }),

    partnerUniversities: router({
      list: publicProcedure
        .input(z.object({ password: z.string() }))
        .query(async ({ input }) => { assertAdmin(input.password); return await getAllPartnerUniversitiesForAdmin(); }),

      create: publicProcedure
        .input(z.object({
          password: z.string(), name: z.string().min(1), domain: z.string().optional(),
          sortOrder: z.number().optional(), published: z.boolean().optional(),
        }))
        .mutation(async ({ input }) => {
          assertAdmin(input.password);
          const { password, published, ...rest } = input;
          const created = await createPartnerUniversity({ ...rest, published: published === false ? 0 : 1 } as any);
          return { success: true, data: created } as const;
        }),

      update: publicProcedure
        .input(z.object({
          password: z.string(), id: z.number(), name: z.string().optional(), domain: z.string().optional(),
          sortOrder: z.number().optional(), published: z.boolean().optional(),
        }))
        .mutation(async ({ input }) => {
          assertAdmin(input.password);
          const { password, id, published, ...rest } = input;
          const data: Record<string, unknown> = { ...rest };
          if (published !== undefined) data.published = published ? 1 : 0;
          const updated = await updatePartnerUniversity(id, data as any);
          return { success: true, data: updated } as const;
        }),

      delete: publicProcedure
        .input(z.object({ password: z.string(), id: z.number() }))
        .mutation(async ({ input }) => { assertAdmin(input.password); await deletePartnerUniversity(input.id); return { success: true } as const; }),
    }),

    destinations: router({
      list: publicProcedure
        .input(z.object({ password: z.string() }))
        .query(async ({ input }) => { assertAdmin(input.password); return await getAllDestinationsForAdmin(); }),

      create: publicProcedure
        .input(z.object({
          password: z.string(), name: z.string().min(1), flag: z.string().optional(), tag: z.string().optional(),
          universityCount: z.string().optional(), programs: z.string().optional(), imageUrl: z.string().optional(),
          href: z.string().optional(), isPrimary: z.boolean().optional(), sortOrder: z.number().optional(), published: z.boolean().optional(),
        }))
        .mutation(async ({ input }) => {
          assertAdmin(input.password);
          const { password, isPrimary, published, ...rest } = input;
          const created = await createDestination({
            ...rest,
            isPrimary: isPrimary ? 1 : 0,
            published: published === false ? 0 : 1,
          } as any);
          return { success: true, data: created } as const;
        }),

      update: publicProcedure
        .input(z.object({
          password: z.string(), id: z.number(), name: z.string().optional(), flag: z.string().optional(), tag: z.string().optional(),
          universityCount: z.string().optional(), programs: z.string().optional(), imageUrl: z.string().optional(),
          href: z.string().optional(), isPrimary: z.boolean().optional(), sortOrder: z.number().optional(), published: z.boolean().optional(),
        }))
        .mutation(async ({ input }) => {
          assertAdmin(input.password);
          const { password, id, isPrimary, published, ...rest } = input;
          const data: Record<string, unknown> = { ...rest };
          if (isPrimary !== undefined) data.isPrimary = isPrimary ? 1 : 0;
          if (published !== undefined) data.published = published ? 1 : 0;
          const updated = await updateDestination(id, data as any);
          return { success: true, data: updated } as const;
        }),

      delete: publicProcedure
        .input(z.object({ password: z.string(), id: z.number() }))
        .mutation(async ({ input }) => { assertAdmin(input.password); await deleteDestination(input.id); return { success: true } as const; }),
    }),

    testimonials: router({
      list: publicProcedure
        .input(z.object({ password: z.string() }))
        .query(async ({ input }) => { assertAdmin(input.password); return await getTestimonials(); }),

      create: publicProcedure
        .input(z.object({
          password: z.string(), studentName: z.string().min(1), testimonialText: z.string().min(1),
          rating: z.number().optional(), imageUrl: z.string().optional(), universityName: z.string().optional(),
        }))
        .mutation(async ({ input }) => {
          assertAdmin(input.password);
          const { password, ...rest } = input;
          const created = await createTestimonial(rest);
          return { success: true, data: created } as const;
        }),

      update: publicProcedure
        .input(z.object({
          password: z.string(), id: z.number(), studentName: z.string().optional(), testimonialText: z.string().optional(),
          rating: z.number().optional(), imageUrl: z.string().optional(), universityName: z.string().optional(),
        }))
        .mutation(async ({ input }) => {
          assertAdmin(input.password);
          const { password, id, ...rest } = input;
          const updated = await updateTestimonial(id, rest);
          return { success: true, data: updated } as const;
        }),

      delete: publicProcedure
        .input(z.object({ password: z.string(), id: z.number() }))
        .mutation(async ({ input }) => { assertAdmin(input.password); await deleteTestimonial(input.id); return { success: true } as const; }),
    }),

    news: router({
      refreshNow: publicProcedure
        .input(z.object({ password: z.string() }))
        .mutation(async ({ input }) => {
          assertAdmin(input.password);
          const result = await fetchIndustryNews();
          return { success: true, ...result } as const;
        }),
    }),
  }),

  // Instant B2C Student & B2B Partner Hub
  clientManager: clientManagerRouter,
});
 
export type AppRouter = typeof appRouter;
 