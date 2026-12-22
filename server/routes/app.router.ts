import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "../_core/cookies";
import { systemRouter } from "../_core/systemRouter";
import { publicProcedure, router } from "../_core/trpc";
import { z } from "zod";
import {
  completeTaskById, createInquiry, createJobApplication, createNewsletterSubscription,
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
import { upsertContactAndCreateDeal, upsertContactOnly } from "../_core/hubspot";
import { sendAutomationWebhook } from "../_core/crm";
import { sendLeadNotificationEmail, sendStudentConfirmationEmail, getSmtpConfig } from "../_core/email";
import { clientManagerRouter } from "./clientManager.router";
import { checkRateLimit, detectSpamSubmission } from "../_core/rateLimit";
import { normalizeInternationalPhone } from "../../shared/nawinsConfig";
import {
  LEAD_CATEGORIES,
  LEAD_STAGES,
  createOrDeduplicateLead,
  createRevenueRecord,
  createRoadshowRegistration,
  getBusinessTargets,
  listLeadActivities,
  listLeads,
  listRevenueRecords,
  listRoadshowRegistrations,
  updateBusinessTargets,
  updateLeadDetails,
  updateLeadNotificationStatus,
} from "../services/crmStore";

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
function assertBlogAdmin(password: string) {
  const expected = process.env.BLOG_ADMIN_PASSWORD;
  if (!expected) {
    throw new Error("BLOG_ADMIN_PASSWORD is not configured on the server");
  }
  if (password !== expected) {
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
      console.error(`[${context}] ${target} failed:`, res.reason);
    } else if (res.value === false || res.value === null || res.value === undefined) {
      console.warn(`[${context}] ${target} did not deliver (${String(res.value)})`);
    } else {
      succeeded++;
    }
  });
  return succeeded;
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
      .input(z.object({
        name: z.string().trim().min(2, "Please enter your full name"),
        email: z.string().trim().email("Please enter a valid email address").optional().nullable().or(z.literal("")),
        phone: z.string().trim().optional(),
        qualification: z.string().trim().optional(),
        preferredDestination: z.string().trim().optional(),
        preferredIntake: z.string().trim().optional(),
        budgetRange: z.string().trim().optional(),
        subject: z.string().trim().optional(),
        preferredCourse: z.string().trim().optional(),
        lead_source: z.string().trim().optional(),
        job_role: z.string().trim().optional(),
        landing_page: z.string().trim().optional(),
        message: z.string().max(2000).optional(),
        intakeYear: z.number().optional(),
        utm_source: z.string().trim().optional(),
        utm_medium: z.string().trim().optional(),
        utm_campaign: z.string().trim().optional(),
        utm_term: z.string().trim().optional(),
        utm_content: z.string().trim().optional(),
        category: z.enum(LEAD_CATEGORIES).optional(),
        consentGiven: z.boolean().optional(),
        consentTimestamp: z.string().optional(),
        honeypot: z.string().optional(),
        isSynthetic: z.boolean().optional(),
        commissionPartner: z.enum(["ConnectedHE", "GeeBee", "Edvoy", "AHZ", "Direct", "Other"]).optional(),
      }))
      .mutation(async ({ input, ctx }) => {
        // 1. Spam & rate-limit checks
        const spam = detectSpamSubmission({
          honeypot: input.honeypot,
          name: input.name,
          message: input.message,
        });
        if (spam.isSpam) {
          throw new Error("Submission could not be accepted. Please contact us via WhatsApp if this is an error.");
        }

        const clientIp =
          (ctx.req?.headers?.["x-forwarded-for"] as string | undefined)?.split(",")[0]?.trim() ||
          ctx.req?.ip ||
          "unknown";
        const rateKey = `inquiries:${clientIp}:${input.phone || input.email || input.name}`;
        if (!input.isSynthetic) {
          const rl = checkRateLimit(rateKey, { maxRequests: 10, windowMs: 10 * 60 * 1000 });
          if (!rl.allowed) {
            throw new Error(`Too many requests. Please wait ${rl.retryAfterSeconds} seconds before trying again.`);
          }
        }

        if (input.consentGiven === false) {
          throw new Error("Please confirm permission for our counsellor to contact you before submitting.");
        }

        // 2. Phone normalization & validation
        let normalizedPhone = input.phone?.trim() || "";
        if (normalizedPhone) {
          const parsed = normalizeInternationalPhone(normalizedPhone);
          if (!parsed) {
            throw new Error("Please enter a valid mobile or WhatsApp number with country code (e.g. +91 99437 38177).");
          }
          normalizedPhone = parsed;
        }
        const emailOrEmpty = (input.email || "").trim();
        if (!normalizedPhone && !emailOrEmpty) {
          throw new Error("Please provide a valid WhatsApp/mobile number or email address.");
        }

        const subject = input.subject || input.preferredCourse || "Free Study Abroad Assessment";
        const routeKey = resolveHubspotRouteKey(input.lead_source || subject);

        // 3. Durable persistence FIRST — succeeds independently of email/webhook delivery
        const { lead, isDuplicate, storage } = await createOrDeduplicateLead({
          category: input.category ?? "Student Admissions",
          studentName: input.name,
          phone: normalizedPhone || "Not provided",
          email: emailOrEmpty || null,
          qualification: input.qualification || null,
          preferredCourse: input.preferredCourse || input.subject || null,
          preferredDestination: input.preferredDestination || null,
          preferredIntake: input.preferredIntake || (input.intakeYear ? `Intake ${input.intakeYear}` : null),
          budgetRange: input.budgetRange || null,
          leadSource: input.lead_source || "Website",
          campaign: input.utm_campaign || null,
          landingPage: input.landing_page || null,
          utmSource: input.utm_source || null,
          utmMedium: input.utm_medium || null,
          utmCampaign: input.utm_campaign || null,
          utmContent: input.utm_content || null,
          internalNotes: input.message || null,
          consentGiven: true,
          consentTimestamp: input.consentTimestamp || new Date().toISOString(),
          isSynthetic: Boolean(input.isSynthetic),
        });

        // Also mirror to legacy `inquiries` MySQL table if DB is available (non-fatal)
        await createInquiry({
          name: input.name,
          email: emailOrEmpty,
          phone: normalizedPhone || undefined,
          preferredCourse: subject,
          message: `[${lead.referenceNumber}] ${input.message || ""}`.trim(),
          intakeYear: input.intakeYear,
        });

        // 4. Fan-out notifications (skip real external sends for synthetic test records)
        let notificationStatus: "sent" | "pending_retry" | "skipped" = "skipped";
        if (!input.isSynthetic) {
          const notifyResults = await Promise.allSettled([
            emailOrEmpty
              ? upsertContactAndCreateDeal({
                  routeKey,
                  lead: {
                    fullName: input.name,
                    email: emailOrEmpty,
                    phone: normalizedPhone || undefined,
                    subject,
                    message: `[${lead.referenceNumber}] ${input.message || ""}`.trim(),
                    intakeYear: input.intakeYear,
                    lead_source: input.lead_source || "Website",
                    job_role: input.job_role,
                    landing_page: input.landing_page,
                    utm_source: input.utm_source,
                    utm_medium: input.utm_medium,
                    utm_campaign: input.utm_campaign,
                    commissionPartner: input.commissionPartner,
                  },
                })
              : Promise.resolve(false),
            sendLeadNotificationEmail({
              referenceNumber: lead.referenceNumber,
              name: input.name,
              email: emailOrEmpty || "Not provided",
              phone: normalizedPhone || undefined,
              subject,
              source: input.lead_source || "Website",
              message: [
                input.qualification ? `Qualification: ${input.qualification}` : "",
                input.preferredDestination ? `Destination: ${input.preferredDestination}` : "",
                input.message || "",
              ]
                .filter(Boolean)
                .join("\n"),
              utmSource: input.utm_source,
              utmMedium: input.utm_medium,
              utmCampaign: input.utm_campaign,
            }),
            emailOrEmpty
              ? sendStudentConfirmationEmail({
                  name: input.name,
                  email: emailOrEmpty,
                  subject,
                  referenceNumber: lead.referenceNumber,
                })
              : Promise.resolve(false),
            sendAutomationWebhook("INQUIRY_CREATED", {
              referenceNumber: lead.referenceNumber,
              name: input.name,
              email: emailOrEmpty || "Not provided",
              phone: normalizedPhone || "Not provided",
              qualification: input.qualification,
              preferredDestination: input.preferredDestination,
              subject,
              preferredCourse: input.preferredCourse,
              intakeYear: input.intakeYear,
              commissionPartner: input.commissionPartner,
              message: (input.message || "").slice(0, 300),
              lead_source: input.lead_source || "Website",
              landing_page: input.landing_page,
              utm_source: input.utm_source,
              utm_medium: input.utm_medium,
              utm_campaign: input.utm_campaign,
              utm_term: input.utm_term,
              utm_content: input.utm_content,
              time: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
            }),
          ]);
          const deliveredCount = inspectSettledDelivery(
            "inquiries.create",
            ["hubspot", "adminEmail", "studentEmail", "webhook"],
            notifyResults
          );
          notificationStatus = deliveredCount > 0 ? "sent" : "pending_retry";
          await updateLeadNotificationStatus(lead.referenceNumber, notificationStatus, 1);
        } else {
          await updateLeadNotificationStatus(lead.referenceNumber, "skipped", 0);
        }

        return {
          success: true,
          referenceNumber: lead.referenceNumber,
          isDuplicate,
          notificationStatus,
          storage,
        } as const;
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
      }))
      .mutation(async ({ input }) => {
        const smtpCfg = getSmtpConfig();
        const careerRecipients = Array.from(
          new Set([smtpCfg.adminTo, process.env.CAREERS_EMAIL || "careers@nawinseducation.com"].filter(Boolean))
        );
        const { sendCareersNotificationEmail } = await import("../_core/email");
        const results = await Promise.allSettled([
          createJobApplication({ fullName: input.fullName, email: input.email, phone: input.phone, city: input.city, experience: input.experience, position: input.position, resumeFile: input.resumeFile, coverLetter: input.coverLetter }),
          upsertContactAndCreateDeal({ routeKey: "careers", lead: { fullName: input.fullName, email: input.email, phone: input.phone, subject: input.position, lead_source: "careers", job_role: input.position, message: input.coverLetter, utm_source: input.utm_source, utm_medium: input.utm_medium, utm_campaign: input.utm_campaign, landing_page: input.landing_page } }),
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

  // Admissions CRM (Stage 7)
  crm: router({
    leads: router({
      list: publicProcedure
        .input(z.object({
          password: z.string(),
          category: z.enum(LEAD_CATEGORIES).optional(),
          status: z.enum(LEAD_STAGES).optional(),
          assignedCounsellor: z.string().optional(),
          search: z.string().optional(),
          includeSynthetic: z.boolean().optional(),
        }))
        .query(async ({ input }) => {
          assertAdmin(input.password);
          return await listLeads({
            category: input.category,
            status: input.status,
            assignedCounsellor: input.assignedCounsellor,
            search: input.search,
            includeSynthetic: input.includeSynthetic,
          });
        }),

      update: publicProcedure
        .input(z.object({
          password: z.string(),
          id: z.number(),
          status: z.enum(LEAD_STAGES).optional(),
          category: z.enum(LEAD_CATEGORIES).optional(),
          assignedCounsellor: z.string().nullable().optional(),
          nextFollowUp: z.string().nullable().optional(),
          lastContactDate: z.string().nullable().optional(),
          internalNotes: z.string().nullable().optional(),
          lostReason: z.string().nullable().optional(),
          actor: z.string().optional(),
        }))
        .mutation(async ({ input }) => {
          assertAdmin(input.password);
          const { password: _pw, id, ...updates } = input;
          const updated = await updateLeadDetails(id, updates);
          if (!updated) throw new Error("Lead record not found");
          return { success: true, lead: updated } as const;
        }),

      activities: publicProcedure
        .input(z.object({ password: z.string(), referenceNumber: z.string().optional() }))
        .query(async ({ input }) => {
          assertAdmin(input.password);
          return await listLeadActivities(input.referenceNumber);
        }),

      exportCsv: publicProcedure
        .input(z.object({ password: z.string(), includeSynthetic: z.boolean().optional() }))
        .query(async ({ input }) => {
          assertAdmin(input.password);
          const leads = await listLeads({ includeSynthetic: input.includeSynthetic });
          const headers = [
            "Reference", "Category", "Student Name", "Phone", "Email", "Qualification",
            "Preferred Course", "Destination", "Intake", "Budget", "Source", "Campaign",
            "Landing Page", "Assigned Counsellor", "Status", "Next Follow-up", "Created At",
          ];
          const escape = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;
          const lines = [
            headers.join(","),
            ...leads.map((l) =>
              [
                l.referenceNumber, l.category, l.studentName, l.phone, l.email,
                l.qualification, l.preferredCourse, l.preferredDestination, l.preferredIntake,
                l.budgetRange, l.leadSource, l.campaign, l.landingPage, l.assignedCounsellor,
                l.status, l.nextFollowUp, l.createdAt,
              ]
                .map(escape)
                .join(",")
            ),
          ];
          return { csv: lines.join("\n"), count: leads.length };
        }),

      retryNotifications: publicProcedure
        .input(z.object({ password: z.string() }))
        .mutation(async ({ input }) => {
          assertAdmin(input.password);
          const pending = (await listLeads({ includeSynthetic: false })).filter(
            (l) => l.notificationStatus === "pending_retry"
          );
          let retried = 0;
          let sent = 0;
          for (const lead of pending) {
            retried++;
            const ok = await sendLeadNotificationEmail({
              referenceNumber: lead.referenceNumber,
              name: lead.studentName,
              email: lead.email || "Not provided",
              phone: lead.phone,
              subject: lead.preferredCourse || "Student Enquiry",
              source: lead.leadSource || "Website",
              message: lead.internalNotes,
              utmSource: lead.utmSource,
              utmMedium: lead.utmMedium,
              utmCampaign: lead.utmCampaign,
            });
            if (ok) {
              sent++;
              await updateLeadNotificationStatus(lead.referenceNumber, "sent", 1);
            } else {
              await updateLeadNotificationStatus(lead.referenceNumber, "pending_retry", 1);
            }
          }
          return { success: true, retried, sent };
        }),
    }),
  }),

  // CEO Revenue Dashboard & Business Targets (Stage 8)
  revenue: router({
    list: publicProcedure
      .input(z.object({ password: z.string(), includeSynthetic: z.boolean().optional() }))
      .query(async ({ input }) => {
        assertAdmin(input.password);
        return await listRevenueRecords(Boolean(input.includeSynthetic));
      }),

    create: publicProcedure
      .input(z.object({
        password: z.string(),
        universityName: z.string().min(1),
        studentReference: z.string().min(1),
        intake: z.string().min(1),
        expectedCommission: z.number().min(0),
        currency: z.string().default("INR"),
        expectedPaymentDate: z.string().optional().nullable(),
        receivedAmount: z.number().min(0).default(0),
        receivedDate: z.string().optional().nullable(),
        refundsOrClawbacks: z.number().min(0).default(0),
        notes: z.string().optional().nullable(),
        isSynthetic: z.boolean().optional(),
      }))
      .mutation(async ({ input }) => {
        assertAdmin(input.password);
        const { password: _pw, ...rest } = input;
        const created = await createRevenueRecord(rest);
        return { success: true, record: created } as const;
      }),

    targets: router({
      get: publicProcedure
        .input(z.object({ password: z.string() }))
        .query(({ input }) => {
          assertAdmin(input.password);
          return getBusinessTargets();
        }),
      update: publicProcedure
        .input(z.object({
          password: z.string(),
          day30EnquiriesMin: z.number().optional(),
          day30EnquiriesMax: z.number().optional(),
          day60EnquiriesMin: z.number().optional(),
          day60EnquiriesMax: z.number().optional(),
          day60ApplicationsMin: z.number().optional(),
          day60ApplicationsMax: z.number().optional(),
          day90Enquiries: z.number().optional(),
          day90QualifiedLeads: z.number().optional(),
          day90CounsellingCompleted: z.number().optional(),
          day90Applications: z.number().optional(),
          day90Enrolments: z.number().optional(),
          firstResponseMinutes: z.number().optional(),
        }))
        .mutation(({ input }) => {
          assertAdmin(input.password);
          const { password: _pw, ...partial } = input;
          return { success: true, targets: updateBusinessTargets(partial) } as const;
        }),
    }),
  }),

  // College Connect & Roadshow 2027 (Stage 9)
  roadshow: router({
    register: publicProcedure
      .input(z.object({
        registrationType: z.enum(["college_workshop", "student_counselling", "student_event"]),
        fullName: z.string().trim().min(2),
        phone: z.string().trim().min(8),
        email: z.string().trim().email().optional().nullable().or(z.literal("")),
        collegeName: z.string().trim().optional(),
        campaignId: z.string().trim().optional(),
        eventId: z.string().trim().optional(),
        registrationSource: z.string().trim().optional(),
        counsellingInterest: z.string().trim().optional(),
        destination: z.string().trim().optional(),
        qualification: z.string().trim().optional(),
        honeypot: z.string().optional(),
        isSynthetic: z.boolean().optional(),
      }))
      .mutation(async ({ input, ctx }) => {
        const spam = detectSpamSubmission({ honeypot: input.honeypot, name: input.fullName });
        if (spam.isSpam) throw new Error("Invalid submission");

        const normalizedPhone = normalizeInternationalPhone(input.phone);
        if (!normalizedPhone) {
          throw new Error("Please enter a valid mobile or WhatsApp number.");
        }

        const clientIp =
          (ctx.req?.headers?.["x-forwarded-for"] as string | undefined)?.split(",")[0]?.trim() ||
          ctx.req?.ip ||
          "unknown";
        if (!input.isSynthetic) {
          const rl = checkRateLimit(`roadshow:${clientIp}`, { maxRequests: 10, windowMs: 10 * 60 * 1000 });
          if (!rl.allowed) throw new Error(`Please wait ${rl.retryAfterSeconds}s before submitting again.`);
        }

        const reg = await createRoadshowRegistration({
          registrationType: input.registrationType,
          fullName: input.fullName,
          phone: normalizedPhone,
          email: input.email || null,
          collegeName: input.collegeName || null,
          campaignId: input.campaignId || null,
          eventId: input.eventId || null,
          registrationSource: input.registrationSource || "college-connect",
          counsellingInterest: input.counsellingInterest || null,
          destination: input.destination || null,
          qualification: input.qualification || null,
          isSynthetic: Boolean(input.isSynthetic),
        });

        // Also route to CRM under separate categories
        await createOrDeduplicateLead({
          category: input.registrationType === "college_workshop" ? "College Collaboration" : "Student Admissions",
          studentName: input.fullName,
          phone: normalizedPhone,
          email: input.email || null,
          qualification: input.qualification || null,
          preferredDestination: input.destination || null,
          preferredCourse: input.counsellingInterest || null,
          leadSource: input.registrationSource || "College Connect Roadshow 2027",
          campaign: input.campaignId || "roadshow-2027",
          landingPage: "/college-connect",
          internalNotes: [
            input.collegeName ? `College: ${input.collegeName}` : "",
            input.eventId ? `Event: ${input.eventId}` : "",
            `Roadshow Ref: ${reg.referenceNumber}`,
          ]
            .filter(Boolean)
            .join(" | "),
          isSynthetic: Boolean(input.isSynthetic),
        });

        return { success: true, referenceNumber: reg.referenceNumber } as const;
      }),

    list: publicProcedure
      .input(z.object({ password: z.string(), includeSynthetic: z.boolean().optional() }))
      .query(async ({ input }) => {
        assertAdmin(input.password);
        return await listRoadshowRegistrations(Boolean(input.includeSynthetic));
      }),
  }),
});
 
export type AppRouter = typeof appRouter;
 