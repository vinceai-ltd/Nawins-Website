import { execFile } from "node:child_process";
import { promisify } from "node:util";
import axios from "axios";
import { eq } from "drizzle-orm";
import { nanoid } from "nanoid";
import { z } from "zod";
import { buildInquiryHandoff, inquiryQualificationFields } from "./_core/inquiryHandoff";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { inquiries } from "../drizzle/schema";
import * as mail from "./_core/email";
import { upsertContactAndCreateDeal } from "./_core/hubspot";
import { getDb } from "./db";
import { appRouter, retryInquiryDelivery } from "./routes/app.router";
import type { TrpcContext } from "./_core/context";

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("inquiry handoff", () => {
  it.each([
    ["+91 (98765) 43210", "+919876543210", "Asia/Kolkata"],
    ["0044 7700 900123", "+447700900123", "Europe/London"],
    ["+971 50 000 0000", "+971500000000", "Asia/Dubai"],
  ])("formats a phone-only handoff for %s", (phone, international, timeZone) => {
    const qualification = z.object(inquiryQualificationFields).parse({
      destination: "  United Kingdom  ",
      programLevel: " Postgraduate ",
      preferredContactChannel: " WhatsApp ",
      contactTimeZone: ` ${timeZone} `,
      preferredContactTime: " 2027-01-05   4:00 PM ",
      intake: " ",
    });
    const brief = buildInquiryHandoff("fixture-inquiry-123", {
      ...qualification, name: "Test Lead", email: null, phone,
      intakeYear: 2027, message: "Needs   guidance\n on entry requirements.",
    });
    expect(brief).toMatchObject({
      destination: "United Kingdom", program_level: "Postgraduate", intake: "2027",
      preferred_contact_channel: "whatsapp", preferred_contact_time: "2027-01-05 4:00 PM",
      contact_time_zone: timeZone, callback_url: `tel:${international}`,
      whatsapp_url: `https://wa.me/${international.slice(1)}`,
      student_context: "Needs guidance on entry requirements.",
    });
    expect(brief.handoff_brief).toContain("Inquiry ID: fixture-inquiry-123");
    expect(brief.handoff_brief).not.toContain("Email:");
  });

  it("keeps local callbacks, omits ambiguous WhatsApp links and ignores invalid optional signals", () => {
    const qualification = z.object(inquiryQualificationFields).parse({
      contactTimeZone: "Not/AZone", preferredContactChannel: "unknown", destination: null,
    });
    const local = buildInquiryHandoff("fixture-inquiry-123", {
      ...qualification, name: "Test Lead", phone: "07700 900123", preferredCourse: " Computing ",
    });
    expect(local.callback_url).toBe("tel:07700900123");
    expect(local.whatsapp_url).toBeUndefined();
    expect(local.program).toBe("Computing");
    expect(local.handoff_brief).not.toMatch(/Student time zone|Preferred channel|Destination|WhatsApp/);
    expect(buildInquiryHandoff("fixture-inquiry-123", {
      name: "Test Lead", phone: "javascript:123456789",
    }).callback_url).toBeUndefined();
  });
});

