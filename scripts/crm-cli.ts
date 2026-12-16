import "dotenv/config";
import fs from "node:fs";
import path from "node:path";
import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import { desc } from "drizzle-orm";
import { upsertContactAndCreateDeal } from "../server/_core/hubspot";
import { getConfiguredWebhookUrl, sendLeadToCrm } from "../server/_core/crm";
import { getSmtpStatus, sendLeadNotificationEmail } from "../server/_core/email";
import { getDb } from "../server/db";
import { students } from "../drizzle/schema";

const HUBSPOT_BASE = "https://api.hubapi.com";

function maskSecret(val?: string): string {
  if (!val || val.startsWith("your-")) return "(not set)";
  if (val.length <= 10) return "****";
  return `${val.slice(0, 6)}...${val.slice(-4)}`;
}

function getHubspotToken(): string {
  const token = process.env.HUBSPOT_ACCESS_TOKEN || process.env.HUBSPOT_API_KEY || "";
  if (
    !token ||
    token === "your-api-key" ||
    token.startsWith("your-") ||
    token.includes("your-private-app-token")
  ) {
    return "";
  }
  return token;
}

function parseFlags(args: string[]): { positional: string[]; flags: Record<string, string | boolean> } {
  const positional: string[] = [];
  const flags: Record<string, string | boolean> = {};

  for (let i = 0; i < args.length; i++) {
    const token = args[i];
    if (token.startsWith("--")) {
      const eqIdx = token.indexOf("=");
      if (eqIdx !== -1) {
        flags[token.slice(2, eqIdx)] = token.slice(eqIdx + 1);
      } else {
        const key = token.slice(2);
        const next = args[i + 1];
        if (next && !next.startsWith("--")) {
          flags[key] = next;
          i++;
        } else {
          flags[key] = true;
        }
      }
    } else {
      positional.push(token);
    }
  }
  return { positional, flags };
}

async function hsRequest<T>(endpoint: string, init: RequestInit = {}): Promise<{ ok: boolean; status: number; data?: T; error?: string }> {
  const token = getHubspotToken();
  if (!token) {
    return { ok: false, status: 0, error: "HUBSPOT_ACCESS_TOKEN is not configured in .env" };
  }
  try {
    const res = await fetch(`${HUBSPOT_BASE}${endpoint}`, {
      ...init,
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        ...(init.headers || {}),
      },
    });
    const text = await res.text();
    if (!res.ok) {
      return { ok: false, status: res.status, error: text || res.statusText };
    }
    return { ok: true, status: res.status, data: text ? (JSON.parse(text) as T) : undefined };
  } catch (err: any) {
    return { ok: false, status: 0, error: err?.message || String(err) };
  }
}

function updateEnvContent(existing: string, updates: Record<string, string>): string {
  const lines = existing ? existing.split(/\r?\n/) : [];
  const seen = new Set<string>();
  const nextLines = lines.map((line) => {
    const match = line.match(/^([A-Za-z_][A-Za-z0-9_]*)=/);
    if (!match) return line;
    const key = match[1];
    if (Object.prototype.hasOwnProperty.call(updates, key)) {
      seen.add(key);
      return `${key}=${updates[key]}`;
    }
    return line;
  });

  for (const [k, v] of Object.entries(updates)) {
    if (!seen.has(k)) {
      nextLines.push(`${k}=${v}`);
    }
  }
  return `${nextLines.join("\n").replace(/\n+$/, "")}\n`;
}

function printHelp() {
  console.log(`
Nawins Education — CRM CLI

Usage:
  pnpm crm <command> [options]

Commands:
  status                       Check .env config, HubSpot API, CRM webhook & DB connection
  init                         Interactive setup to connect .env with HubSpot & CRM webhook
  pipelines                    List HubSpot deal pipelines and stage IDs
  leads:list [--limit 15]      List recent student contacts from HubSpot & database
  leads:push [options]         Push a lead to HubSpot + configured CRM webhook
    --name "<Full Name>"       Required student name
    --email "<Email>"          Required student email
    --phone "<Phone>"          Optional phone number
    --subject "<Subject>"      Optional course / inquiry subject
    --stage new|counselling    Deal stage route (default: new)
  inquiries:retry <id>         Retry webhook and CRM delivery for a saved inquiry
  webhook:test                 Send a test payload to your configured CRM webhook
  email:test                   Send a test notification email using configured SMTP

Examples:
  pnpm crm status
  pnpm crm init
  pnpm crm pipelines
  pnpm crm leads:list --limit 10
  pnpm crm leads:push --name "Aarav Kumar" --email "aarav@example.com" --subject "UK MSc Data Science"
`);
}

