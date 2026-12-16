export const ATTRIBUTION_FIELDS = [
  "lead_source",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "landing_page",
] as const;

export type AttributionData = Partial<Record<(typeof ATTRIBUTION_FIELDS)[number], string>>;

export function normalizeAttribution(input: unknown): AttributionData {
  if (!input || typeof input !== "object") return {};

  const source = input as Record<string, unknown>;
  const attribution: AttributionData = {};
  for (const field of ATTRIBUTION_FIELDS) {
    const value = source[field];
    if (typeof value === "string" && value.trim()) attribution[field] = value.trim();
  }
  return attribution;
}
