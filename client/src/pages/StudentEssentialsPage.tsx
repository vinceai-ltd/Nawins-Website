import { useState, useEffect } from "react";
import Navigation from "@/components/navigation/Navigation";
import Footer from "@/components/layout/Footer";
import CTASection from "@/components/shared/CTASection";
import { useLocation } from "wouter";
import {
  ExternalLink, CheckCircle2, RotateCcw,
  ShieldCheck, HeartPulse, Home, Plane, Wallet,
  FileCheck2, Stethoscope, Landmark, GraduationCap, Train,
  Briefcase, ClipboardCheck, Building2, Tag, Heart,
  Award, BarChart3, Globe, Search
} from "lucide-react";

const ESSENTIALS = [
  {
    id: "before-you-fly",
    category: "Before You Fly",
    color: "bg-white border-brand-hairline",
    iconBg: "bg-accent",
    items: [
      { title: "Passport & Visa", desc: "Ensure your UK Student Visa is stamped and valid for your entire course duration.", icon: ShieldCheck },
      { title: "Travel Insurance", desc: "Get comprehensive student travel insurance covering medical, loss, and repatriation.", icon: HeartPulse },
      { title: "Accommodation Confirmed", desc: "Book university halls or private accommodation before departure.", icon: Home },
      { title: "Flights Booked", desc: "Book return or one-way flight and keep the booking confirmation safe.", icon: Plane },
      { title: "Finance Ready", desc: "Carry £2,000–£3,000 for first-month expenses. Set up a UK bank account in advance.", icon: Wallet },
    ],
  },
  {
    id: "on-arrival",
    category: "On Arrival in the UK",
    color: "bg-white border-brand-hairline",
    iconBg: "bg-primary",
    items: [
      { title: "UKVI eVisa (Digital Status)", desc: "Set up and link your online UKVI eVisa account before travel (replacing physical BRP cards).", icon: FileCheck2 },
      { title: "Register with GP (Doctor)", desc: "Register with a local NHS GP as soon as possible for free healthcare.", icon: Stethoscope },
      { title: "UK Bank Account", desc: "Open a bank account with Barclays, Lloyds, or use Monzo/Starling for instant setup.", icon: Landmark },
      { title: "University Registration", desc: "Complete online enrollment and collect your student ID card.", icon: GraduationCap },
      { title: "Transport Card (Oyster)", desc: "Get an 18+ Student Oyster card for discounted travel in London.", icon: Train },
    ],
  },
  {
    id: "during-studies",
    category: "During Your Studies",
    color: "bg-white border-brand-hairline",
    iconBg: "bg-accent",
    items: [
      { title: "Part-Time Work Rights", desc: "As a UK Student visa holder, you can work up to 20 hours/week during term time.", icon: Briefcase },
      { title: "Attendance Requirements", desc: "Maintain 85%+ attendance. Universities report to UKVI — avoid visa complications.", icon: ClipboardCheck },
      { title: "Council Tax Exemption", desc: "Full-time students are exempt from council tax. Get a certificate from your university.", icon: Building2 },
      { title: "Student Discounts (TOTUM/NUS)", desc: "Get a TOTUM card for discounts on food, travel, tech, and entertainment.", icon: Tag },
      { title: "Mental Health Support", desc: "All UK universities offer free counseling services. Don't hesitate to use them.", icon: Heart },
    ],
  },
  {
    id: "financial-support",
    category: "Financial Support",
    color: "bg-white border-brand-hairline",
    iconBg: "bg-primary",
    items: [
      { title: "HDFC Credila Education Loan", desc: "Nawins is an official partner of HDFC Credila. Apply for student loans with easy documentation.", icon: Landmark, link: "https://www.hdfccredila.com" },
      { title: "Scholarships & Bursaries", desc: "Many partner universities offer scholarships for Indian students. Ask your Nawins counselor.", icon: Award },
      { title: "Cost of Living Budget", desc: "Estimated monthly budget in UK: Accommodation £600-900, Food £200-300, Transport £100-150.", icon: BarChart3 },
    ],
  },
  {
    id: "useful-links",
    category: "Useful Links & Resources",
    color: "bg-white border-brand-hairline",
    iconBg: "bg-accent",
    items: [
      { title: "UKVI Official Portal", desc: "Track your visa, check immigration rules, and update your details.", icon: Globe, link: "https://www.gov.uk/visas-immigration" },
      { title: "UKCISA (Student Advice)", desc: "Free expert advice for international students in the UK.", icon: GraduationCap, link: "https://www.ukcisa.org.uk" },
      { title: "Find a Part-Time Job", desc: "Search for part-time jobs on Indeed, Reed, or your university's career portal.", icon: Search, link: "https://www.indeed.co.uk" },
    ],
  },
];