async function cmdStatus() {
  const envPath = path.resolve(process.cwd(), ".env");
  const hasEnv = fs.existsSync(envPath);
  const hsToken = getHubspotToken();
  const smtp = getSmtpStatus();
  const webhook = getConfiguredWebhookUrl();

  console.log("\n=== Nawins CRM Status ===");
  console.log(`.env file         : ${hasEnv ? "Present" : "Missing (run `pnpm crm init`)"}`);
  console.log(`HubSpot Token     : ${maskSecret(hsToken)}`);
  console.log(`HubSpot Portal ID : ${process.env.VITE_HUBSPOT_PORTAL_ID && !process.env.VITE_HUBSPOT_PORTAL_ID.startsWith("your-") ? process.env.VITE_HUBSPOT_PORTAL_ID : "(not set)"}`);
  console.log(`Deal Pipeline     : ${process.env.HUBSPOT_DEAL_PIPELINE_ID || "default"}`);
  console.log(`Stage (New Lead)  : ${process.env.HUBSPOT_DEAL_STAGE_NEW_LEAD_ID || "(not set)"}`);
  console.log(`Stage (Counseling): ${process.env.HUBSPOT_DEAL_STAGE_COUNSELLING_SCHEDULED_ID || "(not set)"}`);
  console.log(`CRM Webhook       : ${webhook ? maskSecret(webhook) : "(not configured)"}`);
  console.log(`SMTP Mail Desk    : ${smtp.configured ? `CONFIGURED (${smtp.host}:${smtp.port} -> ${smtp.adminTo})` : "(not configured)"}`);

  if (hsToken) {
    const res = await hsRequest<{ results?: Array<{ id: string }> }>("/crm/v3/objects/contacts?limit=1");
    if (res.ok) {
      console.log("HubSpot Live Check: CONNECTED (REST v3 API reachable)");
    } else {
      console.log(`HubSpot Live Check: FAILED (HTTP ${res.status}) — ${res.error}`);
    }
  } else {
    console.log("HubSpot Live Check: SKIPPED (no token configured)");
  }

  const db = await getDb();
  if (db) {
    try {
      const rows = await db.select({ id: students.id }).from(students).limit(100);
      console.log(`MySQL CRM DB      : CONNECTED (${rows.length}${rows.length === 100 ? "+" : ""} student records visible)`);
    } catch (err: any) {
      console.log(`MySQL CRM DB      : ERROR (${err?.message || "query failed"})`);
    }
  } else {
    console.log("Database Mode     : No-DB mode active (all leads route to Company Gmail & HubSpot)");
  }
  console.log("");
}

