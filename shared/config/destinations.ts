export type DestinationGroup =
  | "Flagship Destination"
  | "English-Speaking Destinations"
  | "European Destinations"
  | "Middle East";

export interface StudyDestination {
  order: number;
  id: string;
  slug: string;
  name: string;
  shortName: string;
  flag: string;
  group: DestinationGroup;
  isFlagship?: boolean;
  href: string;
  legacyHref: string;
  tag: string;
  intakes: string;
  estimatedTuition: string;
  scholarshipSummary: string;
  intro: string;
  imageUrl: string;
  whatsappMessage: string;
}

/**
 * Authoritative 11 Approved Study Destinations in exact display order.
 * No other destinations may appear in active navigation, forms, filters, or sitemaps.
 */
export const APPROVED_DESTINATIONS: StudyDestination[] = [
  {
    order: 1,
    id: "uk",
    slug: "united-kingdom",
    name: "United Kingdom",
    shortName: "United Kingdom",
    flag: "🇬🇧",
    group: "Flagship Destination",
    isFlagship: true,
    href: "/destinations/united-kingdom",
    legacyHref: "/study-in-uk",
    tag: "Flagship · 1-Year Master's",
    intakes: "January, May & September",
    estimatedTuition: "£12,000 – £24,000 / year (indicative)",
    scholarshipSummary: "Chevening, Commonwealth & university merit bursaries",
    intro: "Explore 40+ UK universities with 1-year Master's degrees, structured CAS support, and Graduate Visa guidance.",
    imageUrl: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=900&q=80",
    whatsappMessage:
      "Hi Nawins Education, I am interested in studying in the United Kingdom. Please help me understand my eligibility, university options and estimated costs.",
  },
  {
    order: 2,
    id: "canada",
    slug: "canada",
    name: "Canada",
    shortName: "Canada",
    flag: "🇨🇦",
    group: "English-Speaking Destinations",
    href: "/destinations/canada",
    legacyHref: "/study-in-canada",
    tag: "Co-op & PGWP Pathways",
    intakes: "January, May & September",
    estimatedTuition: "CAD 18,000 – 36,000 / year (indicative)",
    scholarshipSummary: "Institutional entrance awards & graduate assistantships",
    intro: "Industry-integrated colleges and universities with co-op work placements and structured study permit guidance.",
    imageUrl: "https://images.unsplash.com/photo-1517935706615-2717063c2225?w=900&q=80",
    whatsappMessage:
      "Hi Nawins Education, I am interested in studying in Canada. Please guide me on eligible institutions, intakes, and study permit requirements.",
  },
  {
    order: 3,
    id: "australia",
    slug: "australia",
    name: "Australia",
    shortName: "Australia",
    flag: "🇦🇺",
    group: "English-Speaking Destinations",
    href: "/destinations/australia",
    legacyHref: "/study-in-australia",
    tag: "Group of Eight & Applied Tech",
    intakes: "February & July",
    estimatedTuition: "AUD 26,000 – 45,000 / year (indicative)",
    scholarshipSummary: "Australia Awards & university merit tuition reductions",
    intro: "Globally ranked Australian universities with strong engineering, nursing, business, and research pathways.",
    imageUrl: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=900&q=80",
    whatsappMessage:
      "Hi Nawins Education, I am interested in studying in Australia. Please share university options, Subclass 500 visa guidance, and cost estimates.",
  },
  {
    order: 4,
    id: "new-zealand",
    slug: "new-zealand",
    name: "New Zealand",
    shortName: "New Zealand",
    flag: "🇳🇿",
    group: "English-Speaking Destinations",
    href: "/destinations/new-zealand",
    legacyHref: "/study-in-new-zealand",
    tag: "Safe & Research-Led",
    intakes: "February & July",
    estimatedTuition: "NZD 26,000 – 42,000 / year (indicative)",
    scholarshipSummary: "Manaaki New Zealand & university international scholarships",
    intro: "Quality-assured public universities in a safe, welcoming environment with practical industry connections.",
    imageUrl: "https://images.unsplash.com/photo-1507699622108-4be3abd695ad?w=900&q=80",
    whatsappMessage:
      "Hi Nawins Education, I am interested in studying in New Zealand. Please help me with university shortlisting and fee details.",
  },
  {
    order: 5,
    id: "usa",
    slug: "usa",
    name: "United States of America",
    shortName: "United States",
    flag: "🇺🇸",
    group: "English-Speaking Destinations",
    href: "/destinations/usa",
    legacyHref: "/study-in-usa",
    tag: "STEM OPT & Research",
    intakes: "Fall (August) & Spring (January)",
    estimatedTuition: "USD 22,000 – 50,000 / year (indicative)",
    scholarshipSummary: "Merit fellowships, assistantships & Fulbright pathways",
    intro: "Leading global research universities with flexible curricula, STEM OPT pathways, and assistantship options.",
    imageUrl: "https://images.unsplash.com/photo-1485738422979-f5c462d49f74?w=900&q=80",
    whatsappMessage:
      "Hi Nawins Education, I am interested in studying in the United States. Please guide me on university shortlisting, intakes, and F-1 visa preparation.",
  },
  {
    order: 6,
    id: "france",
    slug: "france",
    name: "France",
    shortName: "France",
    flag: "🇫🇷",
    group: "European Destinations",
    href: "/destinations/france",
    legacyHref: "/study-in-france",
    tag: "Grandes Écoles & Business",
    intakes: "September & January",
    estimatedTuition: "€3,770 – €18,000 / year (indicative)",
    scholarshipSummary: "Eiffel Excellence, Charpak & business school merit awards",
    intro: "Triple-accredited business schools and English-taught Master's programmes in Europe's leading hub for luxury, tech, and management.",
    imageUrl: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=900&q=80",
    whatsappMessage:
      "Hi Nawins Education, I am interested in studying in France. Please help me with English-taught programmes and Campus France guidance.",
  },
  {
    order: 7,
    id: "malta",
    slug: "malta",
    name: "Malta",
    shortName: "Malta",
    flag: "🇲🇹",
    group: "European Destinations",
    href: "/destinations/malta",
    legacyHref: "/study-in-malta",
    tag: "English-Speaking EU Hub",
    intakes: "February, May & October",
    estimatedTuition: "€7,000 – €14,000 / year (indicative)",
    scholarshipSummary: "Institutional bursaries & EU-aligned tuition pathways",
    intro: "Affordable English-taught undergraduate and postgraduate degrees in an English-speaking European Union nation.",
    imageUrl: "https://images.unsplash.com/photo-1514222134-b57cbb8ce073?w=900&q=80",
    whatsappMessage:
      "Hi Nawins Education, I am interested in studying in Malta. Please share eligible courses, tuition estimates, and visa steps.",
  },
  {
    order: 8,
    id: "czech-republic",
    slug: "czech-republic",
    name: "Czech Republic",
    shortName: "Czech Republic",
    flag: "🇨🇿",
    group: "European Destinations",
    href: "/destinations/czech-republic",
    legacyHref: "/study-in-czech-republic",
    tag: "Central Europe · Engineering & Medicine",
    intakes: "September & February",
    estimatedTuition: "€3,000 – €12,000 / year (indicative)",
    scholarshipSummary: "Czech Government & university merit scholarships",
    intro: "Historic Central European universities offering English-taught engineering, IT, business, and medical programmes with reasonable living costs.",
    imageUrl: "https://images.unsplash.com/photo-1541849546-216549ae216d?w=900&q=80",
    whatsappMessage:
      "Hi Nawins Education, I am interested in studying in the Czech Republic. Please share English-taught universities, fees, and visa guidance.",
  },
  {
    order: 9,
    id: "uae",
    slug: "uae",
    name: "United Arab Emirates",
    shortName: "UAE",
    flag: "🇦🇪",
    group: "Middle East",
    href: "/destinations/uae",
    legacyHref: "/study-in-uae",
    tag: "UK & Global Branch Campuses",
    intakes: "September & January",
    estimatedTuition: "AED 45,000 – 85,000 / year (indicative)",
    scholarshipSummary: "Campus merit discounts & early-bird tuition waivers",
    intro: "Study at accredited UK, Australian, and international branch campuses in Dubai and Abu Dhabi close to India.",
    imageUrl: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=900&q=80",
    whatsappMessage:
      "Hi Nawins Education, I am interested in studying in the UAE. Please help me explore UK/international campus options and fees.",
  },
  {
    order: 10,
    id: "ireland",
    slug: "ireland",
    name: "Ireland",
    shortName: "Ireland",
    flag: "🇮🇪",
    group: "English-Speaking Destinations",
    href: "/destinations/ireland",
    legacyHref: "/study-in-ireland",
    tag: "EU Tech & Pharma Hub",
    intakes: "September & January",
    estimatedTuition: "€12,000 – €22,000 / year (indicative)",
    scholarshipSummary: "Government of Ireland (GOI-IES) & university merit awards",
    intro: "English-speaking EU member state hosting global technology and pharmaceutical headquarters with Stamp 1G stay-back options.",
    imageUrl: "https://images.unsplash.com/photo-1590089415225-401ed6f9db8e?w=900&q=80",
    whatsappMessage:
      "Hi Nawins Education, I am interested in studying in Ireland. Please guide me on universities, costs, and visa requirements.",
  },
  {
    order: 11,
    id: "germany",
    slug: "germany",
    name: "Germany",
    shortName: "Germany",
    flag: "🇩🇪",
    group: "European Destinations",
    href: "/destinations/germany",
    legacyHref: "/study-in-germany",
    tag: "Public Universities & Engineering",
    intakes: "Winter (October) & Summer (April)",
    estimatedTuition: "€0 – €1,500 semester fee (public) / €10k–€18k (private)",
    scholarshipSummary: "DAAD scholarships & tuition-free public university pathways",
    intro: "World-renowned engineering, AI, and management education with low-tuition public university options and APS guidance.",
    imageUrl: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=900&q=80",
    whatsappMessage:
      "Hi Nawins Education, I am interested in studying in Germany. Please guide me on APS, public/private universities, and blocked account requirements.",
  },
];

export const RETIRED_DESTINATION_PATHS = [
  "/study-in-cyprus",
  "/study-in-finland",
  "/study-in-georgia",
  "/study-in-italy",
  "/study-in-japan",
  "/study-in-netherlands",
  "/study-in-singapore",
  "/study-in-south-korea",
  "/study-in-spain",
  "/study-in-sweden",
  "/study-in-switzerland",
] as const;

export function findDestinationByIdOrName(query?: string): StudyDestination | undefined {
  if (!query) return undefined;
  const q = query.trim().toLowerCase();
  return APPROVED_DESTINATIONS.find(
    (d) =>
      d.id === q ||
      d.slug === q ||
      d.name.toLowerCase() === q ||
      d.shortName.toLowerCase() === q
  );
}
