declare global {
  interface Window {
    dataLayer: any[];
    gtag: (command: string, ...args: any[]) => void;
    fbq: any;
  }
}

export type NawinsAnalyticsEvent =
  | "homepage_cta_click"
  | "eligibility_started"
  | "eligibility_completed"
  | "university_search"
  | "destination_view"
  | "scholarship_view"
  | "budget_calculator_started"
  | "budget_calculator_completed"
  | "enquiry_form_started"
  | "enquiry_form_error"
  | "student_lead_saved"
  | "whatsapp_click"
  | "phone_click"
  | "consultation_started"
  | "consultation_requested"
  | "consultation_confirmed"
  | "workshop_registration"
  | "qualified_lead"
  | "application_submitted"
  | "student_enrolled"
  | "revenue_received"
  | "contact_page_view"
  | "pageview"
  | "utm_tracking"
  | "hubspot_form_submit"
  | "inquiry_submission";

const CONSENT_STORAGE_KEY = "nawins_cookie_consent";
const DEDUPE_CACHE = new Set<string>();

// Strict PII keys that must NEVER be transmitted to analytics or ad platforms
const PII_KEYS = new Set([
  "name",
  "fullName",
  "firstName",
  "lastName",
  "studentName",
  "email",
  "phone",
  "mobile",
  "whatsapp",
  "passportNumber",
  "message",
  "coverLetter",
  "address",
]);

function getConsentState(): { analytics: boolean; marketing: boolean; decided: boolean } {
  if (typeof window === "undefined") return { analytics: false, marketing: false, decided: false };
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return { analytics: false, marketing: false, decided: false };
    return JSON.parse(raw);
  } catch {
    return { analytics: false, marketing: false, decided: false };
  }
}

export function applyConsentToPlatforms(consent: { analytics: boolean; marketing: boolean }) {
  if (typeof window === "undefined") return;
  if (typeof window.gtag === "function") {
    window.gtag("consent", "update", {
      analytics_storage: consent.analytics ? "granted" : "denied",
      ad_storage: consent.marketing ? "granted" : "denied",
      ad_user_data: consent.marketing ? "granted" : "denied",
      ad_personalization: consent.marketing ? "granted" : "denied",
    });
  }
  if (consent.marketing) {
    initializeMetaPixel();
  }
}

export function sanitizeAnalyticsPayload(data?: Record<string, unknown>): Record<string, unknown> {
  if (!data) return {};
  const clean: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(data)) {
    if (PII_KEYS.has(k)) continue;
    if (v === undefined || v === null || v === "") continue;
    clean[k] = v;
  }
  return clean;
}

function getDeviceCategory(): "mobile" | "tablet" | "desktop" {
  if (typeof window === "undefined") return "desktop";
  const w = window.innerWidth;
  if (w < 768) return "mobile";
  if (w < 1024) return "tablet";
  return "desktop";
}

export function initializeGoogleAnalytics() {
  const gaId = import.meta.env.VITE_GOOGLE_ANALYTICS_ID;
  if (!gaId) return;
  if (document.querySelector(`script[src*="gtag/js?id=${gaId}"]`)) return;

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () {
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", gaId);
}

export function initializeGTM() {
  const gtmId = import.meta.env.VITE_GTM_ID;
  if (!gtmId) return;
  if (document.querySelector(`script[src*="gtm.js?id=${gtmId}"]`)) return;

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${gtmId}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    "gtm.start": new Date().getTime(),
    event: "gtm.js",
  });
}

export function initializeMetaPixel() {
  const pixelId = import.meta.env.VITE_META_PIXEL_ID;
  if (!pixelId) return;
  if (window.fbq) return;

  const script = document.createElement("script");
  script.innerHTML = `!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${pixelId}');
fbq('track', 'PageView');`;
  document.head.appendChild(script);
}

export function trackEvent(
  eventName: NawinsAnalyticsEvent | string,
  eventData?: Record<string, unknown>,
  options?: { dedupeKey?: string }
) {
  if (typeof window === "undefined") return;

  if (options?.dedupeKey) {
    const key = `${eventName}:${options.dedupeKey}`;
    if (DEDUPE_CACHE.has(key)) return;
    DEDUPE_CACHE.add(key);
  }

  const consent = getConsentState();
  const safePayload = {
    ...sanitizeAnalyticsPayload(eventData),
    device_category: getDeviceCategory(),
    page_path: window.location.pathname,
  };

  if (consent.analytics || !consent.decided) {
    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, safePayload);
    }
    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({
        event: eventName,
        ...safePayload,
      });
    }
  }

  if (consent.marketing && typeof window.fbq === "function") {
    window.fbq("trackCustom", eventName, safePayload);
  }
}

export function trackConversion(value: number, currency: string = "INR") {
  trackEvent("revenue_received", {
    value,
    currency,
  });
}

export function trackInquiry(inquiryData: Record<string, unknown>) {
  trackEvent("student_lead_saved", sanitizeAnalyticsPayload(inquiryData));
}
