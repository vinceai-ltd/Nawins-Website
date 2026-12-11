import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import Navigation from "@/components/navigation/Navigation";
import Footer from "@/components/layout/Footer";
import MotionWrapper from "@/components/animations/MotionWrapper";
import Reveal from "@/components/animations/Reveal";
import ServicesGrid from "@/components/premium/ServicesGrid";
import Destinations from "@/components/premium/Destinations";
import SubjectDiscovery from "@/components/premium/SubjectDiscovery";
import StudentEssentialsStrip from "@/components/premium/StudentEssentialsStrip";
import PartnersWall from "@/components/premium/PartnersWall";
import JourneyTimeline from "@/components/premium/JourneyTimeline";
import TestimonialsPremium from "@/components/premium/TestimonialsPremium";
import ContactFormPremium from "@/components/premium/ContactFormPremium";
import CTASection from "@/components/CTASection";
import AmbientSparks from "@/components/shared/AmbientSparks";
import { ArrowRight, Award, BookOpen, CheckCircle2, Compass, GraduationCap, Plane, Search, ShieldCheck } from "lucide-react";
import { trpc } from "@/lib/trpc";

const FINDER_DESTINATIONS = [
  { label: "All 21 Destinations", href: "/destinations", query: "" },
  { label: "United Kingdom (UK)", href: "/study-in-uk", query: "UK" },
  { label: "Canada", href: "/study-in-canada", query: "Canada" },
  { label: "Australia", href: "/study-in-australia", query: "Australia" },
  { label: "Germany", href: "/study-in-germany", query: "Germany" },
  { label: "Ireland", href: "/study-in-ireland", query: "Ireland" },
  { label: "United States", href: "/study-in-usa", query: "USA" },
  { label: "Netherlands", href: "/study-in-netherlands", query: "Netherlands" },
  { label: "Singapore", href: "/study-in-singapore", query: "Singapore" },
];

const FINDER_FIELDS = [
  { id: "all", label: "All Subject Areas" },
  { id: "business", label: "Business & MBA" },
  { id: "engineering", label: "Engineering & Tech" },
  { id: "medicine", label: "Medicine & Health" },
  { id: "law", label: "Law & Humanities" },
  { id: "sciences", label: "Natural Sciences" },
  { id: "arts", label: "Arts & Design" },
];

const FINDER_LEVELS = [
  { id: "all", label: "All Study Levels" },
  { id: "ug", label: "Undergraduate (Bachelor's)" },
  { id: "pg", label: "Postgraduate (Master's)" },
  { id: "mba", label: "Executive & MBA" },
  { id: "phd", label: "Research / PhD" },
];

type FinderTab = "courses" | "destinations" | "scholarships" | "visa";

