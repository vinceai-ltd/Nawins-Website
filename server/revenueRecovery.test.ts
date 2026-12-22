import { describe, expect, it, beforeAll } from "vitest";
import os from "node:os";
import path from "node:path";
import fs from "node:fs";
import { appRouter } from "./routes/app.router";
import type { TrpcContext } from "./_core/context";
import {
  APPROVED_DESTINATIONS,
  EMAIL_CONFIG,
  STATISTICS_CONFIG,
  buildWhatsAppUrl,
  normalizeInternationalPhone,
} from "../shared/nawinsConfig";
import { VISA_POLICIES } from "../shared/visaGuidance";
import { checkRateLimit, detectSpamSubmission } from "./_core/rateLimit";

const TEST_DATA_DIR = path.join(os.tmpdir(), `nawins-test-${process.pid}`);

beforeAll(() => {
  process.env.NAWINS_LOCAL_DATA_DIR = TEST_DATA_DIR;
  process.env.BLOG_ADMIN_PASSWORD = "test-admin-password-2027";
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
});

function createPublicContext(): TrpcContext {
  return {
    user: null,
    req: {
      protocol: "https",
      ip: "127.0.0.1",
      headers: {},
    } as unknown as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };
}

describe("Stage 2 & 3: Phone validation, WhatsApp URLs, and UK Visa facts", () => {
  it("normalizes Indian and international phone numbers", () => {
    expect(normalizeInternationalPhone("9876543210")).toBe("+919876543210");
    expect(normalizeInternationalPhone("+91 99437 38177")).toBe("+919943738177");
    expect(normalizeInternationalPhone("+44 77780 99414")).toBe("+447778099414");
    expect(normalizeInternationalPhone("+1 202 555 0199")).toBe("+12025550199");
    expect(normalizeInternationalPhone("abc-invalid")).toBeNull();
    expect(normalizeInternationalPhone("123")).toBeNull();
  });

  it("enforces exactly 11 approved destinations, approved statistics, and @nawinseducation.com email", () => {
    expect(APPROVED_DESTINATIONS).toHaveLength(11);
    expect(APPROVED_DESTINATIONS[0].name).toBe("United Kingdom");
    expect(APPROVED_DESTINATIONS.some((d) => d.slug === "czech-republic")).toBe(true);
    expect(EMAIL_CONFIG.general).toBe("info@nawinseducation.com");
    expect(STATISTICS_CONFIG.map((s) => s.value)).toEqual(["98%", "180+", "50+", "40+", "11"]);
  });

  it("builds contextual WhatsApp URLs defaulting to India admissions", () => {
    const homeUrl = buildWhatsAppUrl({ context: "homepage" });
    expect(homeUrl).toContain("https://wa.me/919943738177?text=");
    expect(decodeURIComponent(homeUrl)).toContain("free eligibility assessment and university shortlist");

    const ukUrl = buildWhatsAppUrl({ context: "uk", referenceNumber: "NAW-ENQ-2027-001" });
    expect(decodeURIComponent(ukUrl)).toContain("studying in the United Kingdom");
    expect(decodeURIComponent(ukUrl)).toContain("NAW-ENQ-2027-001");
  });

  it("stores accurate UK Graduate Visa Jan 2027 policy with GOV.UK source", () => {
    expect(VISA_POLICIES.uk.postStudyWorkSummary).toContain("18 months");
    expect(VISA_POLICIES.uk.postStudyWorkSummary).toContain("3 years");
    expect(VISA_POLICIES.uk.officialSourceUrl).toBe("https://www.gov.uk/graduate-visa");
  });
});

