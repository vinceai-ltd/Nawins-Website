import Navigation from "@/components/navigation/Navigation";
import Footer from "@/components/layout/Footer";
import CTASection from "@/components/CTASection";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { useMemo, useState } from "react";
import {
  GraduationCap,
  CalendarDays,
  Landmark,
  ShieldCheck,
  ExternalLink,
  MessageCircle,
  Info,
} from "lucide-react";
import { buildWhatsAppUrl } from "@shared/nawinsConfig";

type StudyLevel = "All" | "Postgraduate" | "Undergraduate" | "Doctoral / Research";
type ScholarshipType = "All" | "Government Funded" | "University Merit";

interface ScholarshipItem {
  id: string;
  country: string;
  name: string;
  provider: string;
  level: Exclude<StudyLevel, "All">;
  type: Exclude<ScholarshipType, "All">;
  funding: string;
  eligibility: string;
  intakeWindow: string;
  officialUrl: string;
  lastVerified: string;
}

const SCHOLARSHIPS: ScholarshipItem[] = [
  {
    id: "uk-chevening",
    country: "United Kingdom",
    name: "Chevening Scholarships",
    provider: "UK Foreign, Commonwealth & Development Office",
    level: "Postgraduate",
    type: "Government Funded",
    funding: "Full tuition, living stipend & airfare (competitive)",
    eligibility: "Bachelor's degree, 2+ years work experience, unconditional UK offer by deadline.",
    intakeWindow: "September intake (Applications typically Aug–Nov)",
    officialUrl: "https://www.chevening.org/scholarships/",
    lastVerified: "2026-12-22",
  },
  {
    id: "uk-great",
    country: "United Kingdom",
    name: "GREAT Scholarships (India)",
    provider: "British Council & Participating UK Universities",
    level: "Postgraduate",
    type: "Government Funded",
    funding: "Minimum £10,000 towards 1-year Master's tuition",
    eligibility: "Indian citizen with strong academic profile and offer for an eligible 1-year taught Master's.",
    intakeWindow: "September intake (Deadlines vary by university, typically Apr–Jun)",
    officialUrl: "https://study-uk.britishcouncil.org/scholarships-funding/great-scholarships",
    lastVerified: "2026-12-22",
  },
  {
    id: "uk-commonwealth",
    country: "United Kingdom",
    name: "Commonwealth Master's Scholarships",
    provider: "Commonwealth Scholarship Commission (CSC)",
    level: "Postgraduate",
    type: "Government Funded",
    funding: "Approved tuition fees, living allowance & travel",
    eligibility: "Indian citizen with first-class / upper second-class degree under CSC nominating themes.",
    intakeWindow: "September intake (Applications typically Sep–Oct)",
    officialUrl: "https://cscuk.fcdo.gov.uk/scholarships/commonwealth-masters-scholarships/",
    lastVerified: "2026-12-22",
  },
  {
    id: "germany-daad",
    country: "Germany",
    name: "DAAD Study Scholarships (All Disciplines & STEM)",
    provider: "German Academic Exchange Service (DAAD)",
    level: "Postgraduate",
    type: "Government Funded",
    funding: "Monthly stipend (~€992/month) + health & travel support",
    eligibility: "Above-average Bachelor's degree (completed within last 6 years) + motivation.",
    intakeWindow: "Winter intake (Deadlines vary by programme, typically Oct–Nov)",
    officialUrl: "https://www.daad.de/en/studying-in-germany/scholarships/daad-scholarships/",
    lastVerified: "2026-12-22",
  },
  {
    id: "ireland-goi",
    country: "Ireland",
    name: "Government of Ireland International Education Scholarship",
    provider: "Higher Education Authority (HEA) Ireland",
    level: "Postgraduate",
    type: "Government Funded",
    funding: "€10,000 stipend + full tuition fee waiver for 1 year",
    eligibility: "Offer of place at an eligible Irish HEI with outstanding academic & extracurricular record.",
    intakeWindow: "September intake (Applications typically Jan–Mar)",
    officialUrl: "https://hea.ie/policy/internationalisation/goi-ies/",
    lastVerified: "2026-12-22",
  },
  {
    id: "australia-awards",
    country: "Australia",
    name: "Australia Awards & Destination Merit Bursaries",
    provider: "Australian Universities & Dept. of Foreign Affairs",
    level: "Postgraduate",
    type: "University Merit",
    funding: "15%–50% international tuition fee bursaries (university-dependent)",
    eligibility: "Strong GPA/percentage in Bachelor's or 12th grade; automatic or separate merit application.",
    intakeWindow: "February & July intakes",
    officialUrl: "https://www.studyaustralia.gov.au/en/plan-your-studies/scholarships",
    lastVerified: "2026-12-22",
  },
  {
    id: "france-eiffel",
    country: "France",
    name: "France Excellence Eiffel Scholarship",
    provider: "French Ministry for Europe & Foreign Affairs / Campus France",
    level: "Postgraduate",
    type: "Government Funded",
    funding: "Monthly allowance (~€1,181 for Master's) + international travel",
    eligibility: "High-achieving applicants nominated directly by a French higher education institution.",
    intakeWindow: "September intake (University nominations typically Oct–Jan)",
    officialUrl: "https://www.campusfrance.org/en/eiffel-scholarship-program-of-excellence",
    lastVerified: "2026-12-22",
  },
  {
    id: "usa-fulbright",
    country: "United States of America",
    name: "Fulbright-Nehru Master's Fellowships",
    provider: "USIEF (United States-India Educational Foundation)",
    level: "Postgraduate",
    type: "Government Funded",
    funding: "Tuition support, living stipend, J-1 visa & health coverage",
    eligibility: "Indian citizen with 4-year degree (or equivalent), 3+ years work experience & leadership.",
    intakeWindow: "Fall intake (Applications typically Feb–May of prior year)",
    officialUrl: "https://www.usief.org.in/Fulbright-Nehru-Master-Fellowships.aspx",
    lastVerified: "2026-12-22",
  },
  {
    id: "nz-manaaki",
    country: "New Zealand",
    name: "University International Excellence Bursaries",
    provider: "New Zealand Public Universities",
    level: "Postgraduate",
    type: "University Merit",
    funding: "NZD 5,000 – NZD 10,000 tuition contribution",
    eligibility: "New international students with strong academic grades holding an offer for full-time study.",
    intakeWindow: "February & July intakes",
    officialUrl: "https://www.studywithnewzealand.govt.nz/en/how-to-apply/scholarships",
    lastVerified: "2026-12-22",
  },
  {
    id: "canada-merit",
    country: "Canada",
    name: "Entrance & Graduate Merit Awards",
    provider: "Canadian Designated Learning Institutions (DLIs)",
    level: "Undergraduate",
    type: "University Merit",
    funding: "CAD 2,000 – CAD 15,000 entrance awards (institution-dependent)",
    eligibility: "High school / undergraduate academic average; many evaluated automatically upon admission.",
    intakeWindow: "September & January intakes",
    officialUrl: "https://www.educanada.ca/scholarships-bourses/index.aspx?lang=eng",
    lastVerified: "2026-12-22",
  },
];