const CHECKLIST = [
  "Valid passport (6+ months beyond course end)",
  "UK Student Visa with correct dates",
  "CAS number and university offer letter",
  "Travel insurance policy",
  "Accommodation confirmation / address",
  "£2,000+ in accessible funds",
  "Bank card usable internationally",
  "University enrollment email",
  "NHS number (apply before flying if possible)",
  "Emergency contact numbers saved",
];

const STORAGE_KEY = "nawins_essentials_checklist";

export default function StudentEssentials() {
  const [, setLocation] = useLocation();
  const [checkedItems, setCheckedItems] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as number[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(checkedItems));
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [checkedItems]);

  const toggleItem = (idx: number) => {
    setCheckedItems(prev =>
      prev.includes(idx) ? prev.filter(i => i !== idx) : [...prev, idx]
    );
  };

  const progressPct = Math.round((checkedItems.length / CHECKLIST.length) * 100);

  return (
    <div className="min-h-screen bg-brand-subtle">
      <Navigation />

      {/* Hero */}
      <section className="relative overflow-hidden py-20 brand-hero">
        <div className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-accent/20 blur-3xl" />
        <div className="container relative grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-10 items-center">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full brand-glass-dark px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#7EDAD6] mb-5">For Students</span>
            <h1 className="text-4xl sm:text-5xl font-normal tracking-[-0.025em] text-white mb-4">Student Essentials</h1>
            <p className="text-[#FAF8F5]/85 text-lg">Everything you need to know — before you fly, on arrival, and throughout your studies in the UK and abroad.</p>
          </div>
          <div className="hidden lg:block relative rounded-3xl overflow-hidden h-56 shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=700&q=80"
              alt="Students preparing for their study abroad journey"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent" />
          </div>
        </div>
      </section>

      {/* Quick-jump category nav */}
      <section className="bg-white border-b border-brand-hairline py-4 sticky top-[72px] z-30 shadow-sm">
        <div className="container">
          <div className="flex gap-2 overflow-x-auto scrollbar-hide">
            {ESSENTIALS.map(section => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="flex-shrink-0 rounded-full border border-brand-hairline px-4 py-1.5 text-xs font-semibold text-brand-ink hover:bg-brand-subtle hover:border-accent transition-colors whitespace-nowrap"
              >
                {section.category}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Pre-departure checklist */}
      <section className="py-12 bg-white border-b border-brand-hairline">
        <div className="container max-w-4xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
            <div>
              <h2 className="text-2xl font-bold text-brand-ink">Interactive Pre-Departure Checklist</h2>
              <p className="text-xs text-muted-foreground mt-1">Click items as you complete them — your progress saves automatically.</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-brand-subtle border border-brand-hairline px-3.5 py-1 text-xs font-semibold text-primary">
                {checkedItems.length} / {CHECKLIST.length} ready ({progressPct}%)
              </span>
              {checkedItems.length > 0 && (
                <button
                  type="button"
                  onClick={() => setCheckedItems([])}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-accent hover:underline cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Reset
                </button>
              )}
            </div>
          </div>

          <div className="h-2 w-full rounded-full bg-brand-subtle overflow-hidden mb-6 border border-brand-hairline/60">
            <div
              className="h-full bg-accent transition-all duration-300 rounded-full"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {CHECKLIST.map((item, i) => {
              const checked = checkedItems.includes(i);
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => toggleItem(i)}
                  className={`flex items-start gap-3 rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
                    checked
                      ? "bg-[#FAF8F5] border-accent shadow-xs"
                      : "bg-brand-subtle/60 border-brand-hairline hover:border-accent/60"
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors ${
                      checked ? "bg-accent border-accent text-white" : "border-2 border-accent bg-white"
                    }`}
                  >
                    {checked && <CheckCircle2 className="w-3.5 h-3.5" />}
                  </div>
                  <span className={`text-sm ${checked ? "line-through text-muted-foreground" : "text-brand-ink font-medium"}`}>
                    {item}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Essentials sections */}
      <section className="py-12">
        <div className="container max-w-4xl space-y-10">
          {ESSENTIALS.map(section => (
            <div key={section.category} id={section.id} className="scroll-mt-32">
              <h2 className="text-2xl font-normal tracking-[-0.02em] text-brand-ink mb-5 flex items-center gap-2.5">
                <div className={`w-2.5 h-2.5 rounded-full ${section.iconBg}`} />
                {section.category}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {section.items.map(item => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className={`brand-card rounded-2xl p-5 ${section.color}`}>
                      <div className="flex items-start gap-3.5">
                        <div className="h-10 w-10 rounded-xl bg-brand-canvas border border-brand-hairline flex items-center justify-center text-accent shrink-0 mt-0.5">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="font-semibold text-brand-ink text-sm mb-1">{item.title}</p>
                          <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
                          {"link" in item && item.link && (
                            <a href={item.link} target="_blank" rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 mt-2 text-xs text-accent font-semibold hover:underline">
                              Visit website <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      <CTASection />
      <Footer />
    </div>
  );
}
