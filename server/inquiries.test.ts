import axios from "axios";
import { getPersistedAttribution } from "@/lib/crm";
import { afterEach, describe, expect, it, vi } from "vitest";
import { appRouter } from "./routes/app.router";
import type { TrpcContext } from "./_core/context";
import * as db from "./db";
import * as crm from "./_core/crm";
import { getConfiguredWebhookUrl } from "./_core/crm";
import * as email from "./_core/email";
import { upsertContactAndCreateDeal } from "./_core/hubspot";
import { getSmtpStatus, sendStudentConfirmationEmail } from "./_core/email";

function createPublicContext(): TrpcContext {
  return {
    user: null,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };
}

describe("inquiries.create", () => {
  it("should create an inquiry with valid data", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const persist = vi.spyOn(db, "createInquiry").mockResolvedValueOnce(1);
    const result = await caller.inquiries.create({
      name: "John Doe",
      email: "john@example.com",
      phone: "+44 123 456 7890",
      preferredCourse: "Computer Science",
      message: "Need guidance on September intake.",
      intakeYear: 2026,
    });

    persist.mockRestore();
    expect(result.success).toBe(true);
  });

  it("should handle consultation booking attribution and UTM metadata safely", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const persist = vi.spyOn(db, "createInquiry").mockResolvedValueOnce(1);
    const result = await caller.inquiries.create({
      name: "Priya Sharma",
      email: "priya@example.com",
      phone: "+91 98765 43210",
      subject: "MSc Data Science",
      lead_source: "book-consultation",
      landing_page: "/book-consultation",
      utm_source: "google",
      utm_medium: "cpc",
      utm_campaign: "uk-2027",
      message: "Looking for Sep 2027 UK intake.",
    });

    persist.mockRestore();
    expect(result.success).toBe(true);
  });

  it("forwards partner and attribution fields in inquiry and partner webhooks", async () => {
    vi.stubEnv("CRM_WEBHOOK_URL", "");
    vi.stubEnv("BUILT_IN_CRM_WEBHOOK", "");
    vi.stubEnv("ZAPIER_WEBHOOK_URL", "https://hook.test/phase-one");
    const post = vi.spyOn(axios, "post").mockResolvedValue({ status: 200 });
    const caller = appRouter.createCaller(createPublicContext());
    const attribution = {
      commissionPartner: "Other",
      landing_page: "/campaign",
      utm_source: "google",
      utm_medium: "cpc",
      utm_campaign: "uk-2027",
      utm_term: "study abroad",
      utm_content: "assessment",
    } as const;

    const database = vi.spyOn(db, "getDb").mockResolvedValueOnce({} as NonNullable<Awaited<ReturnType<typeof db.getDb>>>);
    const agency = vi.spyOn(db, "getAgencyByCode").mockResolvedValueOnce({
      id: 1,
      agencyCode: "NAW-AGT-1001",
      agencyName: "Test Agency",
    } as NonNullable<Awaited<ReturnType<typeof db.getAgencyByCode>>>);
    const student = vi.spyOn(db, "createStudent").mockImplementationOnce(async data => ({
      ...data,
      id: 1,
    } as NonNullable<Awaited<ReturnType<typeof db.createStudent>>>));

    try {
      await caller.inquiries.create({ name: "Referrer", email: null, phone: "+12025550101", ...attribution });
      await caller.clientManager.submitPartnerLead({
        agentId: "NAW-AGT-1001",
        fullName: "Partner Student",
        email: "student@example.com",
        phone: "+91 98765 43210",
        ...attribution,
      });

      for (const eventType of ["INQUIRY_CREATED", "PARTNER_LEAD_SUBMITTED"]) {
        expect(post).toHaveBeenCalledWith(
          "https://hook.test/phase-one",
          expect.objectContaining({ eventType, ...attribution, ...(eventType === "INQUIRY_CREATED" ? { email: null, phone: "+12025550101" } : {}) }),
          expect.any(Object),
        );
      }
    } finally {
      database.mockRestore();
      agency.mockRestore();
      student.mockRestore();
      post.mockRestore();
      vi.unstubAllEnvs();
    }
  });

  it("should reject inquiry without name", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    try {
      await caller.inquiries.create({
        name: "",
        email: "john@example.com",
        phone: "+44 123 456 7890",
        preferredCourse: "Computer Science",
        intakeYear: 2026,
      });
      expect.fail("Should have thrown an error");
    } catch (error) {
      expect(error).toBeDefined();
    }
  });

  it("should reject inquiry without email", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    try {
      await caller.inquiries.create({
        name: "John Doe",
        email: "invalid-email",
        phone: "+44 123 456 7890",
        preferredCourse: "Computer Science",
        intakeYear: 2026,
      });
      expect.fail("Should have thrown an error");
    } catch (error) {
      expect(error).toBeDefined();
    }
  });
});

