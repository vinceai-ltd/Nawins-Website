import { COMPANY_CONFIG } from "./config/company";
import { CONTACTS_CONFIG } from "./config/contacts";
import { EMAIL_CONFIG } from "./config/email";
import {
  APPROVED_DESTINATIONS,
  RETIRED_DESTINATION_PATHS,
  findDestinationByIdOrName,
} from "./config/destinations";
import { STATISTICS_CONFIG, STATS_BY_ID } from "./config/statistics";

export {
  COMPANY_CONFIG,
  CONTACTS_CONFIG,
  EMAIL_CONFIG,
  APPROVED_DESTINATIONS,
  RETIRED_DESTINATION_PATHS,
  findDestinationByIdOrName,
  STATISTICS_CONFIG,
  STATS_BY_ID,
};

export const BRAND_CONFIG = COMPANY_CONFIG;

export const CONTACT_CONFIG = {
  emails: EMAIL_CONFIG,
  phones: CONTACTS_CONFIG.phones,
  offices: CONTACTS_CONFIG.offices,
  social: CONTACTS_CONFIG.social,
  calendarBookingUrl: CONTACTS_CONFIG.calendarBookingUrl,
} as const;

export type WhatsAppContext =
  | "homepage"
  | "uk"
  | "scholarship"
  | "budget_calculator"
  | "eligibility"
  | "destination"
  | "roadshow"
  | "general";

export const DEFAULT_WHATSAPP_MESSAGE =
  "Hi Nawins Education, I am interested in studying abroad. I would like a free eligibility assessment and university shortlist. Please guide me through the next steps.";

const CONTEXTUAL_WHATSAPP_MESSAGES: Record<WhatsAppContext, string> = {
  homepage: DEFAULT_WHATSAPP_MESSAGE,
  uk:
    findDestinationByIdOrName("uk")?.whatsappMessage ||
    "Hi Nawins Education, I am interested in studying in the United Kingdom. Please help me understand my eligibility, university options and estimated costs.",
  scholarship:
    "Hi Nawins Education, I would like to explore scholarship opportunities based on my academic profile.",
  budget_calculator:
    "Hi Nawins Education, I need guidance on planning my study abroad budget.",
  eligibility:
    "Hi Nawins Education, I just checked my study abroad eligibility and would like a personalised university shortlist.",
  destination: DEFAULT_WHATSAPP_MESSAGE,
  roadshow:
    "Hi Nawins Education, I am interested in the Nawins Global Education & Career Roadshow 2027.",
  general: DEFAULT_WHATSAPP_MESSAGE,
};

export function buildWhatsAppUrl(options?: {
  office?: "india" | "uk";
  context?: WhatsAppContext;
  customMessage?: string;
  destination?: string;
  referenceNumber?: string;
}): string {
  const office = options?.office === "uk" ? "uk" : "india";
  const waDigits = CONTACTS_CONFIG.phones[office].waDigits;

  let message =
    options?.customMessage ||
    CONTEXTUAL_WHATSAPP_MESSAGES[options?.context ?? "general"];

  if (options?.destination && !options?.customMessage) {
    const dest = findDestinationByIdOrName(options.destination);
    message =
      dest?.whatsappMessage ||
      `Hi Nawins Education, I am interested in studying in ${options.destination}. Please help me understand my eligibility, university options and estimated costs.`;
  }

  if (options?.referenceNumber) {
    message += ` (Ref: ${options.referenceNumber})`;
  }

  return `https://wa.me/${waDigits}?text=${encodeURIComponent(message)}`;
}

export function normalizeInternationalPhone(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;

  const cleaned = trimmed.replace(/[\s\-().]/g, "");
  if (/[a-zA-Z]/.test(cleaned)) return null;

  if (/^[6-9]\d{9}$/.test(cleaned)) return `+91${cleaned}`;
  if (/^0[6-9]\d{9}$/.test(cleaned)) return `+91${cleaned.slice(1)}`;
  if (/^\+[1-9]\d{7,14}$/.test(cleaned)) return cleaned;
  if (/^00[1-9]\d{7,14}$/.test(cleaned)) return `+${cleaned.slice(2)}`;
  if (/^[1-9]\d{10,14}$/.test(cleaned)) return `+${cleaned}`;

  return null;
}

export function isValidInternationalPhone(raw: string): boolean {
  return normalizeInternationalPhone(raw) !== null;
}
