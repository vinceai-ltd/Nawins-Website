import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "../_core/cookies";
import { systemRouter } from "../_core/systemRouter";
import { publicProcedure, router } from "../_core/trpc";
import { z } from "zod";
import {
  completeTaskById, createJobApplication, createNewsletterSubscription,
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
import { clientManagerRouter } from "./clientManager.router";
 
// ─── Safe HubSpot helper: inline fetch, never throws ────────────────────────
async function pushLeadToHubSpot(data: {
  name: string; email: string; phone?: string;
  subject?: string; message?: string;
  stageId?: string; pipeline?: string;
}) {
  const PAT = process.env.HUBSPOT_ACCESS_TOKEN;
  if (!PAT) { console.warn("[HubSpot] HUBSPOT_ACCESS_TOKEN not set — skipping"); return; }
 
  const base = "https://api.hubapi.com";
  const h = { Authorization: `Bearer ${PAT}`, "Content-Type": "application/json" };
 
  try {
    // 1. Find or create contact
    const searchRes = await fetch(`${base}/crm/v3/objects/contacts/search`, {
      method: "POST", headers: h,
      body: JSON.stringify({ filterGroups: [{ filters: [{ propertyName: "email", operator: "EQ", value: data.email }] }], limit: 1 }),
    });
    const searchJson = await searchRes.json() as any;
    let contactId: string | null = searchJson?.results?.[0]?.id ?? null;
 
    const props = {
      email: data.email,
      firstname: data.name.split(" ")[0] || data.name,
      lastname: data.name.split(" ").slice(1).join(" ") || "",
      phone: data.phone || "",
      message: data.message || "",
    };
 
    if (contactId) {
      await fetch(`${base}/crm/v3/objects/contacts/${contactId}`, {
        method: "PATCH", headers: h, body: JSON.stringify({ properties: props }),
      });
    } else {
      const createRes = await fetch(`${base}/crm/v3/objects/contacts`, {
        method: "POST", headers: h, body: JSON.stringify({ properties: props }),
      });
      const createJson = await createRes.json() as any;
      contactId = createJson?.id ?? null;
    }
 
    // 2. Create deal + associate
    if (contactId && data.stageId) {
      const dealRes = await fetch(`${base}/crm/v3/objects/deals`, {
        method: "POST", headers: h,
        body: JSON.stringify({ properties: {
          dealname: `${data.name} - ${data.subject || "Inquiry"}`,
          dealstage: data.stageId,
          pipeline: data.pipeline || "default",
        }}),
      });
      const dealJson = await dealRes.json() as any;
      if (dealJson?.id) {
        await fetch(`${base}/crm/v4/objects/deals/${dealJson.id}/associations/contacts/${contactId}`, {
          method: "PUT", headers: h,
          body: JSON.stringify([{ associationCategory: "HUBSPOT_DEFINED", associationTypeId: 3 }]),
        });
      }
    }
    console.log("[HubSpot] Lead pushed successfully for:", data.email);
  } catch (err) {
    console.error("[HubSpot] Error (non-fatal):", err);
  }
}
 
// ─── Blog admin password check ──────────────────────────────────────────
// NOTE: this mirrors the client-side gate in BlogAdminPage.tsx. Set
// BLOG_ADMIN_PASSWORD in the environment before client handover so the
// password isn't shipped as a hardcoded string.
const BLOG_ADMIN_PASSWORD = process.env.BLOG_ADMIN_PASSWORD || "Nawins@Admin2026";
function assertBlogAdmin(password: string) {
  if (password !== BLOG_ADMIN_PASSWORD) {
    throw new Error("Invalid admin password");
  }
}
// The general admin dashboard (settings, FAQs, partners, destinations,
// testimonials) shares the same password as the blog admin, so site owners
// only need to remember one login.
const assertAdmin = assertBlogAdmin;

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
        name: z.string().min(1),
        email: z.string().email(),
        phone: z.string().optional(),
        subject: z.string().optional(),
        lead_source: z.string().optional(),
        job_role: z.string().optional(),
        landing_page: z.string().optional(),
        message: z.string().max(2000).optional(),
        intakeYear: z.number().optional(),
        utm_source: z.string().optional(),
        utm_medium: z.string().optional(),
        utm_campaign: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        // Push to HubSpot — never throws, never blocks success
        pushLeadToHubSpot({
          name: input.name,
          email: input.email,
          phone: input.phone,
          subject: input.subject,
          message: input.message,
          stageId: process.env.HUBSPOT_DEAL_STAGE_NEW_LEAD_ID,
          pipeline: process.env.HUBSPOT_DEAL_PIPELINE_ID,
        }).catch(e => console.error("[HubSpot] async error:", e));
 
        // WhatsApp via Make.com or n8n — fire and forget
        const webhookUrl = process.env.MAKE_WEBHOOK_URL || process.env.WEBHOOK_URL || process.env.N8N_WEBHOOK_URL;
        if (webhookUrl) {
          fetch(webhookUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              eventType: "INQUIRY_CREATED",
              name: input.name, email: input.email,
              phone: input.phone || "Not provided",
              subject: input.subject || "General Inquiry",
              message: (input.message || "").slice(0, 300),
              source: input.lead_source || "Website",
              time: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
            }),
          }).catch(e => console.warn("[Webhook Alert]:", e));
        }
 
        return { success: true } as const;
      }),
  }),
 
  newsletter: router({
    subscribe: publicProcedure
      .input(z.object({ email: z.string().email(), name: z.string().optional(), interests: z.string().optional() }))
      .mutation(async ({ input }) => {
        try { await createNewsletterSubscription({ email: input.email, name: input.name, interests: input.interests }); }
        catch (e) { console.error("[DB] newsletter:", e); }
        try { await upsertContactOnly({ fullName: input.name || input.email, email: input.email }); }
        catch (e) { console.error("[HubSpot] newsletter:", e); }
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
        try { await createJobApplication({ fullName: input.fullName, email: input.email, phone: input.phone, city: input.city, experience: input.experience, position: input.position, resumeFile: input.resumeFile, coverLetter: input.coverLetter }); }
        catch (e) { console.error("[DB] job app:", e); }
        try {
          await upsertContactAndCreateDeal({ routeKey: "careers", lead: { fullName: input.fullName, email: input.email, phone: input.phone, subject: input.position, lead_source: "careers", job_role: input.position, message: input.coverLetter, utm_source: input.utm_source, utm_medium: input.utm_medium, utm_campaign: input.utm_campaign, landing_page: input.landing_page } });
        } catch (e) { console.error("[HubSpot] careers:", e); }
        try {
          const { sendCareersNotificationEmail } = await import("../_core/email");
          await sendCareersNotificationEmail({ to: ["careers@nawinsedutech.com"], fullName: input.fullName, email: input.email, phone: input.phone, city: input.city, position: input.position, experience: input.experience, coverLetter: input.coverLetter });
        } catch (e) { console.error("[Email] careers:", e); }
        return { success: true } as const;
      }),
  }),
 
  admin: router({
    jobApplications: publicProcedure
      .input(z.object({ position: z.string().optional(), status: z.enum(["New", "Reviewing", "Interview Scheduled", "Selected", "Rejected"]).optional() }).optional())
      .query(async ({ input }) => await getJobApplications(input)),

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
 