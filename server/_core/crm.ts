import axios from "axios";

type LeadPayload = {
  name: string;
  email: string;
  phone?: string;
  preferredCourse?: string;
  message?: string;
  intakeYear?: number;
};

const PLACEHOLDER_WEBHOOK_SNIPPETS = [
  "your-custom-webhook-id",
  "your-zapier-hook-id",
  "yourname.app.n8n.cloud",
  "example.com",
];

/**
 * Resolve the active automation / CRM webhook across all supported env names,
 * ignoring unedited placeholder strings from `.env.example`.
 */
export function getConfiguredWebhookUrl(): string | undefined {
  const candidates = [
    process.env.CRM_WEBHOOK_URL,
    process.env.BUILT_IN_CRM_WEBHOOK,
    process.env.ZAPIER_WEBHOOK_URL,
    process.env.MAKE_WEBHOOK_URL,
    process.env.WEBHOOK_URL,
    process.env.N8N_WEBHOOK_URL,
  ];

  for (const raw of candidates) {
    const trimmed = raw?.trim();
    if (!trimmed) continue;
    if (PLACEHOLDER_WEBHOOK_SNIPPETS.some((p) => trimmed.includes(p))) continue;
    return trimmed;
  }
  return undefined;
}

/**
 * Dispatch a structured CRM / WhatsApp automation webhook payload. Non-fatal on failure.
 */
export async function sendAutomationWebhook(
  eventType: string,
  payload: Record<string, unknown>
): Promise<boolean> {
  const url = getConfiguredWebhookUrl();
  if (!url) return false;

  try {
    await axios.post(
      url,
      {
        eventType,
        source: "nawins-website",
        timestamp: new Date().toISOString(),
        ...payload,
      },
      {
        timeout: 6000,
        ...(typeof payload.nawins_inquiry_id === "string"
          ? { headers: { "Idempotency-Key": payload.nawins_inquiry_id } }
          : {}),
      }
    );
    return true;
  } catch {
    console.warn(`[CRM Webhook] Dispatch failed for ${eventType}`);
    return false;
  }
}

export async function sendLeadToCrm(lead: LeadPayload): Promise<boolean> {
  const webhook = getConfiguredWebhookUrl();
  if (!webhook) {
    console.warn("CRM webhook is not configured; skipping CRM forwarding.");
    return false;
  }

  return sendAutomationWebhook("CRM_LEAD", {
    lead,
    name: lead.name,
    email: lead.email,
    phone: lead.phone || "Not provided",
    subject: lead.preferredCourse || "General Inquiry",
    message: (lead.message || "").slice(0, 500),
    time: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
  });
}

export default sendLeadToCrm;
