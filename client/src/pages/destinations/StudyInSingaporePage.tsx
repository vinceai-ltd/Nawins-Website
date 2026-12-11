import Navigation from "@/components/navigation/Navigation";
import Footer from "@/components/layout/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { GraduationCap, MapPin, Clock, DollarSign, CheckCircle, Briefcase, Globe } from "lucide-react";
import CTASection from "@/components/CTASection";
import { useState } from "react";

const QUICK_LINKS = [
  { label: "Scholarships", href: "/scholarships" },
  { label: "Visa Guidance", href: "/visa-guidance" },
  { label: "Student Essentials", href: "/student-essentials" },
];

export default function StudyInSingapore() {
  const [, setLocation] = useLocation();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    { question: "Are Singapore universities really world-ranked?", answer: "Yes — NUS and NTU consistently rank in the global top 15, on par with many Ivy League and Russell Group institutions, but at a fraction of the cost." },
    { question: "What is the Tuition Grant Scheme?", answer: "A Singapore government subsidy that reduces tuition fees significantly for international students, in exchange for a 3-year work commitment with a Singapore-registered company after graduation. It's optional — you can also pay full fees with no bond." },
    { question: "Can I work part-time while studying in Singapore?", answer: "Yes, eligible international students can work up to 16 hours per week during term time, and full-time during official school vacations, with permission from your institution." },
    { question: "Is Singapore a good gateway to other countries?", answer: "Very much so — Singapore is a major financial and business hub for the whole ASEAN region, giving graduates strong access to regional career opportunities across Southeast Asia." },
  ];

  return (
    <div className="min-h-screen bg-brand-subtle">
      <Navigation />

      {/* Hero */}
      <section className="relative overflow-hidden py-20 brand-hero">
        <div className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#108184]/20 blur-3xl" />
        <div className="container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block rounded-full bg-white/10 border border-white/15 px-4 py-1.5 text-sm font-semibold text-[#FAF8F5] mb-4">
                🇸🇬 Asia's Global Financial & Education Hub
              </span>
              <h1 className="text-4xl sm:text-5xl font-normal tracking-[-0.025em] text-white mb-6">Study in Singapore</h1>
              <p className="text-xl text-[#FAF8F5]/85 mb-8">Singapore is home to two of the world's top 15 universities, offering a safe, English-speaking, multicultural environment with direct access to Asia's fastest-growing economies.</p>
              <div className="flex flex-wrap gap-4">
                <Button
                  onClick={() => setLocation("/book-consultation")}
                  className="brand-cta text-white rounded-full px-8 py-3 font-semibold cursor-pointer"
                >
                  Book a free consultation
                </Button>
                <Button
                  onClick={() => setLocation("/free-assessment")}
                  variant="outline"
                  className="border-white/30 text-white hover:bg-white/10 rounded-full px-8 py-3"
                >
                  Free Assessment
                </Button>
              </div>
            </div>
            <div className="hidden lg:block">
              <Card className="brand-glass-dark p-8">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <p className="text-4xl sm:text-5xl font-normal tracking-[-0.025em] text-white">Top 15</p>
                    <p className="text-[#FAF8F5]/80 text-sm mt-1">Global University Ranking (NUS)</p>
                  </div>
                  <div className="text-center">
                    <p className="text-4xl sm:text-5xl font-normal tracking-[-0.025em] text-white">SGD 15k–40k</p>
                    <p className="text-[#FAF8F5]/80 text-sm mt-1">Annual Tuition</p>
                  </div>
                  <div className="text-center">
                    <p className="text-4xl sm:text-5xl font-normal tracking-[-0.025em] text-white">16 hrs/wk</p>
                    <p className="text-[#FAF8F5]/80 text-sm mt-1">Term-Time Work Rights</p>
                  </div>
                  <div className="text-center">
                    <p className="text-4xl sm:text-5xl font-normal tracking-[-0.025em] text-white">ASEAN</p>
                    <p className="text-[#FAF8F5]/80 text-sm mt-1">Gateway Market Access</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Why */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-normal tracking-[-0.02em] text-brand-ink mb-4">Why Study in Singapore?</h2>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto text-center">Discover what makes Singapore a top destination for international students</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="brand-card rounded-2xl p-6">
              <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-brand-hairline bg-brand-canvas font-serif text-sm font-medium text-accent mb-4">01</div>
              <h3 className="font-serif text-lg font-medium text-brand-ink mb-2">World Top-15 Universities</h3>
              <p className="text-muted-foreground">NUS and NTU rank among the best in the world — equal to top UK and US institutions</p>
            </Card>
            <Card className="brand-card rounded-2xl p-6">
              <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-brand-hairline bg-brand-canvas font-serif text-sm font-medium text-accent mb-4">02</div>
              <h3 className="font-serif text-lg font-medium text-brand-ink mb-2">Gateway to Asia</h3>
              <p className="text-muted-foreground">Singapore's status as a global financial hub opens doors across the entire ASEAN region</p>
            </Card>
            <Card className="brand-card rounded-2xl p-6">
              <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-brand-hairline bg-brand-canvas font-serif text-sm font-medium text-accent mb-4">03</div>
              <h3 className="font-serif text-lg font-medium text-brand-ink mb-2">English-Medium Education</h3>
              <p className="text-muted-foreground">English is an official language and the language of instruction at every level</p>
            </Card>
            <Card className="brand-card rounded-2xl p-6">
              <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-brand-hairline bg-brand-canvas font-serif text-sm font-medium text-accent mb-4">04</div>
              <h3 className="font-serif text-lg font-medium text-brand-ink mb-2">Safe & Multicultural</h3>
              <p className="text-muted-foreground">Consistently ranked one of the safest cities in the world, with a large Indian student community</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Top Universities */}
      <section className="py-20 bg-brand-subtle">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-normal tracking-[-0.02em] text-brand-ink mb-4">Top Universities in Singapore</h2>
            <p className="text-xl text-muted-foreground">QS World University Rankings</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="p-6 border border-brand-hairline hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl font-bold text-brand-ink">#8</span>
                <MapPin className="w-5 h-5 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-bold text-brand-ink mb-1">National University of Singapore (NUS)</h3>
              <p className="text-sm text-muted-foreground">Singapore</p>
            </Card>
            <Card className="p-6 border border-brand-hairline hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl font-bold text-brand-ink">#15</span>
                <MapPin className="w-5 h-5 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-bold text-brand-ink mb-1">Nanyang Technological University (NTU)</h3>
              <p className="text-sm text-muted-foreground">Singapore</p>
            </Card>
            <Card className="p-6 border border-brand-hairline hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl font-bold text-brand-ink">#509</span>
                <MapPin className="w-5 h-5 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-bold text-brand-ink mb-1">Singapore Management University (SMU)</h3>
              <p className="text-sm text-muted-foreground">Singapore (Business)</p>
            </Card>
            <Card className="p-6 border border-brand-hairline hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl font-bold text-brand-ink">601-610</span>
                <MapPin className="w-5 h-5 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-bold text-brand-ink mb-1">Singapore University of Technology and Design</h3>
              <p className="text-sm text-muted-foreground">Singapore</p>
            </Card>
            <Card className="p-6 border border-brand-hairline hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl font-bold text-brand-ink">N/A</span>
                <MapPin className="w-5 h-5 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-bold text-brand-ink mb-1">Singapore Institute of Technology</h3>
              <p className="text-sm text-muted-foreground">Singapore (Applied Learning)</p>
            </Card>
            <Card className="p-6 border border-brand-hairline hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl font-bold text-brand-ink">N/A</span>
                <MapPin className="w-5 h-5 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-bold text-brand-ink mb-1">James Cook University Singapore</h3>
              <p className="text-sm text-muted-foreground">Singapore</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Popular Courses */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-normal tracking-[-0.02em] text-brand-ink mb-4">Popular Courses</h2>
            <p className="text-xl text-muted-foreground">High-demand programmes in Singapore</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {["Business & Finance", "Computer Science & AI", "Data Science & Analytics", "Engineering", "Hospitality & Tourism Management", "Supply Chain Management", "Biomedical Sciences", "Digital Marketing"].map(course => (
              <Card key={course} className="p-4 border border-brand-hairline hover:border-accent transition-colors cursor-pointer">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-brand-ink font-medium text-sm">{course}</span>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Costs & Visa */}
      <section className="py-20 bg-brand-subtle">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <Card className="p-8 border-0 shadow-md">
              <div className="flex items-center gap-4 mb-6">
                <DollarSign className="w-12 h-12 text-accent" />
                <h2 className="text-2xl font-bold text-brand-ink">Costs & Funding</h2>
              </div>
              <ul className="space-y-4">
                <li className="flex justify-between items-center border-b border-brand-hairline pb-3">
                  <span className="text-muted-foreground">Tuition Fees</span>
                  <span className="font-semibold text-brand-ink text-right max-w-[55%]">SGD 15,000 – 40,000/year</span>
                </li>
                <li className="flex justify-between items-center border-b border-brand-hairline pb-3">
                  <span className="text-muted-foreground">Living Costs</span>
                  <span className="font-semibold text-brand-ink text-right max-w-[55%]">SGD 10,000 – 15,000/year</span>
                </li>
                <li className="flex justify-between items-center">
                  <span className="text-muted-foreground">Scholarships</span>
                  <span className="font-semibold text-accent text-right max-w-[55%]">Yes — Tuition Grant Scheme + university merit scholarships</span>
                </li>
              </ul>
              <Button
                onClick={() => setLocation("/scholarships")}
                className="mt-6 bg-accent hover:bg-[#0C6B6E] text-white rounded-full px-6 w-full"
              >
                View Scholarship Options
              </Button>
            </Card>

            <Card className="p-8 border-0 shadow-md">
              <div className="flex items-center gap-4 mb-6">
                <MapPin className="w-12 h-12 text-accent" />
                <h2 className="text-2xl font-bold text-brand-ink">Visa Information</h2>
              </div>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-brand-ink">Student's Pass</p>
                    <p className="text-sm text-muted-foreground">Issued via the SOLAR system once you accept your offer</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-brand-ink">Work Rights</p>
                    <p className="text-sm text-muted-foreground">Up to 16 hours/week during term, full-time during official vacations</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-brand-ink">Post-Study</p>
                    <p className="text-sm text-muted-foreground">Work Pass pathways via Employment Pass or S Pass for eligible graduates</p>
                  </div>
                </li>
              </ul>
              <Button
                onClick={() => setLocation("/visa-guidance")}
                variant="outline"
                className="mt-6 border-brand-hairline text-brand-ink hover:bg-brand-subtle rounded-full w-full"
              >
                Full Visa Guidance
              </Button>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-white">
        <div className="container max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-normal tracking-[-0.02em] text-brand-ink mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-muted-foreground">Common questions about studying in Singapore</p>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <Card key={idx} className="border-0 shadow-md overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4"
                >
                  <span className="font-semibold text-brand-ink">{faq.question}</span>
                  <span className={`transform transition-transform flex-shrink-0 ${openFaq === idx ? "rotate-180" : ""}`}>▼</span>
                </button>
                {openFaq === idx && (
                  <div className="px-6 pb-6 border-t border-brand-hairline">
                    <p className="text-muted-foreground leading-relaxed pt-4">{faq.answer}</p>
                  </div>
                )}
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Resources */}
      <section className="py-14 bg-brand-subtle">
        <div className="container max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {QUICK_LINKS.map((l) => (
              <button
                key={l.href}
                onClick={() => setLocation(l.href)}
                className="text-left rounded-2xl border border-brand-hairline bg-white p-5 hover:border-accent hover:bg-brand-subtle/40 transition"
              >
                <p className="text-sm font-semibold text-brand-ink">{l.label}</p>
                <p className="text-xs text-muted-foreground mt-1">Explore guidance & next steps</p>
              </button>
            ))}
          </div>
          <div className="mt-8 rounded-2xl border border-brand-hairline bg-white p-6">
            <h3 className="font-serif text-lg font-medium text-brand-ink mb-2">Ready to study in Singapore?</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Our counsellors specialise in Singapore admissions. Get a personalised plan covering university selection, visa preparation, and scholarship opportunities.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Button onClick={() => setLocation("/book-consultation")} className="brand-cta text-white rounded-full px-6 cursor-pointer">
                Book a free consultation
              </Button>
              <Button variant="outline" onClick={() => setLocation("/free-assessment")} className="border-brand-hairline text-brand-ink hover:bg-brand-subtle rounded-full px-6">
                Free Assessment
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-brand-subtle">
        <div className="container">
          <CTASection
            title={`Start Your Singapore Education Journey`}
            subtitle="Get expert guidance on university selection, applications, and visa process"
          />
        </div>
      </section>

      <Footer />
    </div>
  );
}
