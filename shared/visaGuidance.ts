/**
 * Centralised, source-backed Visa & Post-Study Work Information.
 * Every time-sensitive immigration claim includes an official government source
 * and a last-reviewed date. Never promise guaranteed visa approval, admission,
 * employment, PR, scholarships, or loans.
 */

export interface CountryVisaPolicy {
  countryCode: string;
  countryName: string;
  visaName: string;
  postStudyWorkSummary: string;
  postStudyWorkBadge: string;
  keyRequirements: string[];
  officialSourceLabel: string;
  officialSourceUrl: string;
  lastReviewed: string;
  disclaimer: string;
}

export const VISA_DISCLAIMER =
  "Immigration rules and visa durations are set by national governments and may change. Nawins Education provides application guidance based on published official guidance and does not guarantee visa approval, admission, employment, or permanent residency.";

export const VISA_POLICIES: Record<string, CountryVisaPolicy> = {
  uk: {
    countryCode: "uk",
    countryName: "United Kingdom",
    visaName: "UK Student Visa (Student Route)",
    postStudyWorkBadge: "Graduate Visa: 18 Months (Non-Doctoral) / 3 Years (PhD) from Jan 2027",
    postStudyWorkSummary:
      "For UK Graduate visa applications made from 1 January 2027, eligible non-doctoral graduates generally receive 18 months to work or look for work in the UK, while eligible doctoral (PhD) graduates receive 3 years.",
    keyRequirements: [
      "Confirmation of Acceptance for Studies (CAS) from a licensed UK student sponsor",
      "English language proficiency as required by the university and UKVI",
      "Financial maintenance funds held for the required consecutive period",
      "Valid passport and Tuberculosis (TB) test certificate where applicable",
      "Immigration Health Surcharge (IHS) and visa application fee payment",
    ],
    officialSourceLabel: "GOV.UK — Graduate Visa & Student Visa",
    officialSourceUrl: "https://www.gov.uk/graduate-visa",
    lastReviewed: "2026-12-22",
    disclaimer: VISA_DISCLAIMER,
  },
  germany: {
    countryCode: "germany",
    countryName: "Germany",
    visaName: "German National Visa (Study Purposes)",
    postStudyWorkBadge: "Up to 18-Month Job-Seeker Residence Permit",
    postStudyWorkSummary:
      "Graduates of recognised German higher education institutions may apply for a residence permit of up to 18 months to seek qualified employment.",
    keyRequirements: [
      "University admission letter (Zulassungsbescheid) or conditional admission",
      "Proof of financial resources (commonly via a blocked account / Sperrkonto)",
      "APS certificate for Indian academic qualifications where required",
      "Valid health insurance coverage and recognised language proficiency",
    ],
    officialSourceLabel: "Make it in Germany — Official Portal",
    officialSourceUrl: "https://www.make-it-in-germany.com/en/study-vocational-training/studies-in-germany",
    lastReviewed: "2026-12-22",
    disclaimer: VISA_DISCLAIMER,
  },
  ireland: {
    countryCode: "ireland",
    countryName: "Ireland",
    visaName: "Ireland Study Visa (D-Visa) & Stamp 1G",
    postStudyWorkBadge: "Stamp 1G Post-Study Stay-Back (Subject to Degree Level)",
    postStudyWorkSummary:
      "Eligible graduates of Irish third-level institutions may apply under the Third Level Graduate Programme (Stamp 1G) for up to 12 months (Level 8) or up to 24 months (Level 9/10), subject to current Irish Immigration rules.",
    keyRequirements: [
      "Letter of acceptance from a recognised Irish institution",
      "Proof of fee payment and access to required living funds",
      "Private medical insurance and English language test score",
    ],
    officialSourceLabel: "Irish Immigration Service Delivery",
    officialSourceUrl: "https://www.irishimmigration.ie/coming-to-study-in-ireland/",
    lastReviewed: "2026-12-22",
    disclaimer: VISA_DISCLAIMER,
  },
  australia: {
    countryCode: "australia",
    countryName: "Australia",
    visaName: "Student Visa (Subclass 500)",
    postStudyWorkBadge: "Temporary Graduate Visa (Subclass 485)",
    postStudyWorkSummary:
      "Eligible graduates may apply for the Temporary Graduate Visa (Subclass 485); duration depends on qualification level and current Australian Home Affairs policy.",
    keyRequirements: [
      "Confirmation of Enrolment (CoE) from an Australian CRICOS-registered provider",
      "Genuine Student (GS) requirement and Overseas Student Health Cover (OSHC)",
      "Proof of financial capacity and English proficiency",
    ],
    officialSourceLabel: "Australian Department of Home Affairs",
    officialSourceUrl: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500",
    lastReviewed: "2026-12-22",
    disclaimer: VISA_DISCLAIMER,
  },
  france: {
    countryCode: "france",
    countryName: "France",
    visaName: "Long-Stay Student Visa (VLS-TS)",
    postStudyWorkBadge: "RECE Post-Study Job Search / Business Creation Permit",
    postStudyWorkSummary:
      "Eligible Master's or equivalent graduates from recognised French institutions may apply for a temporary residence permit (RECE / APS depending on bilateral rules) to seek employment or start a business.",
    keyRequirements: [
      "Campus France / EEF procedure completion where applicable",
      "Admission letter and proof of sufficient monthly financial resources",
      "Accommodation proof and valid passport",
    ],
    officialSourceLabel: "Campus France & France-Visas",
    officialSourceUrl: "https://france-visas.gouv.fr/en/student",
    lastReviewed: "2026-12-22",
    disclaimer: VISA_DISCLAIMER,
  },
  canada: {
    countryCode: "canada",
    countryName: "Canada",
    visaName: "Canadian Study Permit",
    postStudyWorkBadge: "Post-Graduation Work Permit (PGWP — Eligibility Applies)",
    postStudyWorkSummary:
      "Graduates from eligible Designated Learning Institutions (DLIs) meeting current IRCC field-of-study and language requirements may apply for a PGWP of up to 3 years depending on programme length.",
    keyRequirements: [
      "Letter of Acceptance from a Designated Learning Institution (DLI)",
      "Provincial Attestation Letter (PAL) where required",
      "Proof of tuition and living funds and biometrics",
    ],
    officialSourceLabel: "Immigration, Refugees and Citizenship Canada (IRCC)",
    officialSourceUrl: "https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada.html",
    lastReviewed: "2026-12-22",
    disclaimer: VISA_DISCLAIMER,
  },
  "new-zealand": {
    countryCode: "new-zealand",
    countryName: "New Zealand",
    visaName: "Fee Paying Student Visa",
    postStudyWorkBadge: "Post Study Work Visa (Eligibility by Qualification Level)",
    postStudyWorkSummary:
      "Graduates of eligible New Zealand Master's or Bachelor's degrees may apply for a Post Study Work Visa subject to current Immigration New Zealand rules.",
    keyRequirements: [
      "Offer of place from an NZQA-approved institution",
      "Proof of tuition fee payment and living funds",
      "Medical, chest X-ray, and police clearance certificates where required",
    ],
    officialSourceLabel: "Immigration New Zealand",
    officialSourceUrl: "https://www.immigration.govt.nz/new-zealand-visas/visas/category/study",
    lastReviewed: "2026-12-22",
    disclaimer: VISA_DISCLAIMER,
  },
  usa: {
    countryCode: "usa",
    countryName: "United States of America",
    visaName: "F-1 Student Visa",
    postStudyWorkBadge: "OPT (12 Months) + 24-Month STEM OPT Extension (Eligible Degrees)",
    postStudyWorkSummary:
      "Eligible F-1 graduates may apply for Optional Practical Training (OPT) for 12 months, with a 24-month extension available for qualifying STEM degree programmes.",
    keyRequirements: [
      "Form I-20 issued by a SEVP-certified US institution",
      "SEVIS I-901 fee payment and DS-160 confirmation",
      "Financial sponsorship proof and consular visa interview",
    ],
    officialSourceLabel: "U.S. Department of State — Student Visas",
    officialSourceUrl: "https://travel.state.gov/content/travel/en/us-visas/study/student-visa.html",
    lastReviewed: "2026-12-22",
    disclaimer: VISA_DISCLAIMER,
  },
  malta: {
    countryCode: "malta",
    countryName: "Malta",
    visaName: "Malta National Study Visa & Residence Permit",
    postStudyWorkBadge: "EU / Schengen Mobility & Employment Permit Pathways",
    postStudyWorkSummary:
      "Graduates may apply to extend stay or transition to work authorisation in Malta subject to Identità Malta and employer sponsorship rules.",
    keyRequirements: [
      "Acceptance letter from an MFHEA-licensed institution",
      "Proof of accommodation, health insurance, and sufficient funds",
    ],
    officialSourceLabel: "Identità Malta — Expatriates & Visas",
    officialSourceUrl: "https://identita.gov.mt/",
    lastReviewed: "2026-12-22",
    disclaimer: VISA_DISCLAIMER,
  },
  "czech-republic": {
    countryCode: "czech-republic",
    countryName: "Czech Republic",
    visaName: "Long-Term Visa / Residence Permit for Study Purposes",
    postStudyWorkBadge: "Up to 9-Month Job-Seeking Residence Permit",
    postStudyWorkSummary:
      "Graduates of accredited Czech higher education institutions may apply for a residence permit to seek employment or start a business.",
    keyRequirements: [
      "Official university admission confirmation",
      "Proof of accommodation and sufficient financial means",
      "Comprehensive travel/medical insurance and apostilled documents",
    ],
    officialSourceLabel: "Ministry of the Interior of the Czech Republic",
    officialSourceUrl: "https://frs.gov.cz/en/",
    lastReviewed: "2026-12-22",
    disclaimer: VISA_DISCLAIMER,
  },
  uae: {
    countryCode: "uae",
    countryName: "United Arab Emirates",
    visaName: "UAE Student Residence Visa",
    postStudyWorkBadge: "Employer-Sponsored Work Visa / Golden Visa Pathways (Eligibility Applies)",
    postStudyWorkSummary:
      "University-sponsored student residence visas are typically issued for 1 year (renewable) with post-study transition to employer-sponsored work visas.",
    keyRequirements: [
      "Official admission letter from a UAE-licensed university",
      "Passport copy, photographs, and university visa sponsorship processing",
    ],
    officialSourceLabel: "UAE Government — Student Visa",
    officialSourceUrl: "https://u.ae/en/information-and-services/visa-and-emirates-id/residence-visas/student-visa",
    lastReviewed: "2026-12-22",
    disclaimer: VISA_DISCLAIMER,
  },
};
