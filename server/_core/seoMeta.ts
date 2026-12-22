import { APPROVED_DESTINATIONS } from "../../shared/config/destinations";

export interface RouteMeta {
  title: string;
  description: string;
  canonicalPath?: string;
  noindex?: boolean;
}

const STATIC_ROUTE_META: Record<string, RouteMeta> = {
  "/": {
    title: "Nawins Education | Your Study Abroad Journey Starts Here",
    description:
      "Explore 50+ university partners across 11 study destinations with personalised guidance from Nawins Education. Free eligibility assessment, scholarships, and visa support.",
  },
  "/ta": {
    title: "நவின்ஸ் எஜுகேஷன் | வெளிநாட்டு உயர்கல்வி ஆலோசனை | Nawins Education",
    description:
      "தமிழ் மற்றும் ஆங்கிலத்தில் வெளிநாட்டு உயர்கல்வி, பல்கலைக்கழகத் தேர்வு, கல்வி உதவித்தொகை மற்றும் விசா வழிகாட்டுதல்.",
  },
  "/destinations": {
    title: "11 Approved Study Abroad Destinations | Nawins Education",
    description:
      "Explore 11 approved study destinations led by the United Kingdom (40+ UK universities), Canada, Australia, New Zealand, USA, France, Malta, Czech Republic, UAE, Ireland, and Germany.",
  },
  "/universities": {
    title: "50+ Partner Universities & Courses | Nawins Education",
    description:
      "Browse 50+ partner universities including 40+ UK universities. Shortlist programmes matched to your marks, budget, and 2027 intake goals.",
  },
  "/scholarships": {
    title: "Study Abroad Scholarships & Bursaries | Nawins Education",
    description:
      "Explore merit scholarships, government awards, and early-bird tuition bursaries across 11 study destinations.",
  },
  "/visa-guidance": {
    title: "Student Visa & Immigration Guidance | Nawins Education",
    description:
      "Source-backed student visa checklists, UK Graduate Visa (Jan 2027) guidance, and document review support.",
  },
  "/free-assessment": {
    title: "Free Study Abroad Profile Assessment | Nawins Education",
    description:
      "Get a free eligibility assessment and personalised university shortlist matched to your marks and budget.",
  },
  "/eligibility-checker": {
    title: "7-Step University Eligibility Checker | Nawins Education",
    description:
      "Check your study abroad eligibility across 11 destinations based on qualification, marks, budget, and English test status.",
  },
  "/budget-calculator": {
    title: "Study Abroad Budget Calculator (INR & Local Currency) | Nawins Education",
    description:
      "Estimate tuition, living expenses, accommodation, visa fees, travel, insurance, and scholarships across 11 study destinations.",
  },
  "/country-comparison": {
    title: "Compare Study Abroad Countries | Nawins Education",
    description:
      "Compare tuition, living costs, course duration, language requirements, and post-study work guidance across 11 approved destinations.",
  },
  "/intake-planner": {
    title: "2027 Intake & Application Timeline Planner | Nawins Education",
    description:
      "Build a step-by-step application preparation timeline for May 2027, September 2027, and January 2028 intakes.",
  },
  "/book-consultation": {
    title: "Book a Free Counselling Consultation | Nawins Education",
    description:
      "Schedule a free 1-on-1 study abroad counselling session with our Tiruchengode or London admissions team.",
  },
  "/college-connect": {
    title: "Nawins Global Education & Career Roadshow 2027 | College Connect",
    description:
      "Campus seminars, scholarship workshops, parent guidance sessions, and student assessments across Tamil Nadu.",
  },
  "/partners": {
    title: "Partner With Nawins Education | Institutional Desk",
    description:
      "University recruitment partnerships, college collaborations, and B2B proposals with Nawins EduTech Private Limited.",
  },
  "/about": {
    title: "About Nawins Education | Global Education Consultants",
    description:
      "Learn about Nawins Education — 180+ students guided, 50+ university partners, 98% historical visa approval rate, across 11 study destinations.",
  },
  "/services": {
    title: "Student Services | Nawins Education",
    description:
      "University shortlisting, admission guidance, visa support, education loan assistance, accommodation, and parent counselling.",
  },
  "/contact": {
    title: "Contact Nawins Education | Tiruchengode & London Offices",
    description:
      "Contact Nawins Education in Tiruchengode (+91 99437 38177) or London (+44 77780 99414) or email info@nawinseducation.com.",
  },
  "/careers": {
    title: "Careers at Nawins Education",
    description:
      "Join Nawins Education as an admissions counsellor or student support specialist.",
  },
  "/privacy": {
    title: "Privacy Policy | Nawins Education",
    description: "Privacy Policy for Nawins Education (Nawins EduTech Private Limited).",
  },
  "/terms": {
    title: "Terms & Conditions | Nawins Education",
    description: "Terms and Conditions for Nawins Education.",
  },
  "/cookies": {
    title: "Cookie Policy | Nawins Education",
    description: "Cookie Policy and consent preferences for www.nawinseducation.com.",
  },
};

