import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import Navigation from "@/components/navigation/Navigation";
import Footer from "@/components/layout/Footer";
import MotionWrapper from "@/components/animations/MotionWrapper";
import CinematicVideoHero from "@/components/premium/CinematicVideoHero";
import UniversityVideoShowcase from "@/components/premium/UniversityVideoShowcase";
import Destinations from "@/components/premium/Destinations";
import JourneyTimeline from "@/components/premium/JourneyTimeline";
import TestimonialsPremium from "@/components/premium/TestimonialsPremium";
import ContactFormPremium from "@/components/premium/ContactFormPremium";
import StudentEnquiryForm from "@/components/shared/StudentEnquiryForm";
import AnimatedCounter from "@/components/shared/AnimatedCounter";
import {
  APPROVED_DESTINATIONS,
  STATISTICS_CONFIG,
  buildWhatsAppUrl,
} from "@shared/nawinsConfig";
import { trackEvent } from "@/lib/analytics";
import {
  ArrowRight,
  Award,
  BookOpen,
  Calculator,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Compass,
  FileCheck2,
  GraduationCap,
  HeartHandshake,
  MessageCircle,
  Search,
  ShieldCheck,
  Users,
} from "lucide-react";

const FINDER_DESTINATIONS = [
  { label: "All 11 Study Destinations", href: "/destinations", query: "" },
  ...APPROVED_DESTINATIONS.map((d) => ({
    label: d.name,
    href: d.href,
    query: d.shortName,
  })),
];

const FINDER_FIELDS = [
  { id: "all", label: "All Subject Areas" },
  { id: "business", label: "Business & MBA" },
  { id: "engineering", label: "Engineering & Tech" },
  { id: "medicine", label: "Medicine & Health" },
  { id: "law", label: "Law & Humanities" },
  { id: "sciences", label: "Data & Sciences" },
];

const FINDER_LEVELS = [
  { id: "all", label: "All Study Levels" },
  { id: "ug", label: "Undergraduate (Bachelor's)" },
  { id: "pg", label: "Postgraduate (Master's)" },
  { id: "mba", label: "Executive & MBA" },
  { id: "phd", label: "Research / PhD" },
];

const HOME_FAQS = [
  {
    q: "How does Nawins Education shortlist universities for my marks and budget?",
    a: "We review your academic percentage or CGPA, degree background, English test status, preferred country, and total budget (including living expenses) to recommend universities where you meet published entry criteria.",
  },
  {
    q: "Do I need an IELTS score before starting my application?",
    a: "Not always. Many universities accept conditional applications while you prepare for IELTS, PTE, or TOEFL, and some offer English waivers or pre-sessional pathways depending on your board or medium of instruction.",
  },
  {
    q: "Are your counselling services free, and are there any hidden charges?",
    a: "Initial profile assessment, university shortlisting, and application guidance for our partner institutions are free for students. Any optional third-party fees (such as university application fees, visa fees, or language tests) are shared transparently upfront.",
  },
  {
    q: "Can my parents join the counselling session in Tamil or English?",
    a: "Yes. We actively encourage parent participation and offer dedicated family counselling sessions in both Tamil and English, covering safety, accommodation, education loans, and total cost planning.",
  },
  {
    q: "What is the UK Graduate Visa duration for 2027 applicants?",
    a: "Per current GOV.UK guidance, UK Graduate visa applications made from 1 January 2027 generally receive 18 months for eligible non-doctoral graduates and 3 years for eligible doctoral (PhD) graduates.",
  },
];

type FinderTab = "courses" | "destinations" | "scholarships" | "visa";

