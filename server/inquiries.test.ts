import { describe, expect, it } from "vitest";
import { appRouter } from "./routes/app.router";
import type { TrpcContext } from "./_core/context";
import { getConfiguredWebhookUrl } from "./_core/crm";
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

    const result = await caller.inquiries.create({
      name: "John Doe",
      email: "john@example.com",
      phone: "+44 123 456 7890",
      preferredCourse: "Computer Science",
      message: "Need guidance on September intake.",
      intakeYear: 2026,
    });

    expect(result.success).toBe(true);
  });

  it("should handle consultation booking attribution and UTM metadata safely", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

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

    expect(result.success).toBe(true);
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
  it("ignores placeholder webhook URLs from .env.example", () => {
    const prev = process.env.MAKE_WEBHOOK_URL;
    process.env.MAKE_WEBHOOK_URL = "https://hook.eu1.make.com/your-custom-webhook-id";
    expect(getConfiguredWebhookUrl()).toBeUndefined();
    if (prev === undefined) delete process.env.MAKE_WEBHOOK_URL;
    else process.env.MAKE_WEBHOOK_URL = prev;
  });

  it("skips confirmation auto-reply for synthetic referral addresses", async () => {
    const sent = await sendStudentConfirmationEmail({
      name: "Referrer",
      email: "919876543210@referral.nawinsedutech.com",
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

  it("handles newsletter, career application, and partner leads cleanly with no database", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const sub = await caller.newsletter.subscribe({
      email: "student@example.com",
      name: "Ananya R.",
      interests: "UK Masters",
    });
    expect(sub.success).toBe(true);

    const job = await caller.jobApplications.create({
      fullName: "Karthik S.",
      email: "karthik@example.com",
      position: "Student Counsellor",
      city: "Chennai",
    });
    expect(job.success).toBe(true);

    const partnerLead = await caller.clientManager.submitPartnerLead({
      agentId: "NAW-AGT-1001",
      fullName: "Meera Nair",
      email: "meera@example.com",
      phone: "+91 98765 43210",
      destinationCountry: "UK",
      targetProgram: "MSc Artificial Intelligence",
    });
    expect(partnerLead.success).toBe(true);
    expect(partnerLead.studentCode).toMatch(/^NAW-STU-/);
  });
});