async function cmdInit(flags: Record<string, string | boolean>) {
  const cwd = process.cwd();
  const envPath = path.resolve(cwd, ".env");
  const examplePath = path.resolve(cwd, ".env.example");

  const baseContent = fs.existsSync(envPath)
    ? fs.readFileSync(envPath, "utf8")
    : fs.existsSync(examplePath)
      ? fs.readFileSync(examplePath, "utf8")
      : "";

  const updates: Record<string, string> = {};

  if (flags.token && typeof flags.token === "string") {
    updates.HUBSPOT_ACCESS_TOKEN = flags.token.trim();
  }
  if (flags.portal && typeof flags.portal === "string") {
    updates.VITE_HUBSPOT_PORTAL_ID = flags.portal.trim();
  }
  if (flags.region && typeof flags.region === "string") {
    updates.VITE_HUBSPOT_REGION = flags.region.trim();
  }
  if (flags.pipeline && typeof flags.pipeline === "string") {
    updates.HUBSPOT_DEAL_PIPELINE_ID = flags.pipeline.trim();
  }
  if (flags["new-stage"] && typeof flags["new-stage"] === "string") {
    updates.HUBSPOT_DEAL_STAGE_NEW_LEAD_ID = flags["new-stage"].trim();
  }
  if (flags["counsel-stage"] && typeof flags["counsel-stage"] === "string") {
    updates.HUBSPOT_DEAL_STAGE_COUNSELLING_SCHEDULED_ID = flags["counsel-stage"].trim();
  }
  if (flags["gmail-user"] && typeof flags["gmail-user"] === "string") {
    updates.SMTP_HOST = "smtp.gmail.com";
    updates.SMTP_PORT = "587";
    updates.SMTP_USER = flags["gmail-user"].trim();
  }
  if (flags["admin-email"] && typeof flags["admin-email"] === "string") {
    updates.ADMIN_EMAIL = flags["admin-email"].trim();
  }
  if (flags.webhook && typeof flags.webhook === "string") {
    updates.CRM_WEBHOOK_URL = flags.webhook.trim();
  }

  if (Object.keys(updates).length === 0 && !flags.yes) {
    const rl = readline.createInterface({ input, output });
    try {
      console.log("\n=== Connect Nawins CRM & Company Gmail (.env setup — No DB Required) ===");
      console.log("Leave any prompt empty to keep existing value.\n");

      const tokenAns = await rl.question(`HubSpot Private App Token [${maskSecret(getHubspotToken())}]: `);
      if (tokenAns.trim()) updates.HUBSPOT_ACCESS_TOKEN = tokenAns.trim();

      const portalAns = await rl.question(`HubSpot Portal ID [${process.env.VITE_HUBSPOT_PORTAL_ID || "148635149"}]: `);
      if (portalAns.trim()) updates.VITE_HUBSPOT_PORTAL_ID = portalAns.trim();

      const regionAns = await rl.question(`HubSpot Region [${process.env.VITE_HUBSPOT_REGION || "eu1"}]: `);
      if (regionAns.trim()) updates.VITE_HUBSPOT_REGION = regionAns.trim();

      const pipelineAns = await rl.question(`HubSpot Deal Pipeline ID [${process.env.HUBSPOT_DEAL_PIPELINE_ID || "default"}]: `);
      if (pipelineAns.trim()) updates.HUBSPOT_DEAL_PIPELINE_ID = pipelineAns.trim();

      const newStageAns = await rl.question(`Stage ID — New Lead [${process.env.HUBSPOT_DEAL_STAGE_NEW_LEAD_ID || "5486777552"}]: `);
      if (newStageAns.trim()) updates.HUBSPOT_DEAL_STAGE_NEW_LEAD_ID = newStageAns.trim();

      const counselStageAns = await rl.question(`Stage ID — Counselling Scheduled [${process.env.HUBSPOT_DEAL_STAGE_COUNSELLING_SCHEDULED_ID || "5486777554"}]: `);
      if (counselStageAns.trim()) updates.HUBSPOT_DEAL_STAGE_COUNSELLING_SCHEDULED_ID = counselStageAns.trim();

      const gmailUserAns = await rl.question(`Company Google Mail (SMTP_USER) [${process.env.SMTP_USER || "info@nawinsedutech.com"}]: `);
      if (gmailUserAns.trim()) {
        updates.SMTP_HOST = "smtp.gmail.com";
        updates.SMTP_PORT = "587";
        updates.SMTP_USER = gmailUserAns.trim();
      }

      const gmailPassAns = await rl.question(`Google App Password (16 chars, SMTP_PASSWORD) [${maskSecret(process.env.SMTP_PASSWORD)}]: `);
      if (gmailPassAns.trim()) {
        updates.SMTP_HOST = "smtp.gmail.com";
        updates.SMTP_PORT = "587";
        updates.SMTP_PASSWORD = gmailPassAns.trim();
      }

      const adminEmailAns = await rl.question(`Lead Alert Inbox (ADMIN_EMAIL) [${process.env.ADMIN_EMAIL || updates.SMTP_USER || "info@nawinsedutech.com"}]: `);
      if (adminEmailAns.trim()) updates.ADMIN_EMAIL = adminEmailAns.trim();

      const webhookAns = await rl.question(`CRM Webhook URL (Make/n8n/Custom) [${getConfiguredWebhookUrl() || "optional"}]: `);
      if (webhookAns.trim()) updates.CRM_WEBHOOK_URL = webhookAns.trim();
    } finally {
      rl.close();
    }
  }

  const nextContent = updateEnvContent(baseContent, updates);
  fs.writeFileSync(envPath, nextContent, "utf8");
  console.log(`\nSaved CRM configuration to ${envPath}. Run \`pnpm crm status\` to test connectivity.`);
}