describe("website inquiry identity", () => {
  afterEach(() => vi.restoreAllMocks());

  it("uses a supplied inquiry ID before dispatch and preserves it when retried", async () => {
    vi.spyOn(db, "createInquiry").mockResolvedValue(null);
    vi.spyOn(email, "sendLeadNotificationEmail").mockResolvedValue(false);
    const dispatch = vi.spyOn(crm, "sendAutomationWebhook")
      .mockResolvedValueOnce(false)
      .mockResolvedValueOnce(true);
    const caller = appRouter.createCaller(createPublicContext());
    const input = {
      inquiryId: "test-inquiry-replay-001",
      name: "Test Referral",
      email: null,
      phone: "+12025550101",
      lead_source: "Refer a Friend",
      landing_page: " /campaign ",
      utm_source: "search",
      utm_medium: " ",
      utm_campaign: null,
      utm_content: "",
    };

    await expect(caller.inquiries.create(input)).rejects.toMatchObject({ code: "SERVICE_UNAVAILABLE" });
    await expect(caller.inquiries.create(input)).resolves.toEqual({ success: true, inquiryId: input.inquiryId });
    expect(dispatch).toHaveBeenCalledTimes(2);
    for (const [event, payload] of dispatch.mock.calls) {
      expect(event).toBe("INQUIRY_CREATED");
      expect(payload).toMatchObject({
        inquiryId: input.inquiryId,
        email: null,
        phone: input.phone,
        lead_source: input.lead_source,
        landing_page: "/campaign",
        utm_source: "search",
      });
      for (const key of ["utm_medium", "utm_campaign", "utm_content"]) {
        expect(payload).not.toHaveProperty(key);
      }
    }
  });

  it("allocates different IDs for separate submissions from the same person", async () => {
    vi.spyOn(db, "createInquiry").mockResolvedValue(null);
    vi.spyOn(email, "sendLeadNotificationEmail").mockResolvedValue(false);
    const dispatch = vi.spyOn(crm, "sendAutomationWebhook").mockResolvedValue(true);
    const caller = appRouter.createCaller(createPublicContext());
    const input = { name: "Test Referral", email: null, phone: "+12025550101" };

    const first = await caller.inquiries.create(input);
    const second = await caller.inquiries.create(input);

    expect(first.inquiryId).toMatch(/^[A-Za-z0-9_-]{21}$/);
    expect(second.inquiryId).not.toBe(first.inquiryId);
    expect(dispatch).toHaveBeenNthCalledWith(1, "INQUIRY_CREATED", expect.objectContaining({ inquiryId: first.inquiryId }));
    expect(dispatch).toHaveBeenNthCalledWith(2, "INQUIRY_CREATED", expect.objectContaining({ inquiryId: second.inquiryId }));
  });
});

