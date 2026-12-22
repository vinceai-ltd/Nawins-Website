import { trackEvent } from "./analytics";

export function initializeHubSpot() {
  const portalId = import.meta.env.VITE_HUBSPOT_PORTAL_ID;
  if (!portalId) return;

  const region = import.meta.env.VITE_HUBSPOT_REGION || "eu1";
  const script = document.createElement("script");
  script.src =
    region === "eu1"
      ? "https://js-eu1.hsforms.net/forms/shell.js"
      : "https://js.hsforms.net/forms/shell.js";
  document.body.appendChild(script);

  script.onload = () => {
    if ((window as any).hbspt) {
      (window as any).hbspt.enqueueForm = (window as any).hbspt.enqueueForm || [];
      // HubSpot will be available globally
    }
  };
}

export function embedHubSpotForm(formId: string, containerId: string) {
  const portalId = import.meta.env.VITE_HUBSPOT_PORTAL_ID;
  if (!portalId || !(window as any).hbspt) {
    console.warn("HubSpot not properly initialized");
    return;
  }

  (window as any).hbspt.forms.create({
    region: import.meta.env.VITE_HUBSPOT_REGION || "eu1",
    portalId: portalId,
    formId: formId,
    target: `#${containerId}`,
    onFormSubmit: () => {
      trackEvent("hubspot_form_submit", {
        formId,
      });
    },
  });
}

export function trackLeadCapture(leadData: {
  name?: string;
  email?: string;
  phone?: string;
  preferredCourse?: string;
  university?: string;
  destination?: string;
  referenceNumber?: string;
}) {
  // Never transmit PII (name, email, phone) to third-party analytics platforms
  trackEvent(
    "student_lead_saved",
    {
      preferredCourse: leadData.preferredCourse,
      university: leadData.university,
      destination_interest: leadData.destination,
    },
    leadData.referenceNumber ? { dedupeKey: leadData.referenceNumber } : undefined
  );
}

export function trackPageview(pageName: string, properties?: Record<string, any>) {
  trackEvent("pageview", {
    pageName,
    ...properties,
  });
}

export function trackUtmParams() {
  const params = new URLSearchParams(window.location.search);
  const utmData: Record<string, any> = {};

  if (params.has("utm_source"))
    utmData.utm_source = params.get("utm_source");
  if (params.has("utm_medium"))
    utmData.utm_medium = params.get("utm_medium");
  if (params.has("utm_campaign"))
    utmData.utm_campaign = params.get("utm_campaign");
  if (params.has("utm_content"))
    utmData.utm_content = params.get("utm_content");
  if (params.has("utm_term")) utmData.utm_term = params.get("utm_term");

  if (Object.keys(utmData).length > 0) {
    trackEvent("utm_tracking", utmData);
  }

  return utmData;
}

const ATTRIBUTION_STORAGE_KEY = "nawins_attribution_v1";

export interface AttributionData {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  landing_page?: string;
}

/**
 * Reads UTM parameters and landing_page from the current URL, merges them
 * with any previously persisted sessionStorage values, and returns the result.
 */
export function getPersistedAttribution(): AttributionData {
  if (typeof window === "undefined") return {};
  let stored: AttributionData = {};
  try {
    const raw = window.sessionStorage.getItem(ATTRIBUTION_STORAGE_KEY);
    if (raw) stored = JSON.parse(raw) as AttributionData;
  } catch {
    // ignore storage errors
  }

  const params = new URLSearchParams(window.location.search);
  const current: AttributionData = {};
  const keys = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;
  for (const k of keys) {
    const val = params.get(k);
    if (val) current[k] = val;
  }

  const merged: AttributionData = {
    ...stored,
    ...current,
    landing_page: stored.landing_page || window.location.pathname,
  };

  try {
    window.sessionStorage.setItem(ATTRIBUTION_STORAGE_KEY, JSON.stringify(merged));
  } catch {
    // ignore storage errors
  }

  return merged;
}
