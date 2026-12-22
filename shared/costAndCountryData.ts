/**
 * Configurable, verified reference cost and country comparison data.
 * All figures are indicative planning estimates with explicit assumptions and last-updated dates.
 */

export interface CountryCostProfile {
  id: string;
  name: string;
  currency: string;
  inrRate: number; // Approximate indicative planning rate
  tuitionMin: number;
  tuitionMax: number;
  tuitionDefault: number;
  livingMin: number;
  livingMax: number;
  livingDefault: number;
  accommodationDefault: number;
  visaAndHealthFee: number;
  travelDefault: number;
  insuranceDefault: number;
  additionalDefault: number;
  courseDuration: string;
  entryRequirements: string;
  scholarshipAvailability: string;
  languageRequirements: string;
  applicationTimeline: string;
  sourceNote: string;
  lastUpdated: string;
}

export const COST_DATA_LAST_UPDATED = "2026-12-22";

export const COUNTRY_COST_PROFILES: CountryCostProfile[] = [
  {
    id: "uk",
    name: "United Kingdom",
    currency: "GBP",
    inrRate: 108,
    tuitionMin: 12000,
    tuitionMax: 24000,
    tuitionDefault: 15500,
    livingMin: 10224,
    livingMax: 14830,
    livingDefault: 11500,
    accommodationDefault: 7200,
    visaAndHealthFee: 1266, // Student visa + 1yr IHS indicative
    travelDefault: 850,
    insuranceDefault: 250,
    additionalDefault: 800,
    courseDuration: "1 year (Taught Master's) · 3 years (UG)",
    entryRequirements: "55%–65%+ in Bachelor's for most Master's; 65%+ in 12th for UG",
    scholarshipAvailability: "Chevening, Commonwealth, and university merit bursaries (£1,500–£5,000+)",
    languageRequirements: "IELTS 6.0–6.5 overall (MOI accepted by select institutions)",
    applicationTimeline: "Sep intake: Apply Oct–May · Jan intake: Apply May–Oct",
    sourceNote: "UKVI maintenance guidance & published university international fee bands",
    lastUpdated: COST_DATA_LAST_UPDATED,
  },
  {
    id: "germany",
    name: "Germany",
    currency: "EUR",
    inrRate: 91,
    tuitionMin: 0,
    tuitionMax: 15000,
    tuitionDefault: 600, // Public university semester contribution
    livingMin: 11904,
    livingMax: 13500,
    livingDefault: 11904, // Blocked account annual benchmark
    accommodationDefault: 5400,
    visaAndHealthFee: 1450,
    travelDefault: 750,
    insuranceDefault: 450,
    additionalDefault: 700,
    courseDuration: "2 years (Master's) · 3–3.5 years (UG)",
    entryRequirements: "Strong Bachelor's (70%+ / 2.5 German grade) + APS certificate",
    scholarshipAvailability: "DAAD scholarships & tuition-free public university pathways",
    languageRequirements: "IELTS 6.5 for English-taught; TestDaF/Goethe for German-taught",
    applicationTimeline: "Winter (Oct): Apply Jan–May · Summer (Apr): Apply Aug–Nov",
    sourceNote: "DAAD & German Federal Foreign Office blocked account benchmark",
    lastUpdated: COST_DATA_LAST_UPDATED,
  },
  {
    id: "ireland",
    name: "Ireland",
    currency: "EUR",
    inrRate: 91,
    tuitionMin: 12000,
    tuitionMax: 22000,
    tuitionDefault: 15000,
    livingMin: 10000,
    livingMax: 14000,
    livingDefault: 11000,
    accommodationDefault: 6800,
    visaAndHealthFee: 400,
    travelDefault: 800,
    insuranceDefault: 550,
    additionalDefault: 750,
    courseDuration: "1 year (Master's) · 3–4 years (UG)",
    entryRequirements: "60%+ in Bachelor's for most taught Master's programmes",
    scholarshipAvailability: "Government of Ireland (GOI-IES) & university merit awards (€2,000–€5,000)",
    languageRequirements: "IELTS 6.5 (6.0 in some bands) / Duolingo / PTE",
    applicationTimeline: "Sep intake: Apply Nov–May",
    sourceNote: "Irish Immigration Service & Higher Education Institution published fees",
    lastUpdated: COST_DATA_LAST_UPDATED,
  },
  {
    id: "australia",
    name: "Australia",
    currency: "AUD",
    inrRate: 55,
    tuitionMin: 26000,
    tuitionMax: 45000,
    tuitionDefault: 34000,
    livingMin: 24505,
    livingMax: 29710,
    livingDefault: 29710, // Home Affairs living benchmark
    accommodationDefault: 14000,
    visaAndHealthFee: 2300,
    travelDefault: 1400,
    insuranceDefault: 700,
    additionalDefault: 1200,
    courseDuration: "1.5–2 years (Master's) · 3 years (UG)",
    entryRequirements: "60%–65%+ in Bachelor's from recognised Section 1/2 institutions",
    scholarshipAvailability: "Australia Awards & university merit scholarships (15%–30% tuition)",
    languageRequirements: "IELTS 6.5 overall (no band below 6.0) / PTE 58+",
    applicationTimeline: "Feb intake: Apply Jun–Nov · Jul intake: Apply Nov–Apr",
    sourceNote: "Australian Dept of Home Affairs financial capacity benchmark",
    lastUpdated: COST_DATA_LAST_UPDATED,
  },
  {
    id: "france",
    name: "France",
    currency: "EUR",
    inrRate: 91,
    tuitionMin: 3770,
    tuitionMax: 18000,
    tuitionDefault: 11000,
    livingMin: 7380,
    livingMax: 12000,
    livingDefault: 9600,
    accommodationDefault: 5400,
    visaAndHealthFee: 350,
    travelDefault: 750,
    insuranceDefault: 350,
    additionalDefault: 650,
    courseDuration: "1–2 years (Master's / Grande École)",
    entryRequirements: "55%–60%+ in Bachelor's; Campus France interview required",
    scholarshipAvailability: "Eiffel Excellence, Charpak & business school merit waivers",
    languageRequirements: "IELTS 6.0–6.5 for English-taught programmes",
    applicationTimeline: "Sep intake: Apply Nov–Apr via Campus France / direct",
    sourceNote: "Campus France & published Grande École international fee bands",
    lastUpdated: COST_DATA_LAST_UPDATED,
  },
  {
    id: "canada",
    name: "Canada",
    currency: "CAD",
    inrRate: 61,
    tuitionMin: 18000,
    tuitionMax: 36000,
    tuitionDefault: 23000,
    livingMin: 20635,
    livingMax: 24000,
    livingDefault: 20635, // IRCC GIC / living benchmark
    accommodationDefault: 10800,
    visaAndHealthFee: 450,
    travelDefault: 1500,
    insuranceDefault: 800,
    additionalDefault: 1000,
    courseDuration: "1–2 years (PG Diploma / Master's) · 4 years (UG)",
    entryRequirements: "65%–70%+ in Bachelor's + PAL where required",
    scholarshipAvailability: "Institutional entrance scholarships & graduate assistantships",
    languageRequirements: "IELTS 6.5 overall (no band below 6.0)",
    applicationTimeline: "Sep intake: Apply Oct–Mar · Jan intake: Apply Apr–Aug",
    sourceNote: "IRCC study permit financial requirement & DLI published fees",
    lastUpdated: COST_DATA_LAST_UPDATED,
  },
];
