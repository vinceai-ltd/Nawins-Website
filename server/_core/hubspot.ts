import { ATTRIBUTION_FIELDS, normalizeAttribution, type AttributionData } from "@shared/attribution";

export type HubspotLeadContext = AttributionData & {
  fullName: string;
  email: string | null;
  phone?: string | undefined;
 
  /**
   * Primary inquiry subject.
   * Examples:
   *  - Application for Student Counsellor
   *  - UK Masters Enquiry
   *  - Scholarship Enquiry
   *
   * Keep careers + student enquiries separated via lead_source/job_role, not by preferredCourse.
   */
  subject?: string | undefined;
 
  message?: string | undefined;
  handoffBrief?: string | undefined;
  intakeYear?: number | undefined;
 
  // Reporting properties for HubSpot
  lead_source?: string | undefined; // e.g. careers, website, newsletter, etc
  job_role?: string | undefined; // e.g. Student Counsellor
  landing_page?: string | undefined;
 
  // Marketing tracking (stored as HubSpot contact properties)
  utm_source?: string | undefined;
  utm_medium?: string | undefined;
  utm_campaign?: string | undefined;
  commissionPartner?: string | undefined;
};
 
// Lazy env getters — resolved at call-time, not module-load time
const getHubspotPat = () => {
  const token = process.env.HUBSPOT_ACCESS_TOKEN || process.env.HUBSPOT_API_KEY || "";
  if (
    !token ||
    token === "your-api-key" ||
    token.startsWith("your-") ||
    token.includes("your-private-app-token")
  ) {
    return undefined;
  }
  return token;
};
export const isHubspotConfigured = () => Boolean(getHubspotPat());

const getPipelineId = () => process.env.HUBSPOT_DEAL_PIPELINE_ID || "default";
const getStageNewLeadId = () => process.env.HUBSPOT_DEAL_STAGE_NEW_LEAD_ID;
const getStageCounsellingId = () => process.env.HUBSPOT_DEAL_STAGE_COUNSELLING_SCHEDULED_ID;
 
const getStageCareersId = () =>
  // Required by your task
  process.env.HUBSPOT_CAREERS_STAGE_ID ??
  // Backward compatible with existing env naming in this repo
  process.env.HUBSPOT_DEAL_STAGE_CAREERS_ID;
 
const stageIdForContext = (context: {
  routeKey: "contact" | "premium-home-form" | "book-consultation" | "careers";
}) => {
  if (context.routeKey === "book-consultation") return getStageCounsellingId();
  if (context.routeKey === "careers") return getStageCareersId();
  return getStageNewLeadId();
};
 
 
const HUBSPOT_BASE = "https://api.hubapi.com";
 
function safeLogHubspotError(err: unknown, message: string) {
  console.error(`[HubSpot] ${message}`, err);
}
 
async function hubspotRequest(path: string, init: RequestInit, inspectFailure = false): Promise<Response | null> {
  const HUBSPOT_PAT = getHubspotPat();
  if (!HUBSPOT_PAT) return null;
 
  try {
    const res = await fetch(`${HUBSPOT_BASE}${path}`, {
      signal: AbortSignal.timeout(6000),
      ...init,
      headers: {
        ...(init.headers || {}),
        Authorization: `Bearer ${HUBSPOT_PAT}`,
        "Content-Type": "application/json",
      },
    });
 
    if (!res.ok && !inspectFailure) {
      console.error(`[HubSpot] ${init.method} request failed (HTTP ${res.status})`);
      return null;
    }
 
    return res;
  } catch {
    console.error(`[HubSpot] ${init.method} network request failed`);
    return null;
  }
}

async function hubspotFetch<T>(path: string, init: RequestInit): Promise<T | null> {
  const response = await hubspotRequest(path, init);
  if (!response) return null;
  try {
    return (await response.json()) as T;
  } catch {
    console.error(`[HubSpot] ${init.method} response was not valid JSON`);
    return null;
  }
}
 
type HubspotContact = {
  id: string | number;
  properties?: Record<string, unknown>;
};
 
type SearchContactsResponse = {
  results: HubspotContact[];
};
 
async function findContactByEmail(email: string | null): Promise<HubspotContact | null | undefined> {
  if (!email) return null;
 
  const body = {
    filterGroups: [
      {
        filters: [
          {
            propertyName: "email",
            operator: "EQ",
            value: email,
          },
        ],
      },
    ],
    // FIX 1: HubSpot search API requires "DESCENDING"/"ASCENDING", not "DESC"/"ASC"
    sorts: [{ propertyName: "createdate", direction: "DESCENDING" }],
    properties: ["lead_source"],
    limit: 1,
    after: 0,
  };
 
  const data = await hubspotFetch<SearchContactsResponse>(
    `/crm/v3/objects/contacts/search`,
    { method: "POST", body: JSON.stringify(body) }
  );
 
  if (!Array.isArray(data?.results)) return undefined;
  const contact = data.results[0];
  if (!contact?.id) return null;
  return contact;
}
 