const DESTINATIONS = [
  "All",
  "United Kingdom",
  "Germany",
  "Ireland",
  "Australia",
  "France",
  "Canada",
  "New Zealand",
  "United States of America",
];

export default function ScholarshipPage() {
  const [, setLocation] = useLocation();
  const [selectedCountry, setSelectedCountry] = useState("All");
  const [selectedLevel, setSelectedLevel] = useState<StudyLevel>("All");
  const [selectedType, setSelectedType] = useState<ScholarshipType>("All");

  const filtered = useMemo(() => {
    return SCHOLARSHIPS.filter((item) => {
      const matchCountry = selectedCountry === "All" || item.country === selectedCountry;
      const matchLevel = selectedLevel === "All" || item.level === selectedLevel;
      const matchType = selectedType === "All" || item.type === selectedType;
      return matchCountry && matchLevel && matchType;
    });
  }, [selectedCountry, selectedLevel, selectedType]);

  return (
    <div className="min-h-screen bg-brand-subtle pb-16 md:pb-0">
      <Navigation />

      <section className="relative overflow-hidden py-16 sm:py-20 brand-hero">
        <div className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#108184]/20 blur-3xl" />
        <div className="container relative z-10 max-w-4xl">
          <span className="inline-block rounded-full brand-glass-dark px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#7EDAD6] mb-5">
            Scholarships &amp; Bursaries · 2027 Intakes
          </span>
          <h1 className="text-4xl sm:text-5xl font-normal tracking-[-0.025em] text-white mb-4">
            Find Verified Funding for Your Study Abroad Journey
          </h1>
          <p className="text-[#FAF8F5]/85 text-base sm:text-lg mb-7 leading-relaxed">
            Explore government-funded fellowships and university merit bursaries across our approved study destinations, with official eligibility criteria and deadline windows.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button
              onClick={() => setLocation("/free-assessment")}
              className="brand-cta text-white rounded-full px-7 py-5 font-bold text-sm cursor-pointer"
            >
              Get My Scholarship Shortlist
            </Button>
            <a
              href={buildWhatsAppUrl({ office: "india", context: "scholarship" })}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white hover:bg-white/20"
            >
              <MessageCircle className="w-4 h-4 text-[#7EDAD6]" /> Ask on WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container max-w-6xl">
          <div className="rounded-2xl border border-brand-hairline bg-white p-5 sm:p-6 mb-8 shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label htmlFor="sch-country" className="block text-xs font-semibold text-primary mb-1.5">
                  Study Destination
                </label>
                <select
                  id="sch-country"
                  value={selectedCountry}
                  onChange={(e) => setSelectedCountry(e.target.value)}
                  className="w-full h-10 rounded-xl border border-brand-hairline bg-brand-subtle px-3 text-sm text-primary"
                >
                  {DESTINATIONS.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="sch-level" className="block text-xs font-semibold text-primary mb-1.5">
                  Qualification Level
                </label>
                <select
                  id="sch-level"
                  value={selectedLevel}
                  onChange={(e) => setSelectedLevel(e.target.value as StudyLevel)}
                  className="w-full h-10 rounded-xl border border-brand-hairline bg-brand-subtle px-3 text-sm text-primary"
                >
                  {(["All", "Postgraduate", "Undergraduate"] as StudyLevel[]).map((l) => (
                    <option key={l} value={l}>
                      {l}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="sch-type" className="block text-xs font-semibold text-primary mb-1.5">
                  Scholarship Type
                </label>
                <select
                  id="sch-type"
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value as ScholarshipType)}
                  className="w-full h-10 rounded-xl border border-brand-hairline bg-brand-subtle px-3 text-sm text-primary"
                >
                  {(["All", "Government Funded", "University Merit"] as ScholarshipType[]).map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {filtered.length === 0 ? (
            <Card className="p-8 border border-brand-hairline bg-white text-center">
              <GraduationCap className="w-8 h-8 text-accent mx-auto mb-3" />
              <h2 className="text-lg font-bold text-brand-ink mb-2">No exact filter match</h2>
              <p className="text-sm text-muted-foreground mb-4">
                Many universities in Malta, Czech Republic, and UAE offer direct tuition bursaries evaluated upon admission. Request a personalised shortlist from our counsellors.
              </p>
              <Button
                onClick={() => {
                  setSelectedCountry("All");
                  setSelectedLevel("All");
                  setSelectedType("All");
                }}
                variant="outline"
                className="rounded-full"
              >
                Reset Filters
              </Button>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filtered.map((s) => (
                <Card key={s.id} className="p-6 border border-brand-hairline bg-white flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <div className="inline-flex items-center gap-2 rounded-full bg-brand-subtle border border-brand-hairline px-3 py-1">
                        <Landmark className="w-3.5 h-3.5 text-accent" />
                        <span className="text-xs font-semibold text-accent">{s.country}</span>
                      </div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-primary/70 bg-primary/5 px-2.5 py-1 rounded-full">
                        {s.type} · {s.level}
                      </span>
                    </div>

                    <h2 className="text-xl font-bold text-brand-ink">{s.name}</h2>
                    <p className="text-xs text-muted-foreground mt-1 mb-3">Provider: {s.provider}</p>

                    <div className="rounded-xl bg-brand-subtle border border-brand-hairline p-3.5 mb-4">
                      <p className="text-[11px] uppercase tracking-wider text-muted-foreground font-semibold">
                        Indicative Coverage
                      </p>
                      <p className="text-sm font-bold text-accent mt-0.5">{s.funding}</p>
                    </div>

                    <div className="space-y-2.5 text-sm text-muted-foreground">
                      <div className="flex items-start gap-2.5">
                        <ShieldCheck className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                        <span>{s.eligibility}</span>
                      </div>
                      <div className="flex items-start gap-2.5">
                        <CalendarDays className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                        <span>{s.intakeWindow}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-brand-hairline flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-2.5">
                      <Button
                        onClick={() => setLocation("/free-assessment")}
                        className="bg-accent hover:bg-[#0C6B6E] text-white rounded-full px-5 text-xs font-semibold cursor-pointer"
                      >
                        Check My Eligibility
                      </Button>
                      <a
                        href={s.officialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-brand-hairline px-4 py-2 text-xs font-semibold text-brand-ink hover:bg-brand-subtle"
                      >
                        Official Source <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                    <span className="text-[11px] text-muted-foreground">Reviewed {s.lastVerified}</span>
                  </div>
                </Card>
              ))}
            </div>
          )}

          <div className="mt-8 rounded-2xl border border-brand-hairline bg-white p-5 flex items-start gap-3">
            <Info className="w-5 h-5 text-accent shrink-0 mt-0.5" />
            <p className="text-xs text-muted-foreground leading-relaxed">
              Scholarship awards are competitive and determined solely by the respective government body or university based on academic merit, intake availability, and official deadlines. Nawins Education assists students with matching and application preparation and does not guarantee scholarship awards.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-brand-subtle">
        <div className="container">
          <CTASection
            title="Scholarship guidance tailored to your profile"
            subtitle="Share your marks, target intake, and destination — our counsellors will map realistic merit bursaries and external awards."
          />
        </div>
      </section>

      <Footer />
    </div>
  );
}