export default function Home() {
  const [, setLocation] = useLocation();
  const [finderTab, setFinderTab] = useState<FinderTab>("courses");
  const [searchKeyword, setSearchKeyword] = useState("");
  const [selectedDest, setSelectedDest] = useState("UK");
  const [selectedLevel, setSelectedLevel] = useState("all");
  const [selectedField, setSelectedField] = useState("all");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleFinderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    trackEvent("university_search", {
      tab: finderTab,
      destination: selectedDest,
      level: selectedLevel,
      field: selectedField,
    });
    if (finderTab === "destinations") {
      const match = FINDER_DESTINATIONS.find((d) => d.query === selectedDest);
      setLocation(match ? match.href : "/destinations");
      return;
    }
    if (finderTab === "scholarships") {
      setLocation("/scholarships");
      return;
    }
    if (finderTab === "visa") {
      setLocation("/visa-guidance");
      return;
    }
    const params = new URLSearchParams();
    const qValue = searchKeyword.trim() || selectedDest;
    if (qValue) params.set("q", qValue);
    if (selectedLevel !== "all") params.set("level", selectedLevel);
    if (selectedField !== "all") params.set("field", selectedField);
    const qs = params.toString();
    setLocation(qs ? `/universities?${qs}` : "/universities");
  };

  return (
    <MotionWrapper className="min-h-screen bg-brand-canvas pb-16 md:pb-0 overflow-x-clip">
      {/* 01. Responsive Navigation Header */}
      <Navigation />

      {/* 02. Cinematic University Video Hero + Admissions Open 2027 Watermark */}
      <CinematicVideoHero />

      {/* 03. Approved Trust Statistics Strip (5 Columns Desktop) */}
      <section className="py-10 bg-brand-subtle border-b border-brand-hairline">
        <div className="container space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {STATISTICS_CONFIG.map((stat) => (
              <div
                key={stat.id}
                className="rounded-2xl border border-brand-hairline bg-white p-5 text-center shadow-xs"
              >
                <p className="text-2xl sm:text-3xl font-extrabold text-primary">
                  <AnimatedCounter target={stat.numericTarget} suffix={stat.suffix} />
                </p>
                <p className="text-xs font-bold text-accent mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
          <p className="text-[11px] text-center text-muted-foreground">
            98% Visa Approval Rate reflects historical internal filing outcomes; visa decisions remain solely with national immigration authorities.
          </p>
        </div>
      </section>

      {/* 04. Experience University Life Around the World — Video Showcase */}
      <UniversityVideoShowcase />

      {/* 05. Quick Eligibility Assessment */}
      <section id="quick-eligibility" className="py-14 bg-white border-b border-brand-hairline">
        <div className="container">
          <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-8 items-start">
            <div className="space-y-4">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent">
                Step 1 · Quick Profile Check
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-primary">
                Get Your Personalised University Shortlist
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Enter your name, WhatsApp number, and current qualification. A counsellor will review your marks and budget and share matching university options for 2027 intakes.
              </p>
              <div className="rounded-2xl bg-[#F7F9FB] border border-brand-hairline p-5 space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider text-primary">
                  Prefer a self-guided check first?
                </p>
                <p className="text-xs text-muted-foreground">
                  Use our 7-step Eligibility Checker to explore destinations based on your percentage/CGPA, subject, budget, and English test status.
                </p>
                <Button
                  variant="outline"
                  onClick={() => setLocation("/eligibility-checker")}
                  className="rounded-full border-accent text-accent hover:bg-accent hover:text-white text-xs font-bold cursor-pointer"
                >
                  Open 7-Step Eligibility Checker <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                </Button>
              </div>
            </div>

            <div className="rounded-2xl border border-brand-hairline bg-[#F7F9FB] p-6 sm:p-7 shadow-sm">
              <StudentEnquiryForm
                leadSource="Homepage Quick Assessment"
                whatsappContext="homepage"
                compact
              />
            </div>
          </div>
        </div>
      </section>

      {/* Service Trust Indicators */}
      <section className="py-12 bg-brand-subtle border-b border-brand-hairline">
        <div className="container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: ShieldCheck,
                title: "Nawins Education",
                desc: "Operated by Nawins EduTech Private Limited with offices in Tiruchengode (India) and London (UK).",
              },
              {
                icon: FileCheck2,
                title: "Source-Backed Visa Guidance",
                desc: "Country visa checklists and post-study work rules reviewed against official government portals.",
              },
              {
                icon: HeartHandshake,
                title: "Transparent Service Terms",
                desc: "Free initial profile assessment and clear upfront disclosure of any third-party university or visa fees.",
              },
              {
                icon: Users,
                title: "Tamil & English Counselling",
                desc: "Dedicated student and parent sessions conducted in Tamil and English.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-brand-hairline bg-white p-5 shadow-xs"
              >
                <item.icon className="w-6 h-6 text-accent mb-3" />
                <h3 className="text-sm font-bold text-primary mb-1">{item.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 05. Study Destinations */}
      <Destinations />

      {/* 06. Study Abroad Budget Calculator Preview */}
      <section className="py-14 bg-white border-y border-brand-hairline">
        <div className="container">
          <div className="max-w-5xl mx-auto rounded-3xl brand-hero p-8 sm:p-10 text-white grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-8 items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold text-[#7EDAD6] mb-4">
                <Calculator className="w-3.5 h-3.5" /> Interactive Financial Planning
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
                Plan Your Complete Study Abroad Budget in INR &amp; Local Currency
              </h2>
              <p className="text-sm text-white/80 leading-relaxed mb-6">
                Estimate tuition fees, living expenses, accommodation, visa &amp; health surcharge, travel, insurance, and potential scholarship deductions before committing to an intake.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button
                  onClick={() => setLocation("/budget-calculator")}
                  className="brand-cta rounded-full px-6 py-5 text-sm font-bold text-white cursor-pointer"
                >
                  Open Budget Calculator <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setLocation("/country-comparison")}
                  className="rounded-full border-white/30 bg-white/5 px-6 py-5 text-sm font-semibold text-white hover:bg-white/15 cursor-pointer"
                >
                  Compare Countries
                </Button>
              </div>
            </div>
            <div className="rounded-2xl bg-white/10 border border-white/15 p-5 space-y-3 text-xs">
              <p className="font-bold text-[#7EDAD6] uppercase tracking-wider">What the calculator includes</p>
              {[
                "Annual tuition range by destination",
                "City-tier living & accommodation estimates",
                "Visa fee, IHS / health insurance & flight",
                "Scholarship adjustment & INR conversion",
              ].map((line) => (
                <div key={line} className="flex items-center gap-2 text-white/90">
                  <CheckCircle2 className="w-4 h-4 text-[#7EDAD6] shrink-0" />
                  <span>{line}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 07. University and Course Finder */}
      <section className="py-12 bg-brand-subtle">
        <div className="container">
          <div className="text-center mb-6">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent mb-2">
              University &amp; Course Finder
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-primary">
              Search Programmes, Destinations &amp; Visa Guidance
            </h2>
          </div>

          <div className="rounded-2xl bg-white shadow-sm border border-brand-hairline border-t-[3px] border-t-accent overflow-hidden">
            <div className="flex flex-wrap border-b border-brand-hairline bg-[#F7F9FB] px-4 pt-3 gap-1">
              {[
                { id: "courses", label: "Courses & Universities", icon: BookOpen },
                { id: "destinations", label: "Study Destinations", icon: Compass },
                { id: "scholarships", label: "Scholarships", icon: Award },
                { id: "visa", label: "Visa & Immigration", icon: ShieldCheck },
              ].map((tab) => {
                const Icon = tab.icon;
                const active = finderTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFinderTab(tab.id as FinderTab)}
                    className={`relative inline-flex items-center gap-2 rounded-t-xl px-4 py-3 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                      active ? "bg-white text-primary" : "text-muted-foreground hover:text-primary"
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${active ? "text-accent" : "text-muted-foreground"}`} />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <form onSubmit={handleFinderSubmit} className="p-5 sm:p-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                <input
                  type="text"
                  value={searchKeyword}
                  onChange={(e) => setSearchKeyword(e.target.value)}
                  placeholder="Course, university, or keyword..."
                  className="h-11 rounded-xl border border-brand-hairline px-3.5 text-sm text-primary focus:outline-none focus:ring-2 focus:ring-accent/30"
                />
                <select
                  aria-label="Select destination"
                  value={selectedDest}
                  onChange={(e) => setSelectedDest(e.target.value)}
                  className="h-11 rounded-xl border border-brand-hairline px-3 text-sm text-primary bg-white"
                >
                  {FINDER_DESTINATIONS.map((d) => (
                    <option key={d.label} value={d.query}>
                      {d.label}
                    </option>
                  ))}
                </select>
                <select
                  aria-label="Select study level"
                  value={selectedLevel}
                  onChange={(e) => setSelectedLevel(e.target.value)}
                  className="h-11 rounded-xl border border-brand-hairline px-3 text-sm text-primary bg-white"
                >
                  {FINDER_LEVELS.map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.label}
                    </option>
                  ))}
                </select>
                <Button type="submit" className="h-11 rounded-xl brand-cta text-white font-bold text-sm cursor-pointer">
                  <Search className="w-4 h-4 mr-2" /> Search
                </Button>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                <span>Subject focus:</span>
                {FINDER_FIELDS.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setSelectedField(f.id)}
                    className={`rounded-full px-3 py-1 transition cursor-pointer ${
                      selectedField === f.id
                        ? "bg-primary text-white font-semibold"
                        : "bg-[#F7F9FB] text-primary hover:bg-[#EFF4F8]"
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* 08. Scholarship Opportunities */}
      <section className="py-14 bg-white border-y border-brand-hairline">
        <div className="container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent mb-2">
                Funding &amp; Bursaries
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-primary">
                Scholarship Opportunities for 2027 Intakes
              </h2>
            </div>
            <Button
              variant="outline"
              onClick={() => setLocation("/scholarships")}
              className="rounded-full border-accent text-accent hover:bg-accent hover:text-white font-semibold text-xs cursor-pointer"
            >
              Open Scholarship Finder <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                title: "Chevening & Commonwealth Scholarships",
                country: "United Kingdom",
                detail: "Government-funded awards for eligible Master's applicants with strong academic and leadership profiles.",
              },
              {
                title: "DAAD & Public University Tuition Waivers",
                country: "Germany",
                detail: "Many German public universities charge zero or nominal semester fees, plus DAAD funding for eligible programmes.",
              },
              {
                title: "University Merit & Early-Bird Bursaries",
                country: "UK, Ireland & Australia",
                detail: "Institutional tuition fee reductions based on academic percentage, early deposit, or regional eligibility.",
              },
            ].map((s) => (
              <div key={s.title} className="rounded-2xl border border-brand-hairline bg-[#F7F9FB] p-6">
                <span className="inline-block rounded-full bg-accent/10 px-3 py-1 text-[11px] font-bold text-accent mb-3">
                  {s.country}
                </span>
                <h3 className="text-base font-bold text-primary mb-2">{s.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed mb-4">{s.detail}</p>
                <button
                  type="button"
                  onClick={() => setLocation("/scholarships")}
                  className="text-xs font-bold text-accent hover:underline cursor-pointer"
                >
                  Check eligibility &amp; deadlines →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 09. How the Admission Process Works */}
      <JourneyTimeline />

      {/* 10. Verified Student Success Stories */}
      <TestimonialsPremium />

      {/* 11. Parent Guidance Section */}
      <section id="parent-guidance" className="py-16 bg-white border-y border-brand-hairline">
        <div className="container">
          <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent mb-2">
                For Parents &amp; Families in Tamil Nadu
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-primary mb-4">
                Transparent Guidance Parents Can Trust
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                Sending your son or daughter abroad is a major family decision. Our counsellors walk parents through university credibility, total INR expenses, education loan documentation, accommodation safety, and post-study options — in Tamil or English.
              </p>
              <div className="space-y-3">
                {[
                  "Joint parent-student counselling (in-person in Tiruchengode or online)",
                  "Clear breakdown of tuition, living costs, and education loan options",
                  "Verified university accommodation & pre-departure orientation",
                ].map((pt) => (
                  <div key={pt} className="flex items-start gap-2.5 text-sm text-primary">
                    <CheckCircle2 className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-brand-hairline bg-[#F7F9FB] p-6 sm:p-8 space-y-4">
              <GraduationCap className="w-8 h-8 text-accent" />
              <h3 className="text-lg font-bold text-primary">Speak With a Counsellor Together</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Book a family counselling call in Tamil or English, or message our Tiruchengode desk on WhatsApp.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button
                  onClick={() => setLocation("/book-consultation")}
                  className="brand-cta rounded-full px-5 py-2.5 text-xs font-bold text-white cursor-pointer"
                >
                  Book Family Consultation
                </Button>
                <a
                  href={buildWhatsAppUrl({ office: "india", context: "general" })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#25D366]/50 bg-white px-4 py-2 text-xs font-bold text-[#147a3b] hover:bg-[#25D366]/10"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" /> WhatsApp Tamil/English Desk
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 12. Meet Our Counsellors */}
      <section className="py-16 bg-brand-subtle">
        <div className="container">
          <div className="text-center mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent mb-2">
              Leadership &amp; Counselling Desk
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-primary">Meet Our Team</h2>
            <p className="text-sm text-muted-foreground max-w-xl mx-auto mt-2">
              Dedicated advisors supporting students from Tiruchengode and across Tamil Nadu with admissions, scholarships, and visa preparation.
            </p>
          </div>
          <div className="max-w-3xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              {
                name: "Vijaya Kanagaraj",
                role: "Founder & Managing Director",
                desc: "Leads student profile reviews, application documentation, scholarship checks, and pre-departure preparation.",
                image: "/assets/Vijaya.jpg",
                linkedin: "https://www.linkedin.com/in/vijayakanagaraj/",
              },
              {
                name: "Naveen C V",
                role: "Co-Director",
                desc: "Supports university shortlisting, admissions operations, and student guidance across India and the United Kingdom.",
                image: "/assets/Naveen.jpg",
                linkedin: "https://www.linkedin.com/in/naveen-c-v-824a66291/",
              },
            ].map((member) => (
              <div
                key={member.name}
                className="rounded-2xl border border-brand-hairline bg-white p-6 flex items-center gap-4 shadow-xs"
              >
                <div className="h-16 w-16 rounded-full bg-primary/10 overflow-hidden shrink-0 flex items-center justify-center text-primary font-bold text-lg">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="h-full w-full object-cover object-top"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                </div>
                <div>
                  <h3 className="text-base font-bold text-primary">{member.name}</h3>
                  <p className="text-xs font-semibold text-accent mb-1">{member.role}</p>
                  <p className="text-xs text-muted-foreground leading-relaxed">{member.desc}</p>
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-1.5 text-[11px] font-semibold text-accent hover:underline"
                  >
                    LinkedIn Profile →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 13. Upcoming Webinars and Counselling Events */}
      <section className="py-14 bg-white border-y border-brand-hairline">
        <div className="container">
          <div className="max-w-5xl mx-auto rounded-2xl border border-brand-hairline bg-[#F7F9FB] p-7 sm:p-9 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-3 py-1 text-[11px] font-bold text-accent mb-3">
                <Calendar className="w-3.5 h-3.5" /> 2027 Campus &amp; Online Events
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-primary mb-2">
                Nawins Global Education &amp; Career Roadshow 2027
              </h2>
              <p className="text-sm text-muted-foreground max-w-xl">
                Register for upcoming study abroad awareness seminars, scholarship &amp; budget workshops, and 1-on-1 profile assessments across Tamil Nadu colleges and online.
              </p>
            </div>
            <Button
              onClick={() => setLocation("/college-connect")}
              className="brand-cta rounded-full px-6 py-5 text-sm font-bold text-white shrink-0 cursor-pointer"
            >
              View Events &amp; Register <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* 14. Frequently Asked Questions */}
      <section className="py-16 bg-brand-subtle">
        <div className="container max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent mb-2">
              Common Questions
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-primary">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="space-y-3">
            {HOME_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-2xl border border-brand-hairline bg-white overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-primary hover:bg-[#F7F9FB] transition-colors cursor-pointer"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-accent shrink-0 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-xs sm:text-sm text-muted-foreground leading-relaxed border-t border-brand-hairline/60 pt-3">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 15. Final Student Enquiry CTA */}
      <ContactFormPremium />

      {/* 16. Comprehensive Footer */}
      <Footer />
    </MotionWrapper>
  );
}