describe("website campaign snapshot", () => {
  afterEach(() => vi.unstubAllGlobals());

  function stubSession(pathname: string, search: string) {
    const storage = new Map<string, string>();
    const location = { pathname, search };
    vi.stubGlobal("window", { location, sessionStorage: {
      getItem: (key: string) => storage.get(key) ?? null,
      setItem: (key: string, value: string) => storage.set(key, value),
    } });
    return location;
  }

  it("preserves the initial campaign and does not fill missing fields from a later campaign", () => {
    const location = stubSession("/entry", "?utm_source=search&utm_campaign=first&utm_term=%20");
    const snapshot = { landing_page: "/entry", utm_source: "search", utm_campaign: "first" };
    expect(getPersistedAttribution()).toEqual(snapshot);

    location.pathname = "/free-assessment";
    location.search = "?utm_source=email&utm_campaign=second&utm_medium=newsletter";
    expect(getPersistedAttribution()).toEqual(snapshot);
  });

  it("preserves an initial landing with no attributed campaign", () => {
    const location = stubSession("/entry", "");
    expect(getPersistedAttribution()).toEqual({ landing_page: "/entry" });
    location.pathname = "/contact";
    location.search = "?utm_source=email";
    expect(getPersistedAttribution()).toEqual({ landing_page: "/entry" });
  });
});

describe("HubSpot delivery failures", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it.each([
    { route: "inquiries.create", targets: ["db", "hubspot", "adminEmail", "webhook"] },
    { route: "jobApplications.create", targets: ["db", "hubspot", "careersEmail"] },
    { route: "newsletter.subscribe", targets: ["db", "hubspot", "adminEmail"] },
  ] as const)("returns SERVICE_UNAVAILABLE after a failed contact PATCH for $route", async ({ route, targets }) => {
    vi.stubEnv("HUBSPOT_ACCESS_TOKEN", "test-token");
    const fetchMock = vi.fn()
      .mockResolvedValueOnce(Response.json({ results: [{ id: "101" }] }))
      .mockResolvedValueOnce(new Response(null, { status: 500 }));
    vi.stubGlobal("fetch", fetchMock);
    vi.spyOn(db, "createInquiry").mockResolvedValue(null);
    vi.spyOn(db, "createJobApplication").mockResolvedValue(null);
    vi.spyOn(db, "createNewsletterSubscription").mockResolvedValue(null);
    vi.spyOn(crm, "sendAutomationWebhook").mockResolvedValue(false);
    vi.spyOn(email, "sendLeadNotificationEmail").mockResolvedValue(false);
    vi.spyOn(email, "sendCareersNotificationEmail").mockResolvedValue(false);
    const confirmation = vi.spyOn(email, "sendStudentConfirmationEmail").mockResolvedValue(true);
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    const caller = appRouter.createCaller(createPublicContext());
    const lead = { name: "Test Lead", email: "lead@example.com" };
    const submit = {
      "inquiries.create": () => caller.inquiries.create(lead),
      "jobApplications.create": () => caller.jobApplications.create({
        fullName: lead.name, email: lead.email, position: "Counselor",
      }),
      "newsletter.subscribe": () => caller.newsletter.subscribe(lead),
    };

    await expect(submit[route]()).rejects.toMatchObject({
      code: "SERVICE_UNAVAILABLE",
      message: "We could not receive your submission. Please try again later.",
    });
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(fetchMock).toHaveBeenLastCalledWith(
      expect.stringMatching(/contacts\/101$/), expect.objectContaining({ method: "PATCH" }),
    );
    expect(error).toHaveBeenCalledWith("[HubSpot] PATCH request failed (HTTP 500)");
    for (const target of targets) {
      expect(warn).toHaveBeenCalledWith(expect.stringContaining(`[${route}] ${target} did not deliver`));
    }
    if (route === "inquiries.create") expect(confirmation).toHaveBeenCalledOnce();
  });

  it("preserves completed record writes and retries only the failed association", async () => {
    vi.stubEnv("HUBSPOT_ACCESS_TOKEN", "test-token");
    vi.stubEnv("HUBSPOT_DEAL_STAGE_NEW_LEAD_ID", "test-stage");
    const fetchMock = vi.fn()
      .mockResolvedValueOnce(Response.json({ results: [{ id: "101" }] }))
      .mockResolvedValueOnce(new Response(null, { status: 204 }))
      .mockResolvedValueOnce(Response.json({ id: "201" }))
      .mockResolvedValueOnce(new Response(null, { status: 500 }))
      .mockResolvedValueOnce(new Response(null, { status: 204 }));
    vi.stubGlobal("fetch", fetchMock);
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    const params = { routeKey: "contact", lead: { fullName: "Test Lead", email: "lead@example.com" } } as const;

    const previous = await upsertContactAndCreateDeal(params);
    expect(previous).toEqual({
      contact: { status: "succeeded", id: "101" },
      deal: { status: "succeeded", id: "201" },
      association: "failed",
    });
    expect(error).toHaveBeenCalledWith("[HubSpot] Deal association failed after deal sync");

    const retried = await upsertContactAndCreateDeal({ ...params, previous });
    expect(retried).toEqual({ ...previous, association: "succeeded" });
    expect(fetchMock).toHaveBeenCalledTimes(5);
    expect(fetchMock).toHaveBeenLastCalledWith(
      expect.stringMatching(/deals\/201\/associations\/contacts\/101$/),
      expect.objectContaining({ method: "PUT" }),
    );
  });
});