export default function Home() {
  const [, setLocation] = useLocation();
  const [finderTab, setFinderTab] = useState<FinderTab>("courses");
  const [searchKeyword, setSearchKeyword] = useState("");
  const [selectedDest, setSelectedDest] = useState("UK");
  const [selectedLevel, setSelectedLevel] = useState("all");
  const [selectedField, setSelectedField] = useState("all");

  const settingsQuery = trpc.siteSettings.list.useQuery();
  const setting = (key: string, fallback: string) =>
    settingsQuery.data?.find(s => s.settingKey === key)?.settingValue || fallback;

  const handleFinderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (finderTab === "destinations") {
      const match = FINDER_DESTINATIONS.find(d => d.query === selectedDest);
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
    <MotionWrapper className="min-h-screen bg-brand-canvas">
      <Navigation />

      {/* IDP-Style International Hero Banner */}
      <section className="relative overflow-hidden brand-hero pb-24 pt-12 sm:pt-16 lg:py-20 lg:pb-28">
        <AmbientSparks />
        <div className="pointer-events-none absolute -top-28 -right-28 h-[28rem] w-[28rem] rounded-full bg-[#108184]/20 blur-3xl glow-aura" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#7EDAD6]/12 blur-3xl glow-aura" />

        <div className="container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-10 lg:gap-14 items-center">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="mb-5 inline-flex items-center gap-2.5 rounded-full bg-white/10 border border-white/20 px-4 py-1.5 text-xs font-semibold text-white">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#7EDAD6] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#7EDAD6]" />
                </span>
                2027 Intakes · London &amp; Tamil Nadu Counselors
              </div>

              <h1 className="mb-5 text-4xl sm:text-5xl lg:text-[3.45rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-white">
                Study abroad with confidence — from shortlist to visa approval.
              </h1>
              <p className="mb-8 max-w-xl text-base sm:text-lg leading-relaxed text-white/85">
                Get free personalised guidance from Nawins Education to compare 100+ partner universities across 21 countries, apply for scholarships, and file your visa with our {setting("stat_visa_success", "98%")} approval record.
              </p>

              <div className="mb-8 flex flex-wrap items-center gap-3.5">
                <Button
                  onClick={() => setLocation("/book-consultation")}
                  className="brand-cta rounded-full px-7 py-6 text-sm font-bold text-white cursor-pointer"
                >
                  Avail Free Counseling <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Button
                  onClick={() => setLocation("/eligibility-checker")}
                  variant="outline"
                  className="rounded-full border-white/30 bg-white/5 px-7 py-6 text-sm font-semibold text-white hover:bg-white/15 hover:border-white/60 transition-all cursor-pointer"
                >
                  Check Eligibility
                </Button>
              </div>

              <div className="pt-5 border-t border-white/15 flex flex-wrap items-center gap-x-7 gap-y-2 text-xs font-medium text-white/85">
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#7EDAD6]" /> 100% Free Counseling
                </span>
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#7EDAD6]" /> Official University Partners
                </span>
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#7EDAD6]" /> End-to-End CAS &amp; Visa Help
                </span>
              </div>
            </motion.div>

            {/* Right Student Campus Showcase + Floating Trust Callouts */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <div className="pointer-events-none absolute -inset-3 rounded-3xl bg-gradient-to-tr from-[#108184]/30 via-transparent to-[#7EDAD6]/20 blur-xl glow-aura" />
              <div className="relative mx-auto max-w-[470px]">
                <div className="rounded-3xl overflow-hidden shadow-[0_32px_64px_-24px_rgba(4,15,35,0.68)] border-2 border-white/20 bg-[#040F23]">
                  <div className="group relative h-[280px] sm:h-[320px] overflow-hidden">
                    <img
                      src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=900&q=85"
                      alt="International students on university campus"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      onError={(e) => {
                        e.currentTarget.src = "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=900&q=80";
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#040F23]/90 via-[#040F23]/20 to-transparent" />
                    <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-3">
                      <div>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#108184] px-3 py-1 text-[11px] font-bold text-white mb-2">
                          <Plane className="h-3 w-3" /> Primary Corridor
                        </span>
                        <p className="text-lg sm:text-xl font-bold text-white leading-tight">
                          India → UK &amp; 20 Global Study Hubs
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Clean Stats Strip */}
                  <div className="grid grid-cols-3 divide-x divide-white/15 border-t border-white/15 bg-[#0C3752]/65 backdrop-blur-md">
                    {[
                      { label: "Visa Approval", value: setting("stat_visa_success", "98%") },
                      { label: "Partner Univs", value: setting("stat_university_partners", "100+") },
                      { label: "Students Guided", value: setting("stat_students_guided", "500+") },
                    ].map(s => (
                      <div key={s.label} className="py-4 px-3 text-center">
                        <p className="text-xl sm:text-2xl font-extrabold text-white text-center">{s.value}</p>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#7EDAD6] mt-0.5 text-center">{s.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Overlapping Floating IDP-Style Tabbed Course & University Finder */}
      <section className="relative z-20 -mt-12 pb-6">
        <div className="container">
          <div className="rounded-2xl bg-white shadow-[0_24px_60px_-20px_rgba(12,55,82,0.22)] border border-brand-hairline border-t-[3px] border-t-accent overflow-hidden">
            {/* Finder Tabs */}
            <div className="flex flex-wrap border-b border-brand-hairline bg-[#F7F9FB] px-4 pt-3 gap-1">
              {[
                { id: "courses", label: "Courses & Universities", icon: BookOpen },
                { id: "destinations", label: "Study Destinations", icon: Compass },
                { id: "scholarships", label: "Scholarships", icon: Award },
                { id: "visa", label: "Visa & CAS Help", icon: ShieldCheck },
              ].map(tab => {
                const Icon = tab.icon;
                const active = finderTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFinderTab(tab.id as FinderTab)}
                    className={`relative inline-flex items-center gap-2 rounded-t-xl px-4 py-3 text-xs sm:text-sm font-bold transition-colors duration-200 cursor-pointer ${
                      active
                        ? "bg-white text-primary"
                        : "text-muted-foreground hover:text-primary"
                    }`}
                  >
                    <Icon className={`w-4 h-4 transition-colors duration-200 ${active ? "text-accent" : "text-muted-foreground"}`} />
                    {tab.label}
                    {active && (
                      <motion.span
                        layoutId="finder-active-tab"
                        transition={{ type: "spring", stiffness: 400, damping: 34 }}
                        className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-accent"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Finder Body */}
            <form onSubmit={handleFinderSubmit} className="p-5 sm:p-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={finderTab}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                >
                  {finderTab === "courses" || finderTab === "destinations" ? (
                <div className="grid grid-cols-1 md:grid-cols-[1.15fr_0.9fr_0.9fr_0.9fr_auto] gap-3 items-end">
                  <div>
                    <label htmlFor="finder-keyword" className="block text-xs font-bold text-primary mb-1.5">
                      {finderTab === "courses" ? "Enter Course or University" : "Preferred Country"}
                    </label>
                    {finderTab === "courses" ? (
                      <div className="relative">
                        <Search className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          id="finder-keyword"
                          type="text"
                          value={searchKeyword}
                          onChange={(e) => setSearchKeyword(e.target.value)}
                          placeholder="e.g. Data Science, MBA, London..."
                          className="w-full h-11 rounded-xl border border-brand-hairline bg-[#F7F9FB] pl-10 pr-3 text-sm text-primary focus:outline-none focus:ring-2 focus:ring-accent focus:bg-white transition-colors"
                        />
                      </div>
                    ) : (
                      <select
                        id="finder-keyword"
                        value={selectedDest}
                        onChange={(e) => setSelectedDest(e.target.value)}
                        className="w-full h-11 rounded-xl border border-brand-hairline bg-[#F7F9FB] px-3 text-sm text-primary focus:outline-none focus:ring-2 focus:ring-accent focus:bg-white transition-colors"
                      >
                        {FINDER_DESTINATIONS.map(d => (
                          <option key={d.label} value={d.query}>{d.label}</option>
                        ))}
                      </select>
                    )}
                  </div>

                  <div>
                    <label htmlFor="finder-level" className="block text-xs font-bold text-primary mb-1.5">
                      Study Level
                    </label>
                    <select
                      id="finder-level"
                      value={selectedLevel}
                      onChange={(e) => setSelectedLevel(e.target.value)}
                      className="w-full h-11 rounded-xl border border-brand-hairline bg-[#F7F9FB] px-3 text-sm text-primary focus:outline-none focus:ring-2 focus:ring-accent focus:bg-white transition-colors"
                    >
                      {FINDER_LEVELS.map(l => (
                        <option key={l.id} value={l.id}>{l.label}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="finder-dest" className="block text-xs font-bold text-primary mb-1.5">
                      Destination
                    </label>
                    <select
                      id="finder-dest"
                      value={selectedDest}
                      onChange={(e) => setSelectedDest(e.target.value)}
                      className="w-full h-11 rounded-xl border border-brand-hairline bg-[#F7F9FB] px-3 text-sm text-primary focus:outline-none focus:ring-2 focus:ring-accent focus:bg-white transition-colors"
                    >
                      {FINDER_DESTINATIONS.map(d => (
                        <option key={d.label} value={d.query}>{d.label}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="finder-field" className="block text-xs font-bold text-primary mb-1.5">
                      Subject Area
                    </label>
                    <select
                      id="finder-field"
                      value={selectedField}
                      onChange={(e) => setSelectedField(e.target.value)}
                      className="w-full h-11 rounded-xl border border-brand-hairline bg-[#F7F9FB] px-3 text-sm text-primary focus:outline-none focus:ring-2 focus:ring-accent focus:bg-white transition-colors"
                    >
                      {FINDER_FIELDS.map(f => (
                        <option key={f.id} value={f.id}>{f.label}</option>
                      ))}
                    </select>
                  </div>

                  <Button type="submit" className="brand-cta h-11 rounded-xl px-7 font-bold text-white cursor-pointer">
                    {finderTab === "destinations" ? "Explore" : "Search"} <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </div>
              ) : finderTab === "scholarships" ? (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="font-bold text-primary text-sm">Discover merit scholarships, bursaries &amp; Chevening / GREAT awards</p>
                    <p className="text-xs text-muted-foreground mt-0.5">We match eligible Indian &amp; international applicants with tuition fee reductions up to £5,000+.</p>
                  </div>
                  <Button type="submit" className="brand-cta h-11 rounded-xl px-6 font-bold text-white shrink-0 cursor-pointer">
                    Explore Scholarships <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </div>
              ) : (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="font-bold text-primary text-sm">End-to-end CAS Shield, UKVI &amp; global student visa filing</p>
                    <p className="text-xs text-muted-foreground mt-0.5">Document verification, financial checks, and mock credibility interviews with a 98% approval record.</p>
                  </div>
                  <Button type="submit" className="brand-cta h-11 rounded-xl px-6 font-bold text-white shrink-0 cursor-pointer">
                    View Visa Guidance <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </div>
              )}
                </motion.div>
              </AnimatePresence>
            </form>
          </div>
        </div>
      </section>

      {/* 4-Column IDP Quick-Action Strip */}
      <section className="bg-white border-b border-brand-hairline">
        <div className="container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-brand-hairline">
            {[
              { title: "Check Your Eligibility", desc: "Instant 4-step university match", href: "/eligibility-checker", icon: GraduationCap },
              { title: "Top Partner Universities", desc: "Compare ranked institutions", href: "/universities", icon: BookOpen },
              { title: "Free Counseling", desc: "Speak with a senior counselor", href: "/book-consultation", icon: Compass },
              { title: "Visa & Essentials", desc: "CAS Shield & arrival checklist", href: "/student-essentials", icon: ShieldCheck },
            ].map(item => {
              const Icon = item.icon;
              return (
                <button
                  key={item.href}
                  type="button"
                  onClick={() => setLocation(item.href)}
                  className="group py-6 px-4 sm:px-6 text-left flex items-center gap-4 hover:bg-[#F7F9FB] transition-colors cursor-pointer"
                >
                  <div className="h-11 w-11 rounded-xl border border-brand-hairline bg-[#EFF4F8] flex items-center justify-center shrink-0 text-accent group-hover:border-accent group-hover:bg-accent group-hover:text-white transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-bold text-sm text-primary group-hover:text-accent transition-colors">{item.title}</p>
                    <p className="text-xs text-muted-foreground mt-0.5 leading-snug">{item.desc}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* IDP-Style Homepage Flow — 100% Original Nawins Content */}
      <Reveal><Destinations /></Reveal>
      <Reveal><SubjectDiscovery /></Reveal>
      <Reveal><ServicesGrid /></Reveal>
      <Reveal><StudentEssentialsStrip /></Reveal>
      <Reveal><PartnersWall /></Reveal>
      <Reveal><JourneyTimeline /></Reveal>
      <Reveal><TestimonialsPremium /></Reveal>
      <Reveal><ContactFormPremium /></Reveal>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="container">
          <CTASection
            title="Ready to Start Your Study Abroad Journey?"
            subtitle="Get expert guidance from our counselors and turn your dreams into reality"
          />
        </div>
      </section>
      <Footer />
    </MotionWrapper>
  );
}