// FIX 2: Build contact properties using only standard HubSpot fields.
// "single_line_text__19" / "single_line_text__20" are auto-generated names that
// only exist in the portal where they were created. Map to standard properties instead.
function buildContactProperties(input: HubspotLeadContext, existing?: HubspotContact | null, websiteInquiry = false): Record<string, unknown> {
  const properties: Record<string, unknown> = {
    email: input.email,
    firstname: input.fullName.split(" ")[0] || input.fullName,
    lastname:
      input.fullName.split(" ").slice(1).join(" ") ||
      input.fullName.split(" ")[0] ||
      "",
    ...(input.phone?.trim() ? { phone: input.phone.trim() } : {}),
  };
 
  if (websiteInquiry) {
    if (!normalizeAttribution(existing?.properties).lead_source) properties.lead_source = "website";
    return properties;
  }

  // Map to standard HubSpot contact properties
  if (input.subject) properties["subject"] = input.subject; // dedicated property for reporting
  if (input.intakeYear) properties["hs_persona"] = `Intake ${input.intakeYear}`; // persona tag
  if (input.message) properties["message"] = input.message; // standard "message" property
 
  const attribution = normalizeAttribution(input);
  for (const field of ATTRIBUTION_FIELDS) {
    if (attribution[field]) properties[field] = attribution[field];
  }
  if (input.job_role?.trim()) properties.job_role = input.job_role.trim();
  if (input.commissionPartner?.trim()) properties.commission_partner = input.commissionPartner.trim();

  const firstTouch = normalizeAttribution(existing?.properties);
  if (Object.keys(firstTouch).length) {
    for (const field of ATTRIBUTION_FIELDS) delete properties[field];
  }
  return Object.fromEntries(Object.entries(properties).filter(([, value]) =>
    typeof value !== "string" ? value != null : Boolean(value.trim())
  ));
}
 
async function upsertContactByEmail(input: HubspotLeadContext, websiteInquiry = false): Promise<string | null> {
  const existing = await findContactByEmail(input.email);
  const existingId = existing ? String(existing.id) : existing;
  if (existingId === undefined) return null;
  const properties = buildContactProperties(input, existing, websiteInquiry);
 
  if (existingId) {
    const updated = await hubspotRequest(`/crm/v3/objects/contacts/${existingId}`, {
      method: "PATCH",
      body: JSON.stringify({ properties }),
    });
    return updated ? existingId : null;
  }
 
  const created = await hubspotFetch<{ id: string }>(`/crm/v3/objects/contacts`, {
    method: "POST",
    body: JSON.stringify({ properties }),
  });
 
  return created?.id ? String(created.id) : null;
}
 
type HubspotDealCreateResponse = { id: string };
 
async function createDealForContact(params: {
  stageId: string;
  lead: HubspotLeadContext;
}): Promise<string | null> {
  const created = await hubspotFetch<HubspotDealCreateResponse>("/crm/v3/objects/deals", {
    method: "POST",
    body: JSON.stringify({ properties: {
      pipeline: getPipelineId(),
      dealstage: params.stageId,
      dealname: `${params.lead.fullName} - ${params.lead.subject || "Inquiry"}`,
    } }),
  });
  return created?.id ? String(created.id) : null;
}

async function syncInquiryDeal(
  inquiryId: string,
  lead: HubspotLeadContext,
  stageId: string | undefined,
  canCreate: boolean,
): Promise<{ id?: string; creation?: "uncertain" | "rejected" }> {
  const dealname = `Inquiry [${inquiryId}] ${lead.fullName.trim().slice(0, 120)}`;
  if (!canCreate) {
    const match = await hubspotFetch<{ total: number; results: HubspotDealCreateResponse[] }>(
      "/crm/v3/objects/deals/search",
      { method: "POST", body: JSON.stringify({
        filterGroups: [{ filters: [{ propertyName: "dealname", operator: "EQ", value: dealname }] }],
        limit: 2,
      }) },
    );
    const id = match?.total === 1 ? match.results?.[0]?.id : undefined;
    return id ? { id: String(id) } : { creation: "uncertain" };
  }
  if (!stageId) return { creation: "rejected" };

  const description = [
    ...(lead.handoffBrief
      ? [lead.handoffBrief, lead.message && lead.message.trim().length > 300 ? `Full notes: ${lead.message.trim()}` : undefined]
      : [lead.fullName, lead.subject?.trim(), lead.phone?.trim(), lead.message?.trim()]),
    ...Object.entries(normalizeAttribution(lead)).map(([field, value]) => `${field}: ${value}`),
  ].filter(Boolean).join("\n");
  const response = await hubspotRequest("/crm/v3/objects/deals", {
    method: "POST",
    body: JSON.stringify({ properties: { pipeline: getPipelineId(), dealstage: stageId, dealname, description } }),
  }, true);
  if (response && [400, 401, 403, 404, 422, 429].includes(response.status)) {
    console.warn(`[HubSpot] Inquiry deal rejected (HTTP ${response.status})`);
    return { creation: "rejected" };
  }
  if (!response?.ok) return { creation: "uncertain" };
  const created = await response.json().catch(() => null) as HubspotDealCreateResponse | null;
  return created?.id ? { id: String(created.id) } : { creation: "uncertain" };
}