describe("universities.list", () => {
  it("should return a list of universities", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.universities.list();

    expect(Array.isArray(result)).toBe(true);
  });
});

describe("testimonials.list", () => {
  it("should return a list of testimonials", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.testimonials.list();

    expect(Array.isArray(result)).toBe(true);
  });
});

describe("courses.list", () => {
  it("should return a list of courses", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.courses.list();

    expect(Array.isArray(result)).toBe(true);
  });
});

describe("tasks", () => {
  it("should create a task", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.tasks.create({
      title: "Prepare SOP draft",
      description: "First draft for UK application",
    });

    expect(result.success).toBe(true);
  });

  it("should list tasks", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.tasks.list();
    expect(Array.isArray(result)).toBe(true);
  });

  it("should return false when completing a non-existing task", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.tasks.complete({ id: 999999 });
    expect(result.success).toBe(false);
  });

  it("should return false when updating status for non-existing task", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.tasks.updateStatus({
      id: 999999,
      status: "in_progress",
    });
    expect(result.success).toBe(false);
  });
});

describe("CRM & email helpers", () => {
  it("ignores placeholder webhook URLs", () => {
    const prev = process.env.ZAPIER_WEBHOOK_URL;
    process.env.ZAPIER_WEBHOOK_URL = "https://hooks.zapier.com/hooks/catch/your-zapier-hook-id/";
    expect(getConfiguredWebhookUrl()).toBeUndefined();
    if (prev === undefined) delete process.env.ZAPIER_WEBHOOK_URL;
    else process.env.ZAPIER_WEBHOOK_URL = prev;
  });

  it("skips confirmation auto-reply when the referral has no email", async () => {
    const sent = await sendStudentConfirmationEmail({
      name: "Referrer",
      email: "",
      subject: "Referral",
    });
    expect(sent).toBe(false);
  });

  it("reports SMTP configuration status safely", () => {
    const status = getSmtpStatus();
    expect(typeof status.configured).toBe("boolean");
    expect(typeof status.port).toBe("number");
    expect(status.host).toBe("smtp.gmail.com");
  });

  it("reports unavailable inquiry, newsletter, and careers delivery with no downstream targets", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const unavailable = { code: "SERVICE_UNAVAILABLE", message: "We could not receive your submission. Please try again later." };
    await expect(caller.inquiries.create({ name: "Referrer", email: null })).rejects.toMatchObject(unavailable);
    await expect(caller.newsletter.subscribe({
      email: "student@example.com",
      name: "Ananya R.",
      interests: "UK Masters",
    })).rejects.toMatchObject(unavailable);

    await expect(caller.jobApplications.create({
      fullName: "Karthik S.",
      email: "karthik@example.com",
      position: "Student Counsellor",
      city: "Chennai",
    })).rejects.toMatchObject(unavailable);
  });

  it("rejects partner leads when a tracking record cannot be saved", async () => {
    const caller = appRouter.createCaller(createPublicContext());

    await expect(caller.clientManager.submitPartnerLead({
      agentId: "NAW-AGT-1001",
      fullName: "Meera Nair",
      email: "meera@example.com",
      phone: "+91 98765 43210",
      destinationCountry: "UK",
      targetProgram: "MSc Artificial Intelligence",
    })).rejects.toMatchObject({ code: "SERVICE_UNAVAILABLE" });
  });
});