describe("unique HubSpot inquiry deals", () => {
  beforeEach(() => {
    vi.stubEnv("HUBSPOT_ACCESS_TOKEN", "test-token");
    vi.stubEnv("HUBSPOT_DEAL_STAGE_NEW_LEAD_ID", "new");
  });

  it("keeps the contact's first-touch attribution and recovers a deal after losing the create response", async () => {
    const id = nanoid();
    const contact = () => Response.json({
      results: [{ id: "101", properties: { lead_source: "website" } }],
    });
    const fetchMock = vi.fn()
      .mockResolvedValueOnce(contact())
      .mockResolvedValueOnce(new Response(null, { status: 204 }))
      .mockRejectedValueOnce(new Error("Simulated connection loss"))
      .mockResolvedValueOnce(Response.json({ total: 1, results: [{ id: "201" }] }))
      .mockResolvedValueOnce(new Response(null, { status: 204 }));
    vi.stubGlobal("fetch", fetchMock);

    const params = {
      inquiryId: id,
      canCreateDeal: true,
      routeKey: "contact",
      lead: {
        fullName: "Test Lead", email: "lead@example.test", phone: " ",
        landing_page: "/later", utm_source: "email", utm_campaign: "follow-up", utm_medium: "",
      },
    } as const;
    const previous = await upsertContactAndCreateDeal(params);
    expect(previous.deal.status).toBe("failed");
    const patch = JSON.parse(fetchMock.mock.calls[1][1].body).properties;
    expect(patch).toEqual({ email: "lead@example.test", firstname: "Test", lastname: "Lead" });
    expect(JSON.parse(fetchMock.mock.calls[2][1].body).properties).toMatchObject({
      dealname: expect.stringContaining(id), description: expect.stringContaining("landing_page: /later"),
    });

    await expect(upsertContactAndCreateDeal({ ...params, canCreateDeal: false, previous })).resolves.toMatchObject({
      deal: { status: "succeeded", id: "201" }, association: "succeeded",
    });
    expect(fetchMock.mock.calls[3][0]).toContain("/deals/search");
    expect(fetchMock.mock.calls[3][1].body).toContain(id);
    expect(fetchMock.mock.calls.filter(([url, request]) => url.endsWith("/deals") && request.method === "POST")).toHaveLength(1);
  });

  it("maps the website dropdown while preserving the inquiry source and all UTMs", async () => {
    const fetchMock = vi.fn()
      .mockResolvedValueOnce(Response.json({ results: [{ id: "101", properties: {} }] }))
      .mockResolvedValueOnce(new Response(null, { status: 204 }))
      .mockResolvedValueOnce(Response.json({ id: "201" }))
      .mockResolvedValueOnce(new Response(null, { status: 204 }));
    vi.stubGlobal("fetch", fetchMock);

    const outcome = await upsertContactAndCreateDeal({
      routeKey: "contact",
      inquiryId: nanoid(),
      canCreateDeal: true,
      lead: {
        fullName: "Test Lead", email: "lead@example.test", lead_source: "Free assessment",
        handoffBrief: "Destination: United Kingdom\nIntake: September",
        landing_page: "/entry", utm_source: "search", utm_medium: "cpc", utm_campaign: "test",
        utm_term: "language", utm_content: "assessment",
      },
    });

    expect(outcome.association).toBe("succeeded");
    expect(JSON.parse(fetchMock.mock.calls[1][1].body).properties).toMatchObject({
      lead_source: "website",
    });
    const description = JSON.parse(fetchMock.mock.calls[2][1].body).properties.description;
    expect(description).toContain("lead_source: Free assessment");
    expect(description).toContain("Destination: United Kingdom\nIntake: September");
    for (const line of ["landing_page: /entry", "utm_source: search", "utm_medium: cpc", "utm_campaign: test", "utm_term: language", "utm_content: assessment"]) {
      expect(description).toContain(line);
    }
  });

  it("creates distinct deals for repeat inquiries on the same contact", async () => {
    const fetchMock = vi.fn(async (url: string, request: RequestInit) => {
      if (url.endsWith("/contacts/search")) return Response.json({ results: [{ id: "101" }] });
      if (request.method === "GET") return new Response(null, { status: 404 });
      if (url.endsWith("/deals")) return Response.json({ id: JSON.parse(String(request.body)).properties.dealname.match(/\[([^\]]+)\]/)[1] });
      return new Response(null, { status: 204 });
    });
    vi.stubGlobal("fetch", fetchMock);
    const lead = { fullName: "Test Lead", email: "lead@example.test" };
    for (const inquiryId of [nanoid(), nanoid()]) {
      await expect(upsertContactAndCreateDeal({ routeKey: "contact", inquiryId, canCreateDeal: true, lead })).resolves.toEqual({
        contact: { status: "succeeded", id: "101" },
        deal: { status: "succeeded", id: inquiryId },
        association: "succeeded",
      });
    }
    const deals = fetchMock.mock.calls.filter(([url]) => url.endsWith("/deals"));
    expect(deals).toHaveLength(2);
    expect(deals[0][1].body).not.toBe(deals[1][1].body);
  });

  it("creates a phone-only deal with no synthetic email or contact", async () => {
    const fetchMock = vi.fn()
      .mockResolvedValueOnce(Response.json({ id: "201" }));
    vi.stubGlobal("fetch", fetchMock);
    const inquiryId = nanoid();
    await expect(upsertContactAndCreateDeal({
      routeKey: "contact", inquiryId, canCreateDeal: true,
      lead: { fullName: "Test Lead", email: null, phone: "+12025550101" },
    })).resolves.toEqual({
      contact: { status: "skipped" }, deal: { status: "succeeded", id: "201" }, association: "skipped",
    });
    expect(JSON.parse(fetchMock.mock.calls[0][1].body).properties).toMatchObject({
      dealname: expect.stringContaining(inquiryId), description: expect.stringContaining("+12025550101"),
    });
    expect(fetchMock.mock.calls.every(([url]) => !url.includes("/contacts"))).toBe(true);
  });
});