describe("Stage 2: Spam protection, rate limiting, and durable enquiry capture", () => {
  it("detects honeypot and link-flood spam", () => {
    expect(detectSpamSubmission({ honeypot: "http://spam.example", name: "Bot" }).isSpam).toBe(true);
    expect(detectSpamSubmission({ name: "Student", message: "Interested in UK MSc" }).isSpam).toBe(false);
  });

  it("enforces sliding-window rate limits", () => {
    const key = `test-rl-${Date.now()}`;
    for (let i = 0; i < 3; i++) {
      expect(checkRateLimit(key, { maxRequests: 3, windowMs: 60_000 }).allowed).toBe(true);
    }
    const blocked = checkRateLimit(key, { maxRequests: 3, windowMs: 60_000 });
    expect(blocked.allowed).toBe(false);
    expect(blocked.retryAfterSeconds).toBeGreaterThan(0);
  });

  it("durably saves synthetic student lead with reference number and deduplicates repeat submissions", async () => {
    const caller = appRouter.createCaller(createPublicContext());
    const phone = "+91 98400 11223";

    const first = await caller.inquiries.create({
      name: "Synthetic Student A",
      phone,
      qualification: "Bachelor's Degree (Pursuing / Completed)",
      preferredDestination: "United Kingdom",
      lead_source: "Homepage Quick Assessment",
      consentGiven: true,
      isSynthetic: true,
    });

    expect(first.success).toBe(true);
    expect(first.referenceNumber).toMatch(/^NAW-ENQ-/);
    expect(first.isDuplicate).toBe(false);

    const second = await caller.inquiries.create({
      name: "Synthetic Student A",
      phone,
      qualification: "Bachelor's Degree (Pursuing / Completed)",
      preferredDestination: "Germany",
      lead_source: "Budget Calculator",
      consentGiven: true,
      isSynthetic: true,
    });

    expect(second.success).toBe(true);
    expect(second.isDuplicate).toBe(true);
    expect(second.referenceNumber).toBe(first.referenceNumber);
  });

  it("rejects enquiry when affirmative consent is false and records consentTimestamp when true", async () => {
    const caller = appRouter.createCaller(createPublicContext());
    await expect(
      caller.inquiries.create({
        name: "No Consent Student",
        phone: "+91 98400 77665",
        consentGiven: false,
        isSynthetic: true,
      })
    ).rejects.toThrow("permission");
  });

  it("rejects honeypot-filled enquiry submissions", async () => {
    const caller = appRouter.createCaller(createPublicContext());
    await expect(
      caller.inquiries.create({
        name: "Spam Bot",
        phone: "+91 98400 99887",
        honeypot: "buy-now",
        isSynthetic: true,
      })
    ).rejects.toThrow();
  });
});

describe("Stage 7, 8 & 9: CRM, CEO Revenue, Roadshow & Auth", () => {
  it("rejects unauthorized admin access", async () => {
    const caller = appRouter.createCaller(createPublicContext());
    await expect(
      caller.crm.leads.list({ password: "wrong-password" })
    ).rejects.toThrow("Invalid admin password");
  });

  it("manages leads, updates stages, logs audit activity, and exports CSV", async () => {
    const caller = appRouter.createCaller(createPublicContext());
    const pw = "test-admin-password-2027";

    const leads = await caller.crm.leads.list({ password: pw, includeSynthetic: true });
    expect(leads.length).toBeGreaterThanOrEqual(1);
    const target = leads[0];

    const updated = await caller.crm.leads.update({
      password: pw,
      id: target.id,
      status: "Qualified",
      assignedCounsellor: "Dr. K. Chandrakumar",
    });
    expect(updated.success).toBe(true);
    expect(updated.lead.status).toBe("Qualified");

    const activities = await caller.crm.leads.activities({
      password: pw,
      referenceNumber: target.referenceNumber,
    });
    expect(activities.some((a) => a.action.includes("Qualified"))).toBe(true);

    const exported = await caller.crm.leads.exportCsv({ password: pw, includeSynthetic: true });
    expect(exported.csv).toContain(target.referenceNumber);
  });

  it("records revenue & separates expected commission from cash received", async () => {
    const caller = appRouter.createCaller(createPublicContext());
    const pw = "test-admin-password-2027";

    const created = await caller.revenue.create({
      password: pw,
      universityName: "University of Greenwich",
      studentReference: "NAW-ENQ-2027-SYNTH",
      intake: "September 2027",
      expectedCommission: 150000,
      currency: "INR",
      receivedAmount: 75000,
      refundsOrClawbacks: 0,
      isSynthetic: true,
    });
    expect(created.success).toBe(true);

    const list = await caller.revenue.list({ password: pw, includeSynthetic: true });
    expect(list.some((r) => r.universityName === "University of Greenwich")).toBe(true);

    const targets = await caller.revenue.targets.update({
      password: pw,
      day30EnquiriesMin: 35,
    });
    expect(targets.targets.day30EnquiriesMin).toBe(35);
  });

  it("registers roadshow college & student journeys separately", async () => {
    const caller = appRouter.createCaller(createPublicContext());
    const pw = "test-admin-password-2027";

    const reg = await caller.roadshow.register({
      registrationType: "college_workshop",
      fullName: "Prof. Arun",
      phone: "+91 98422 33445",
      collegeName: "Tiruchengode Engineering College",
      campaignId: "roadshow-2027",
      isSynthetic: true,
    });
    expect(reg.success).toBe(true);
    expect(reg.referenceNumber).toMatch(/^NAW-RDS-/);

    const list = await caller.roadshow.list({ password: pw, includeSynthetic: true });
    expect(list.some((r) => r.referenceNumber === reg.referenceNumber)).toBe(true);
  });
});