async function cmdPipelines() {
  const res = await hsRequest<{
    results: Array<{
      id: string;
      label: string;
      stages: Array<{ id: string; label: string; displayOrder: number }>;
    }>;
  }>("/crm/v3/pipelines/deals");

  if (!res.ok || !res.data) {
    console.error(`Failed to load HubSpot pipelines: ${res.error}`);
    process.exitCode = 1;
    return;
  }

  console.log("\n=== HubSpot Deal Pipelines ===");
  for (const pipeline of res.data.results) {
    console.log(`\nPipeline: ${pipeline.label} (id: ${pipeline.id})`);
    for (const stage of pipeline.stages.sort((a, b) => a.displayOrder - b.displayOrder)) {
      console.log(`  - ${stage.label.padEnd(28)} stageId: ${stage.id}`);
    }
  }
  console.log("");
}

async function cmdLeadsList(flags: Record<string, string | boolean>) {
  const limit = Math.min(50, Math.max(1, Number(flags.limit || 15) || 15));
  const source = String(flags.source || "all").toLowerCase();

  if (source === "all" || source === "hubspot") {
    const token = getHubspotToken();
    if (token) {
      const res = await hsRequest<{
        results: Array<{
          id: string;
          createdAt: string;
          properties?: { firstname?: string; lastname?: string; email?: string; phone?: string; hs_lead_status?: string };
        }>;
      }>(`/crm/v3/objects/contacts?limit=${limit}&properties=firstname,lastname,email,phone,hs_lead_status&archived=false`);

      if (res.ok && res.data) {
        console.log(`\n=== HubSpot Recent Contacts (${res.data.results.length}) ===`);
        for (const c of res.data.results) {
          const p = c.properties || {};
          const fullName = [p.firstname, p.lastname].filter(Boolean).join(" ") || "(no name)";
          console.log(`#${c.id} | ${fullName.padEnd(22)} | ${(p.email || "-").padEnd(28)} | ${p.phone || "-"} | ${c.createdAt.slice(0, 10)}`);
        }
      } else {
        console.warn(`HubSpot contacts fetch failed: ${res.error}`);
      }
    } else {
      console.log("\n[HubSpot] Skipped — HUBSPOT_ACCESS_TOKEN not configured.");
    }
  }

  if (source === "all" || source === "db") {
    const db = await getDb();
    if (db) {
      const rows = await db.select().from(students).orderBy(desc(students.createdAt)).limit(limit);
      console.log(`\n=== Database Student CRM Records (${rows.length}) ===`);
      for (const s of rows) {
        console.log(`${s.studentCode} | ${s.fullName.padEnd(22)} | ${s.email.padEnd(28)} | ${s.currentStage} | ${s.destinationCountry}`);
      }
    } else {
      console.log("[Database] Skipped — Supabase PostgreSQL connection not available.");
    }
  }
  console.log("");
}