async function associateDealToContact(dealId: string, contactId: string): Promise<boolean> {
  // Use CRM Associations v4 API — v3 PUT with empty body no longer works.
  // associationTypeId 3 = HUBSPOT_DEFINED Deal → Contact
  const response = await hubspotRequest(
    `/crm/v4/objects/deals/${dealId}/associations/contacts/${contactId}`,
    {
      method: "PUT",
      body: JSON.stringify([
        { associationCategory: "HUBSPOT_DEFINED", associationTypeId: 3 },
      ]),
    }
  );
  return response !== null;
}
 
function getStageIdForRouteKey(
  routeKey: "contact" | "premium-home-form" | "book-consultation" | "careers"
): string | undefined {
  return stageIdForContext({ routeKey });
}
 
 
function hubspotFail(message: string, err: unknown): never {
  safeLogHubspotError(err, message);
  if (err instanceof Error && err.message) throw new Error(err.message);
  throw new Error(message);
}
 
async function hubspotFetchOrThrow<T>(
  path: string,
  init: RequestInit,
  failMessage: string
): Promise<T> {
  const HUBSPOT_PAT = getHubspotPat();
  if (!HUBSPOT_PAT) throw new Error("HUBSPOT_ACCESS_TOKEN is not configured");
 
  try {
    const res = await fetch(`${HUBSPOT_BASE}${path}`, {
      ...init,
      headers: {
        ...(init.headers || {}),
        Authorization: `Bearer ${HUBSPOT_PAT}`,
        "Content-Type": "application/json",
      },
    });
 
    if (!res.ok) {
      const text = await res.text().catch(() => "");
      let details = text;
      try {
        const parsed = JSON.parse(text);
        details = parsed?.message || parsed?.errors?.[0]?.message || text;
      } catch {
        // keep raw text
      }
      throw new Error(details || `${failMessage} (status ${res.status})`);
    }
 
    return (await res.json()) as T;
  } catch (err) {
    if (err instanceof Error) throw new Error(err.message || failMessage);
    throw new Error(failMessage);
  }
}
 
// FIX 3: "Contact already exists" means findContactIdByEmail returned null
// (because the search sort was broken). After fixing sort direction (Fix 1) this
// won't normally happen, but as a safety net: parse the existing ID from the
// HubSpot error body and use it instead of failing the entire submission.
function extractExistingContactId(err: unknown): string | null {
  if (!(err instanceof Error)) return null;
  // HubSpot error message format: "Contact already exists. Existing ID: 795973891304"
  const match = err.message.match(/Existing ID[:\s]+(\d+)/i);
  return match?.[1] ?? null;
}
 
async function upsertContactByEmailOrThrow(input: HubspotLeadContext): Promise<string> {
  // FIX 1 applied: sort direction is now "DESCENDING" so this actually finds
  // existing contacts and takes the PATCH path instead of hitting POST conflicts.
  const existing = await findContactByEmail(input.email);
  const existingId = existing ? String(existing.id) : existing;
  if (existingId === undefined) throw new Error("HubSpot contact lookup failed");
  const properties = buildContactProperties(input, existing);
 
  if (existingId) {
    await hubspotFetchOrThrow(
      `/crm/v3/objects/contacts/${existingId}`,
      { method: "PATCH", body: JSON.stringify({ properties }) },
      "Failed to update HubSpot contact"
    );
    return existingId;
  }
 
  try {
    const created = await hubspotFetchOrThrow<{ id: string }>(
      `/crm/v3/objects/contacts`,
      { method: "POST", body: JSON.stringify({ properties }) },
      "Failed to create HubSpot contact"
    );
 
    if (!created?.id) throw new Error("HubSpot contact creation returned no id");
    return String(created.id);
 
  } catch (err) {
    // FIX 3: If contact already exists (race condition or stale search result),
    // recover the existing ID from the error message and continue.
    const recoveredId = extractExistingContactId(err);
    if (recoveredId) {
      for (const field of ATTRIBUTION_FIELDS) delete properties[field];
      // Update the existing contact with latest data
      await hubspotFetchOrThrow(
        `/crm/v3/objects/contacts/${recoveredId}`,
        { method: "PATCH", body: JSON.stringify({ properties }) },
        "Failed to update existing HubSpot contact"
      );
      return recoveredId;
    }
    throw err;
  }
}
 