export function resolveRouteMeta(rawPath: string): RouteMeta {
  const cleanPath = rawPath.split("?")[0].replace(/\/+$/, "") || "/";

  if (cleanPath.startsWith("/admin")) {
    return {
      title: "Admin Portal | Nawins Education",
      description: "Internal admissions CRM and management dashboard.",
      noindex: true,
    };
  }

  if (STATIC_ROUTE_META[cleanPath]) {
    return { ...STATIC_ROUTE_META[cleanPath], canonicalPath: cleanPath };
  }

  const dest = APPROVED_DESTINATIONS.find(
    (d) => d.href === cleanPath || d.legacyHref === cleanPath
  );
  if (dest) {
    return {
      title: `Study in ${dest.name} | Nawins Education`,
      description: `${dest.intro} Intakes: ${dest.intakes}.`,
      canonicalPath: dest.href,
    };
  }

  if (cleanPath.startsWith("/study-abroad-consultants/")) {
    const city = cleanPath.split("/").pop() || "tamil-nadu";
    const titleCity = city.charAt(0).toUpperCase() + city.slice(1);
    return {
      title: `Study Abroad Consultants for ${titleCity} Students | Nawins Education`,
      description: `Free study abroad counselling, university shortlisting, scholarship guidance, and visa support for students in ${titleCity}, Tamil Nadu.`,
      canonicalPath: cleanPath,
    };
  }

  return {
    title: "Nawins Education | Study Abroad Consultants",
    description:
      "Personalised overseas education guidance across 11 international study destinations.",
    canonicalPath: cleanPath,
  };
}

function escapeHtmlAttr(val: string): string {
  return val
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export function injectRouteMetaIntoHtml(html: string, requestUrl: string): string {
  const meta = resolveRouteMeta(requestUrl);
  const canonicalUrl = `https://www.nawinseducation.com${meta.canonicalPath ?? "/"}`;
  const safeTitle = escapeHtmlAttr(meta.title);
  const safeDesc = escapeHtmlAttr(meta.description);
  const safeCanonical = escapeHtmlAttr(canonicalUrl);

  let out = html
    .replace(/<title>[^<]*<\/title>/i, `<title>${safeTitle}</title>`)
    .replace(
      /<meta\s+name="description"[^>]*>/i,
      `<meta name="description" content="${safeDesc}" />`
    )
    .replace(
      /<link\s+rel="canonical"[^>]*>/i,
      `<link rel="canonical" href="${safeCanonical}" />`
    )
    .replace(
      /<meta\s+property="og:title"[^>]*>/i,
      `<meta property="og:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+property="og:description"[^>]*>/i,
      `<meta property="og:description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+property="og:url"[^>]*>/i,
      `<meta property="og:url" content="${safeCanonical}" />`
    );

  if (meta.noindex && !out.includes('name="robots"')) {
    out = out.replace(
      "</head>",
      `  <meta name="robots" content="noindex, nofollow" />\n</head>`
    );
  }

  return out;
}
