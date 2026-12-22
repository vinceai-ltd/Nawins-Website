/**
 * Centralised Brand, Domain, Contact & Compliance Configuration
 * Single source of truth for Nawins Education / Nawins EduTech Private Limited.
 */

export const BRAND_CONFIG = {
  brandName: "Nawins Education",
  legalEntity: "Nawins EduTech Private Limited",
  primaryDomain: "www.nawinseducation.com",
  primaryUrl: "https://www.nawinseducation.com",
  canonicalBaseUrl: "https://www.nawinseducation.com",
  legacyDomain: "nawinsedutech.com",
  legacyDomains: ["nawinsedutech.com", "www.nawinsedutech.com", "nawinsoe.com", "www.nawinsoe.com"],
  tagline: "Global Education Consultants",
} as const;

export const CONTACT_CONFIG = {
  // Verified existing emails — continue using until nawinseducation.com mailboxes are verified operational
  verifiedEmails: {
    general: "info@nawinsedutech.com",
    careers: "careers@nawinsedutech.com",
  },
  // Proposed domain emails — DO NOT display publicly until mailbox delivery is verified
  proposedEmails: {
    info: "info@nawinseducation.com",
    admissions: "admissions@nawinseducation.com",
    partners: "partners@nawinseducation.com",
    careers: "careers@nawinseducation.com",
    support: "support@nawinseducation.com",
  },
  // Published phone & WhatsApp numbers (India is default for Indian student enquiries)
  phones: {
    india: {
      display: "+91 99437 38177",
      e164: "+919943738177",
      waDigits: "919943738177",
      label: "India Admissions Desk",
      city: "Tiruchengode, Tamil Nadu",
      timezone: "Asia/Kolkata",
      hours: "Mon–Sat, 9:00 AM – 6:00 PM IST",
    },
    uk: {
      display: "+44 77780 99414",
      e164: "+447778099414",
      waDigits: "447778099414",
      label: "UK Desk",
      city: "London, United Kingdom",
      timezone: "Europe/London",
      hours: "Mon–Fri, 9:00 AM – 5:30 PM GMT",
    },
    uae: {
      display: "+971 58 992 2059",
      e164: "+971589922059",
      waDigits: "971589922059",
      label: "UAE Desk",
      city: "Dubai, United Arab Emirates",
      timezone: "Asia/Dubai",
      hours: "Mon–Sat, 9:30 AM – 6:30 PM GST",
    },
  },
  offices: {
    tiruchengode: {
      name: "Head Office — Tiruchengode",
      address:
        "No 59/3 - 13/4, 3rd Floor, HDFC Bank Upstairs, Marappa Gounder Plaza, West Car Street, Tiruchengode, Namakkal, Tamil Nadu – 637211",
      shortAddress: "Marappa Gounder Plaza, West Car Street, Tiruchengode, TN 637211",
      mapUrl: "https://maps.app.goo.gl/6vQP9QaPtvaMpx1A8",
    },
  },
  social: {
    linkedin: "https://www.linkedin.com/company/nawins-education/",
    instagram: "https://www.instagram.com/nawins_education/",
    facebook: "https://www.facebook.com/profile.php?id=61590763943705",
    x: "https://www.x.com/nawinseducation/",
    whatsappCommunity: "https://chat.whatsapp.com/Bqy00y2F3qX1jNQLMJmi0P",
  },
  calendarBookingUrl:
    "https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ25CqKjdcao9zckdQXO71Cbvd4PY8330aKP3Bi2mUHeeuPdrR35_CIXi2gEOH5t8nSdQm54IAEN",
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

const CONTEXTUAL_WHATSAPP_MESSAGES: Record<WhatsAppContext, string> = {
  homepage:
    "Hi Nawins Education, I would like a free study abroad assessment for the 2027 intake.",
  uk: "Hi Nawins Education, I am interested in studying in the UK. Please help me understand my eligibility, university options and estimated costs.",
  scholarship:
    "Hi Nawins Education, I would like to explore scholarship opportunities based on my academic profile.",
  budget_calculator:
    "Hi Nawins Education, I need guidance on planning my study abroad budget.",
  eligibility:
    "Hi Nawins Education, I just checked my study abroad eligibility and would like a personalised university shortlist.",
  destination:
    "Hi Nawins Education, I would like guidance on university admissions, costs, and visa requirements for my preferred study destination.",
  roadshow:
    "Hi Nawins Education, I am interested in the Nawins Global Education & Career Roadshow 2027.",
  general:
    "Hi Nawins Education, I would like free counselling for studying abroad in 2027.",
};

export function buildWhatsAppUrl(options?: {
  office?: "india" | "uk" | "uae";
  context?: WhatsAppContext;
  customMessage?: string;
  destination?: string;
  referenceNumber?: string;
}): string {
  const office = options?.office ?? "india";
  const waDigits = CONTACT_CONFIG.phones[office].waDigits;
  let message =
    options?.customMessage ||
    CONTEXTUAL_WHATSAPP_MESSAGES[options?.context ?? "general"];

  if (options?.destination && !options?.customMessage) {
    message = `Hi Nawins Education, I am interested in studying in ${options.destination}. Please help me understand my eligibility, university options and estimated costs.`;
  }
  if (options?.referenceNumber) {
    message += ` (Ref: ${options.referenceNumber})`;
  }

  return `https://wa.me/${waDigits}?text=${encodeURIComponent(message)}`;
}

/**
 * Validates international phone numbers (supports +91, +44, +971, and 10-digit Indian mobile numbers).
 * Returns normalized E.164-like string or null if invalid.
 */
export function normalizeInternationalPhone(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;

  // Strip spaces, dashes, parentheses
  const cleaned = trimmed.replace(/[\s\-().]/g, "");

  // Reject obviously invalid patterns (e.g. all same digit or letters)
  if (/[a-zA-Z]/.test(cleaned)) return null;

  // Handle 10-digit Indian mobile number without country code (starts with 6-9)
  if (/^[6-9]\d{9}$/.test(cleaned)) {
    return `+91${cleaned}`;
  }

  // Handle 0-prefixed 11-digit Indian number
  if (/^0[6-9]\d{9}$/.test(cleaned)) {
    return `+91${cleaned.slice(1)}`;
  }

  // Handle + followed by 8 to 15 digits (ITU-T E.164)
  if (/^\+[1-9]\d{7,14}$/.test(cleaned)) {
    return cleaned;
  }

  // Handle 00-prefixed international
  if (/^00[1-9]\d{7,14}$/.test(cleaned)) {
    return `+${cleaned.slice(2)}`;
  }

  // Handle digits without + (11 to 15 digits, e.g. 919943738177)
  if (/^[1-9]\d{10,14}$/.test(cleaned)) {
    return `+${cleaned}`;
  }

  return null;
}

export function isValidInternationalPhone(raw: string): boolean {
  return normalizeInternationalPhone(raw) !== null;
}