async function createDealForContactOrThrow(params: {
  contactId: string;
  stageId: string | undefined;
  lead: HubspotLeadContext;
}): Promise<string> {
  if (!params.stageId) throw new Error("HubSpot deal stage is not configured");
 
  const dealProperties: Record<string, unknown> = {
    pipeline: getPipelineId(),
    dealstage: params.stageId,
    dealname: `${params.lead.fullName} - ${params.lead.subject || "Inquiry"}`,
  };
 
  const created = await hubspotFetchOrThrow<{ id: string }>(
    `/crm/v3/objects/deals`,
    { method: "POST", body: JSON.stringify({ properties: dealProperties }) },
    "Failed to create HubSpot deal"
  );
 
  if (!created?.id) throw new Error("HubSpot deal creation returned no id");
  return String(created.id);
}
 
async function associateDealToContactOrThrow(
  dealId: string,
  contactId: string
): Promise<void> {
  await hubspotFetchOrThrow(
    `/crm/v4/objects/deals/${dealId}/associations/contacts/${contactId}`,
    {
      method: "PUT",
      body: JSON.stringify([
        { associationCategory: "HUBSPOT_DEFINED", associationTypeId: 3 },
      ]),
    },
    "Failed to associate HubSpot deal with contact"
  );
}
 
type HubspotRecordOutcome =
  | { status: "succeeded"; id: string }
  | { status: "failed" | "skipped" };

export type HubspotDeliveryOutcome = {
  contact: HubspotRecordOutcome;
  deal: HubspotRecordOutcome;
  association: "succeeded" | "failed" | "skipped";
  dealCreation?: "uncertain" | "rejected";
};

export async function upsertContactAndCreateDeal(params: {
  routeKey: "contact" | "premium-home-form" | "book-consultation" | "careers";
  lead: HubspotLeadContext;
  inquiryId?: string;
  canCreateDeal?: boolean;
  // Reuse known record IDs when retrying the same submission.
  previous?: HubspotDeliveryOutcome;
}): Promise<HubspotDeliveryOutcome> {
  const outcome: HubspotDeliveryOutcome = {
    contact: { status: "skipped" },
    deal: { status: "skipped" },
    association: "skipped",
  };
  if (!getHubspotPat()) return outcome;

  const contactId = params.previous?.contact.status === "succeeded"
    ? params.previous.contact.id
    : params.lead.email
      ? await upsertContactByEmail(params.lead, Boolean(params.inquiryId))
      : null;

  if (!contactId && params.lead.email) {
    outcome.contact = { status: "failed" };
    console.error("[HubSpot] Contact sync failed");
    return outcome;
  }
  if (contactId) outcome.contact = { status: "succeeded", id: contactId };

  const stageId = getStageIdForRouteKey(params.routeKey);
  const previousDeal = params.previous?.deal;
  let dealId: string | null | undefined;
  if (previousDeal?.status === "succeeded") {
    dealId = previousDeal.id;
  } else if (params.inquiryId) {
    const result = await syncInquiryDeal(params.inquiryId, params.lead, stageId, Boolean(params.canCreateDeal));
    dealId = result.id;
    if (result.creation) outcome.dealCreation = result.creation;
  } else if (stageId) {
    dealId = await createDealForContact({ stageId, lead: params.lead });
  }
  if ((dealId === undefined || dealId === "") && !params.inquiryId) return outcome;
  if (!dealId) {
    outcome.deal = { status: "failed" };
    console.error("[HubSpot] Deal sync failed after contact sync");
    return outcome;
  }
  outcome.deal = { status: "succeeded", id: dealId };

  if (!contactId) return outcome;

  const associated = params.previous?.association === "succeeded"
    || await associateDealToContact(dealId, contactId);
  outcome.association = associated ? "succeeded" : "failed";
  if (!associated) console.error("[HubSpot] Deal association failed after deal sync");
  return outcome;
}

export async function upsertContactOnly(lead: HubspotLeadContext): Promise<boolean> {
  try {
    return Boolean(await upsertContactByEmail(lead));
  } catch (err) {
    safeLogHubspotError(err, "upsertContactOnly failed");
    return false;
  }
}
 
export async function submitContactUsToHubSpot(lead: HubspotLeadContext): Promise<void> {
  try {
    const contactId = await upsertContactByEmailOrThrow(lead);
 
    const stageId = getStageNewLeadId();
    const dealId = await createDealForContactOrThrow({ contactId, stageId, lead });
 
    await associateDealToContactOrThrow(dealId, contactId);
  } catch (err) {
    console.error("[HubSpot] submitContactUsToHubSpot failed (non-fatal):", err);
  }
}
 