import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import Navigation from "@/components/navigation/Navigation";
import Footer from "@/components/layout/Footer";
import MotionWrapper from "@/components/animations/MotionWrapper";
import Destinations from "@/components/premium/Destinations";
import JourneyTimeline from "@/components/premium/JourneyTimeline";
import TestimonialsPremium from "@/components/premium/TestimonialsPremium";
import ContactFormPremium from "@/components/premium/ContactFormPremium";
import StudentEnquiryForm from "@/components/shared/StudentEnquiryForm";
import AnimatedCounter from "@/components/shared/AnimatedCounter";
import AmbientSparks from "@/components/shared/AmbientSparks";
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
  ChevronLeft,
  ChevronRight,
  Compass,
  FileCheck2,
  GraduationCap,
  HeartHandshake,
  MessageCircle,
  Pause,
  Play,
  Search,
  ShieldCheck,
  Users,
} from "lucide-react";

const HERO_SLIDES = [
  {
    id: "find-university",
    eyebrow: "Slide 1 · Find Your University",
    title: "Find Your University",
    subtitle: "Shortlists matched to your marks, degree background, and career goals across the UK, Germany, Ireland, Australia, France, and Canada.",
    image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=900&q=85",
    fallbackImage: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=900&q=80",
    ctaLabel: "Check Eligibility",
    ctaHref: "/eligibility-checker",
  },
  {
    id: "study-budget",
    eyebrow: "Slide 2 · Understand Your Study Abroad Budget",
    title: "Understand Your Study Abroad Budget",
    subtitle: "Estimate tuition, living costs, accommodation, visa fees, and education loan planning in INR and local currency before you apply.",
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=900&q=85",
    fallbackImage: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=900&q=80",
    ctaLabel: "Open Budget Calculator",
    ctaHref: "/budget-calculator",
  },
  {
    id: "scholarships-2027",
    eyebrow: "Slide 3 · Explore Scholarships and 2027 Admissions",
    title: "Explore Scholarships and 2027 Admissions",
    subtitle: "Compare merit awards, early-application bursaries, and 2027 intake timelines with verified official deadlines.",
    image: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=900&q=85",
    fallbackImage: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=900&q=80",
    ctaLabel: "Explore Scholarships",
    ctaHref: "/scholarships",
  },
] as const;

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
  const prefersReducedMotion = useReducedMotion();
  const [slideIdx, setSlideIdx] = useState(0);
  const [carouselPaused, setCarouselPaused] = useState(false);

  const [finderTab, setFinderTab] = useState<FinderTab>("courses");
  const [searchKeyword, setSearchKeyword] = useState("");
  const [selectedDest, setSelectedDest] = useState("UK");
  const [selectedLevel, setSelectedLevel] = useState("all");
  const [selectedField, setSelectedField] = useState("all");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    if (prefersReducedMotion || carouselPaused) return;
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [prefersReducedMotion, carouselPaused]);

  const currentSlide = HERO_SLIDES[slideIdx];
  const whatsappUrl = buildWhatsAppUrl({ office: "india", context: "homepage" });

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

      {/* 02. Student-Focused Hero (75-80% desktop viewport) */}
      <section className="relative overflow-hidden brand-hero min-h-[75vh] flex items-center py-12 sm:py-16 lg:py-20">
        <AmbientSparks />
        <div className="pointer-events-none absolute -top-28 -right-28 h-[28rem] w-[28rem] rounded-full bg-[#108184]/20 blur-3xl glow-aura" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#7EDAD6]/12 blur-3xl glow-aura" />

        <div className="container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-10 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
            >
              <div className="mb-4 inline-flex items-center gap-2.5 rounded-full bg-white/10 border border-white/20 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#7EDAD6]">
                <span className="h-2 w-2 rounded-full bg-[#7EDAD6]" />
                2027 INTERNATIONAL ADMISSIONS
              </div>

              <h1 className="mb-3 text-3xl sm:text-5xl lg:text-[3.3rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-white">
                Your Study Abroad Journey Starts Here.
              </h1>

              <p className="mb-4 text-lg sm:text-xl font-semibold text-[#7EDAD6]">
                Find the Right University for Your Marks, Budget and Career Goals.
              </p>

              <p className="mb-7 max-w-xl text-base leading-relaxed text-white/85">
                Explore 50+ university partners across 11 study destinations with personalised guidance from Nawins Education. From university shortlisting and scholarship guidance to applications and visa preparation, our counsellors support you throughout your journey.
              </p>

              {/* Primary, Secondary & Additional CTAs */}
              <div className="mb-7 flex flex-wrap items-center gap-3">
                <Button
                  onClick={() => {
                    trackEvent("homepage_cta_click", { cta_location: "hero_primary_assessment" });
                    document.getElementById("quick-eligibility")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="brand-cta rounded-full px-7 py-6 text-sm font-bold text-white cursor-pointer shadow-xl"
                >
                  Get My Free Assessment <ArrowRight className="ml-2 h-4 w-4" />
                </Button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("whatsapp_click", { cta_location: "hero_secondary_whatsapp", office: "india" })
                  }
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/20 transition-all"
                >
                  <MessageCircle className="h-4 w-4 text-[#7EDAD6]" />
                  Chat on WhatsApp
                </a>

                <button
                  type="button"
                  onClick={() => {
                    trackEvent("homepage_cta_click", { cta_location: "hero_explore_universities" });
                    setLocation("/universities");
                  }}
                  className="text-sm font-semibold text-[#7EDAD6] underline underline-offset-4 hover:text-white px-2 py-2 cursor-pointer"
                >
                  Explore Universities →
                </button>
              </div>

              {/* Verified Service Benefits */}
              <div className="pt-5 border-t border-white/15 grid grid-cols-2 sm:grid-cols-3 gap-y-2.5 gap-x-4 text-xs font-medium text-white/90">
                {[
                  "Free Initial Assessment",
                  "Personalised University Shortlisting",
                  "Scholarship Guidance",
                  "Application Support",
                  "Parent Counselling",
                  "Tamil & English Support",
                ].map((benefit) => (
                  <span key={benefit} className="inline-flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#7EDAD6] shrink-0" />
                    <span>{benefit}</span>
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Right 3-Slide Focused Carousel with Manual & Pause Controls */}
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-[0_32px_64px_-24px_rgba(4,15,35,0.68)] border-2 border-white/20 bg-[#040F23]">
                <div className="relative h-[290px] sm:h-[330px] overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentSlide.id}
                      initial={prefersReducedMotion ? false : { opacity: 0.3 }}
                      animate={{ opacity: 1 }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0.3 }}
                      transition={{ duration: 0.35 }}
                      className="absolute inset-0"
                    >
                      <img
                        src={currentSlide.image}
                        alt={currentSlide.title}
                        className="h-full w-full object-cover"
                        onError={(e) => {
                          e.currentTarget.src = currentSlide.fallbackImage;
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#040F23] via-[#040F23]/45 to-transparent" />
                      <div className="absolute bottom-5 left-5 right-5">
                        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#7EDAD6] mb-1">
                          {currentSlide.eyebrow}
                        </p>
                        <h2 className="text-xl font-bold text-white mb-1.5">
                          {currentSlide.title}
                        </h2>
                        <p className="text-xs text-white/85 leading-relaxed mb-3 line-clamp-2">
                          {currentSlide.subtitle}
                        </p>
                        <button
                          type="button"
                          onClick={() => setLocation(currentSlide.ctaHref)}
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#108184] hover:bg-[#0C6B6E] px-4 py-1.5 text-xs font-bold text-white transition-colors cursor-pointer"
                        >
                          {currentSlide.ctaLabel} <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Accessible Manual & Pause Controls */}
                <div className="flex items-center justify-between px-4 py-3 bg-[#0C3752]/80 border-t border-white/15">
                  <div className="flex items-center gap-2">
                    {HERO_SLIDES.map((s, i) => (
                      <button
                        key={s.id}
                        type="button"
                        aria-label={`Go to slide ${i + 1}: ${s.title}`}
                        aria-current={slideIdx === i ? "true" : undefined}
                        onClick={() => setSlideIdx(i)}
                        className={`h-2 rounded-full transition-all cursor-pointer ${
                          slideIdx === i ? "w-7 bg-[#7EDAD6]" : "w-2 bg-white/35 hover:bg-white/60"
                        }`}
                      />
                    ))}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      aria-label="Previous slide"
                      onClick={() =>
                        setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                      }
                      className="p-1.5 rounded-full text-white/80 hover:bg-white/10 hover:text-white cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      aria-label={carouselPaused ? "Play slideshow" : "Pause slideshow"}
                      onClick={() => setCarouselPaused((p) => !p)}
                      className="p-1.5 rounded-full text-white/80 hover:bg-white/10 hover:text-white cursor-pointer"
                    >
                      {carouselPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                    </button>
                    <button
                      type="button"
                      aria-label="Next slide"
                      onClick={() => setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length)}
                      className="p-1.5 rounded-full text-white/80 hover:bg-white/10 hover:text-white cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03. Quick Eligibility Assessment */}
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

      {/* 04. Approved Trust Indicators & Statistics */}
      <section className="py-12 bg-brand-subtle border-b border-brand-hairline">
        <div className="container space-y-8">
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
                name: "Dr. K. Chandrakumar",
                role: "Director & Principal Advisor",
                desc: "Guides students and families on academic pathway selection, university suitability, and ethical admissions planning.",
                image: "/assets/Chandrakumar.jpg",
              },
              {
                name: "Vijaya",
                role: "Senior Admissions & Student Support",
                desc: "Supports students with profile reviews, application documentation, scholarship checks, and pre-departure preparation.",
                image: "/assets/Vijaya.jpg",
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
                    className="h-full w-full object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                </div>
                <div>
                  <h3 className="text-base font-bold text-primary">{member.name}</h3>
                  <p className="text-xs font-semibold text-accent mb-1">{member.role}</p>
                  <p className="text-xs text-muted-foreground leading-relaxed">{member.desc}</p>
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
