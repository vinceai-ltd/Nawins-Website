export type HubspotLeadContext = {
  fullName: string;
  email: string;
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
 
async function hubspotRequest(path: string, init: RequestInit): Promise<Response | null> {
  const HUBSPOT_PAT = getHubspotPat();
  if (!HUBSPOT_PAT) return null;
 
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
 
async function findContactIdByEmail(email: string): Promise<string | null | undefined> {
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
  return String(contact.id);
}
 
// FIX 2: Build contact properties using only standard HubSpot fields.
// "single_line_text__19" / "single_line_text__20" are auto-generated names that
// only exist in the portal where they were created. Map to standard properties instead.
function buildContactProperties(input: HubspotLeadContext): Record<string, unknown> {
  const properties: Record<string, unknown> = {
    email: input.email,
    firstname: input.fullName.split(" ")[0] || input.fullName,
    lastname:
      input.fullName.split(" ").slice(1).join(" ") ||
      input.fullName.split(" ")[0] ||
      "",
    ...(input.phone?.trim() ? { phone: input.phone.trim() } : {}),
  };
 
  // Map to standard HubSpot contact properties
  if (input.subject) properties["subject"] = input.subject; // dedicated property for reporting
  if (input.intakeYear) properties["hs_persona"] = `Intake ${input.intakeYear}`; // persona tag
  if (input.message) properties["message"] = input.message; // standard "message" property
 
  if (input.lead_source) properties["lead_source"] = String(input.lead_source);
  if (input.job_role) properties["job_role"] = String(input.job_role);
 
  // Marketing tracking (stored as contact properties)
  const anyInput = input as any;
  if (anyInput.utm_source) properties["utm_source"] = String(anyInput.utm_source);
  if (anyInput.utm_medium) properties["utm_medium"] = String(anyInput.utm_medium);
  if (anyInput.utm_campaign) properties["utm_campaign"] = String(anyInput.utm_campaign);
  if (anyInput.commissionPartner) properties["commission_partner"] = String(anyInput.commissionPartner);
  if (anyInput.landing_page) properties["landing_page"] = String(anyInput.landing_page);
 
  return properties;
}
 
async function upsertContactByEmail(input: HubspotLeadContext): Promise<string | null> {
  const existingId = await findContactIdByEmail(input.email);
  if (existingId === undefined) return null;
  const properties = buildContactProperties(input);
 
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
 
  const dealProperties: Record<string, unknown> = {
    pipeline: getPipelineId(),
    dealstage: params.stageId,
    dealname: `${params.lead.fullName} - ${params.lead.subject || "Inquiry"}`,
  };
 
  const created = await hubspotFetch<HubspotDealCreateResponse>(
    `/crm/v3/objects/deals`,
    { method: "POST", body: JSON.stringify({ properties: dealProperties }) }
  );
 
  return created?.id ? String(created.id) : null;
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
  const existingId = await findContactIdByEmail(input.email);
  if (existingId === undefined) throw new Error("HubSpot contact lookup failed");
  const properties = buildContactProperties(input);
 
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

type HubspotDeliveryOutcome = {
  contact: HubspotRecordOutcome;
  deal: HubspotRecordOutcome;
  association: "succeeded" | "failed" | "skipped";
};

export async function upsertContactAndCreateDeal(params: {
  routeKey: "contact" | "premium-home-form" | "book-consultation" | "careers";
  lead: HubspotLeadContext;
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
    : await upsertContactByEmail(params.lead);

  if (!contactId) {
    outcome.contact = { status: "failed" };
    console.error("[HubSpot] Contact sync failed");
    return outcome;
  }
  outcome.contact = { status: "succeeded", id: contactId };

  const stageId = getStageIdForRouteKey(params.routeKey);
  const previousDeal = params.previous?.deal;
  const dealId = previousDeal?.status === "succeeded"
    ? previousDeal.id
    : stageId && await createDealForContact({ stageId, lead: params.lead });
  if (dealId === undefined || dealId === "") return outcome;
  if (!dealId) {
    outcome.deal = { status: "failed" };
    console.error("[HubSpot] Deal sync failed after contact sync");
    return outcome;
  }
  outcome.deal = { status: "succeeded", id: dealId };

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
 