const databaseUrl = process.env.NAWINS_INQUIRY_TEST_DATABASE_URL;

describe.skipIf(!databaseUrl)("inquiry persistence and downstream replay with PostgreSQL", () => {
  it("commits one deal-create reservation across concurrent callers", async () => {
    vi.stubEnv("SUPABASE_DATABASE_URL", databaseUrl);
    const { createInquiry, reserveInquiryDeal } = await import("./db");
    const database = (await getDb())!;
    const id = nanoid();
    try {
      await createInquiry({ nawins_inquiry_id: id, name: "Reservation fixture" });
      const reservations = await Promise.all([reserveInquiryDeal(id), reserveInquiryDeal(id)]);
      expect(reservations.sort()).toEqual([false, true]);
      const [row] = await database.select().from(inquiries).where(eq(inquiries.nawins_inquiry_id, id));
      expect(row.delivery).toEqual({ dealReserved: true });
    } finally {
      await database.delete(inquiries).where(eq(inquiries.nawins_inquiry_id, id));
    }
  });

  it("deduplicates concurrent requests, retries failed targets and keeps later inquiries separate", async () => {
    vi.stubEnv("SUPABASE_DATABASE_URL", databaseUrl);
    vi.stubEnv("CRM_WEBHOOK_URL", "https://hook.test/inquiries");
    vi.stubEnv("HUBSPOT_ACCESS_TOKEN", "");
    vi.stubEnv("HUBSPOT_API_KEY", "");
    vi.stubEnv("SMTP_USER", "test@example.test");
    vi.stubEnv("SMTP_PASSWORD", "configured-test-password");
    const adminMail = vi.spyOn(mail, "sendLeadNotificationEmail").mockResolvedValue(false);
    const studentMail = vi.spyOn(mail, "sendStudentConfirmationEmail").mockResolvedValue(false);
    const post = vi.spyOn(axios, "post")
      .mockRejectedValueOnce(new Error("opaque downstream error"))
      .mockResolvedValue({ status: 200 });
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    const caller = appRouter.createCaller({ user: null } as TrpcContext);
    const id = nanoid();
    const nextId = nanoid();
    const input = {
      nawins_inquiry_id: id, name: "Test Lead", email: null, phone: "+1 (202) 555-0101",
      destination: " United Kingdom ", program: "Computing", intake: "September", qualification: "Undergraduate",
      landing_page: " /initial ", utm_source: "search", utm_medium: " ", utm_campaign: null,
      lead_source: " assessment ", message: "Test inquiry note",
      programLevel: " Postgraduate ", preferredContactChannel: " WhatsApp ", contactTimeZone: "Asia/Dubai",
    };
    const database = (await getDb())!;
    try {
      const first = await caller.inquiries.create(input);
      expect(first).toMatchObject({ nawins_inquiry_id: id, delivery: { webhook: "failed", hubspot: "skipped" } });
      expect(warn).toHaveBeenCalledWith("[inquiries.create] delivery failed", { inquiryId: id, target: "webhook" });
      expect(JSON.stringify(warn.mock.calls)).not.toMatch(/opaque downstream error|Test inquiry note|555-0101|Undergraduate/);

      const results = await Promise.all([
        retryInquiryDelivery(id),
        caller.inquiries.create({ ...input, landing_page: "/later", utm_campaign: "later", destination: "Later" }),
      ]);
      expect(results[0].targets.webhook).toBe("succeeded");
      expect(results[1].delivery.webhook).toBe("succeeded");
      expect(post).toHaveBeenCalledTimes(2);
      expect(post.mock.calls[0][1]).toEqual(post.mock.calls[1][1]);
      expect(post.mock.calls[1][1]).toMatchObject({
        nawins_inquiry_id: id, email: null, landing_page: "/initial", lead_source: "assessment", utm_source: "search",
        callback_url: "tel:+12025550101", phone: "+1 (202) 555-0101", destination: "United Kingdom",
        program: "Computing", intake: "September", qualification: "Undergraduate",
        program_level: "Postgraduate", preferred_contact_channel: "whatsapp",
        contact_time_zone: "Asia/Dubai", whatsapp_url: "https://wa.me/12025550101",
        handoff_brief: expect.stringContaining("Destination: United Kingdom"),
      });
      expect(post.mock.calls[1][1]).not.toHaveProperty("utm_medium");
      expect(post.mock.calls[1][1]).not.toHaveProperty("utm_campaign");
      expect(post.mock.calls[1][2]?.headers).toMatchObject({ "Idempotency-Key": id });

      const rows = await database.select().from(inquiries).where(eq(inquiries.nawins_inquiry_id, id));
      expect(rows).toHaveLength(1);
      expect(rows[0]).toMatchObject({ email: null, delivery: { targets: { webhook: "succeeded" } } });

      await Promise.all([
        caller.inquiries.create({ ...input, nawins_inquiry_id: nextId }),
        caller.inquiries.create({ ...input, nawins_inquiry_id: nextId }),
      ]);
      expect(post).toHaveBeenCalledTimes(3);
      expect(adminMail).not.toHaveBeenCalled();
      expect(studentMail).not.toHaveBeenCalled();
      expect(post.mock.calls[2][1]).toMatchObject({ nawins_inquiry_id: nextId, email: null });
      expect(await database.select().from(inquiries).where(eq(inquiries.nawins_inquiry_id, nextId))).toHaveLength(1);
    } finally {
      await database.delete(inquiries).where(eq(inquiries.nawins_inquiry_id, id));
      await database.delete(inquiries).where(eq(inquiries.nawins_inquiry_id, nextId));
    }
  });

  it("exits successfully on CLI replay of a saved inquiry with legacy SMTP failures", async () => {
    vi.stubEnv("SUPABASE_DATABASE_URL", databaseUrl);
    const database = (await getDb())!;
    const id = nanoid();
    await database.insert(inquiries).values({
      nawins_inquiry_id: id,
      name: "Test Lead",
      submission: { name: "Test Lead", email: "lead@example.test", phone: "+12025550101" },
      delivery: {
        targets: { hubspot: "succeeded", webhook: "succeeded", adminEmail: "failed", studentEmail: "failed" },
        attempts: 1,
      },
    });
    try {
      const run = () => promisify(execFile)("pnpm", ["crm", "inquiries:retry", id], {
        timeout: 8000,
        env: {
          ...process.env,
          HUBSPOT_ACCESS_TOKEN: "",
          HUBSPOT_API_KEY: "",
          CRM_WEBHOOK_URL: "https://hook.test/inquiries",
          SMTP_USER: "",
          SMTP_PASSWORD: "",
        },
      });
      await run();
      await run();
      const [row] = await database.select().from(inquiries).where(eq(inquiries.nawins_inquiry_id, id));
      expect(row.delivery).toMatchObject({ targets: { hubspot: "succeeded", webhook: "succeeded" }, attempts: 3 });
      expect(row.delivery).not.toHaveProperty("targets.adminEmail");
      expect(row.delivery).not.toHaveProperty("targets.studentEmail");
    } finally {
      await database.delete(inquiries).where(eq(inquiries.nawins_inquiry_id, id));
    }
  }, 15000);

});