async function cmdLeadsPush(flags: Record<string, string | boolean>) {
  const name = typeof flags.name === "string" ? flags.name.trim() : "";
  const email = typeof flags.email === "string" ? flags.email.trim() : "";
  const phone = typeof flags.phone === "string" ? flags.phone.trim() : undefined;
  const subject = typeof flags.subject === "string" ? flags.subject.trim() : "CLI Lead";
  const stage = flags.stage === "counselling" ? "book-consultation" : "contact";

  if (!name || !email) {
    console.error("Missing required flags: --name \"Full Name\" --email \"email@example.com\"");
    process.exitCode = 1;
    return;
  }

  const token = getHubspotToken();
  const webhookUrl = getConfiguredWebhookUrl();
  if (!token && !webhookUrl) {
    console.error("No CRM destination configured. Run `pnpm crm init` first.");
    process.exitCode = 1;
    return;
  }

  if (token) {
    console.log(`Pushing contact & deal (${stage}) to HubSpot for ${email}...`);
    const result = await upsertContactAndCreateDeal({
      routeKey: stage,
      lead: { fullName: name, email, phone, subject, lead_source: "crm-cli" },
    });
    console.log(`HubSpot contact: ${result.contact.status}, deal: ${result.deal.status}, association: ${result.association}`);
    if (result.contact.status !== "succeeded" || result.deal.status === "failed" || result.association === "failed") {
      process.exitCode = 1;
    }
  }

  if (webhookUrl) {
    const ok = await sendLeadToCrm({ name, email, phone, preferredCourse: subject });
    console.log(`CRM Webhook dispatch: ${ok ? "OK" : "FAILED"}`);
  }
}

async function cmdEmailTest() {
  const smtp = getSmtpStatus();
  if (!smtp.configured) {
    console.error("SMTP is not configured in .env (SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD).");
    process.exitCode = 1;
    return;
  }
  const ok = await sendLeadNotificationEmail({
    name: "CRM CLI Test Student",
    email: "cli-test@nawinsedutech.com",
    subject: "[TEST] SMTP Mail Verification",
    source: "crm-cli",
    message: "Test notification triggered via `pnpm crm email:test`",
  });
  console.log(`SMTP test email result: ${ok ? `SENT to ${smtp.adminTo}` : "FAILED"}`);
  if (!ok) process.exitCode = 1;
}

async function cmdWebhookTest() {
  const webhook = getConfiguredWebhookUrl();
  if (!webhook) {
    console.error("No CRM_WEBHOOK_URL / ZAPIER_WEBHOOK_URL / N8N_WEBHOOK_URL configured in .env.");
    process.exitCode = 1;
    return;
  }
  const ok = await sendLeadToCrm({
    name: "CRM CLI Test Lead",
    email: "cli-test@nawinsedutech.com",
    preferredCourse: "[TEST] Webhook Verification",
    message: "Synthetic test payload sent from `pnpm crm webhook:test`",
  });
  console.log(`Webhook test result: ${ok ? "DELIVERED" : "FAILED"}`);
  if (!ok) process.exitCode = 1;
}

async function main() {
  const { positional, flags } = parseFlags(process.argv.slice(2));
  const cmd = positional[0] || (flags.help ? "help" : "help");

  switch (cmd) {
    case "status":
      await cmdStatus();
      break;
    case "init":
      await cmdInit(flags);
      break;
    case "pipelines":
      await cmdPipelines();
      break;
    case "leads:list":
      await cmdLeadsList(flags);
      break;
    case "leads:push":
      await cmdLeadsPush(flags);
      break;
    case "inquiries:retry": {
      const inquiryId = positional[1];
      if (!inquiryId || !/^[A-Za-z0-9_-]{16,64}$/.test(inquiryId)) {
        console.error("Provide a valid inquiry ID.");
        process.exitCode = 1;
        break;
      }
      try {
        const { retryInquiryDelivery } = await import("../server/routes/app.router");
        const delivery = await retryInquiryDelivery(inquiryId);
        console.log({ inquiryId, ...delivery });
        if (Object.values(delivery.targets).includes("failed")) process.exitCode = 1;
      } catch {
        console.error("Could not load or checkpoint the saved inquiry.", { inquiryId });
        process.exitCode = 1;
      }
      break;
    }
    case "webhook:test":
      await cmdWebhookTest();
      break;
    case "email:test":
      await cmdEmailTest();
      break;
    case "help":
    default:
      printHelp();
      break;
  }
}

main()
  .then(() => process.exit(process.exitCode || 0))
  .catch((err) => {
    console.error("[CRM CLI] Fatal error:", err);
    process.exit(1);
  });
