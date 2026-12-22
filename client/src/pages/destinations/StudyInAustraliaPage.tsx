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

export default function StudyInAustralia() {
  const [, setLocation] = useLocation();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    { question: "What is the IELTS score needed for Australia?", answer: "Most Australian universities require IELTS 6.0–7.0 overall. Some institutions accept PTE Academic (50–65) or TOEFL iBT (60–79). Nursing and teaching courses typically require higher scores." },
    { question: "How long can I work after studying in Australia?", answer: "Eligible graduates may apply for the Temporary Graduate Visa (Subclass 485); duration depends on qualification level and current Australian Department of Home Affairs policy." },
    { question: "Is Australia expensive to live in?", answer: "Living costs range from AUD 20,000–27,000 per year. Sydney and Melbourne are pricier; regional cities like Adelaide, Canberra, and Brisbane are more affordable." },
    { question: "Can I bring my family to Australia while studying?", answer: "Yes, student visa holders can bring their spouse/partner and children as dependants on the same visa, subject to conditions." }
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
                🇦🇺 World-Class Education Down Under
              </span>
              <h1 className="text-4xl sm:text-5xl font-normal tracking-[-0.025em] text-white mb-6">Study in Australia</h1>
              <p className="text-xl text-[#FAF8F5]/85 mb-8">Australia is the third most popular destination for international students, known for exceptional education quality, diverse culture, and excellent post-study work opportunities.</p>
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
                    <p className="text-4xl sm:text-5xl font-normal tracking-[-0.025em] text-white">43</p>
                    <p className="text-[#FAF8F5]/80 text-sm mt-1">Universities</p>
                  </div>
                  <div className="text-center">
                    <p className="text-4xl sm:text-5xl font-normal tracking-[-0.025em] text-white">4 Years</p>
                    <p className="text-[#FAF8F5]/80 text-sm mt-1">Post-Study Work</p>
                  </div>
                  <div className="text-center">
                    <p className="text-4xl sm:text-5xl font-normal tracking-[-0.025em] text-white">7 in Top 100</p>
                    <p className="text-[#FAF8F5]/80 text-sm mt-1">QS Ranked</p>
                  </div>
                  <div className="text-center">
                    <p className="text-4xl sm:text-5xl font-normal tracking-[-0.025em] text-white">48hrs/fortnight</p>
                    <p className="text-[#FAF8F5]/80 text-sm mt-1">Work Rights</p>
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
            <h2 className="text-3xl sm:text-4xl font-normal tracking-[-0.02em] text-brand-ink mb-4">Why Study in Australia?</h2>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto text-center">Discover what makes Australia a top destination for international students</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="brand-card rounded-2xl p-6">
              <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-brand-hairline bg-brand-canvas font-serif text-sm font-medium text-accent mb-4">01</div>
              <h3 className="font-serif text-lg font-medium text-brand-ink mb-2">Top-Ranked Universities</h3>
              <p className="text-muted-foreground">8 universities in the QS World Top 100 including ANU, Melbourne, and Sydney</p>
            </Card>
            <Card className="brand-card rounded-2xl p-6">
              <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-brand-hairline bg-brand-canvas font-serif text-sm font-medium text-accent mb-4">02</div>
              <h3 className="font-serif text-lg font-medium text-brand-ink mb-2">High Quality of Life</h3>
              <p className="text-muted-foreground">Beautiful climate, outdoor lifestyle, and one of the safest countries in the world</p>
            </Card>
            <Card className="brand-card rounded-2xl p-6">
              <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-brand-hairline bg-brand-canvas font-serif text-sm font-medium text-accent mb-4">03</div>
              <h3 className="font-serif text-lg font-medium text-brand-ink mb-2">Long Post-Study Work Visa</h3>
              <p className="text-muted-foreground">2–4 years post-study work rights depending on qualification level</p>
            </Card>
            <Card className="brand-card rounded-2xl p-6">
              <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-brand-hairline bg-brand-canvas font-serif text-sm font-medium text-accent mb-4">04</div>
              <h3 className="font-serif text-lg font-medium text-brand-ink mb-2">Scholarship Opportunities</h3>
              <p className="text-muted-foreground">Australia Awards, Destination Australia, and university-specific scholarships</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Top Universities */}
      <section className="py-20 bg-brand-subtle">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-normal tracking-[-0.02em] text-brand-ink mb-4">Top Universities in Australia</h2>
            <p className="text-xl text-muted-foreground">QS World University Rankings</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="p-6 border border-brand-hairline hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl font-bold text-brand-ink">#30</span>
                <MapPin className="w-5 h-5 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-bold text-brand-ink mb-1">Australian National University</h3>
              <p className="text-sm text-muted-foreground">Canberra, ACT</p>
            </Card>
            <Card className="p-6 border border-brand-hairline hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl font-bold text-brand-ink">#33</span>
                <MapPin className="w-5 h-5 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-bold text-brand-ink mb-1">University of Melbourne</h3>
              <p className="text-sm text-muted-foreground">Melbourne, VIC</p>
            </Card>
            <Card className="p-6 border border-brand-hairline hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl font-bold text-brand-ink">#41</span>
                <MapPin className="w-5 h-5 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-bold text-brand-ink mb-1">University of Sydney</h3>
              <p className="text-sm text-muted-foreground">Sydney, NSW</p>
            </Card>
            <Card className="p-6 border border-brand-hairline hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl font-bold text-brand-ink">#43</span>
                <MapPin className="w-5 h-5 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-bold text-brand-ink mb-1">University of Queensland</h3>
              <p className="text-sm text-muted-foreground">Brisbane, QLD</p>
            </Card>
            <Card className="p-6 border border-brand-hairline hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl font-bold text-brand-ink">#57</span>
                <MapPin className="w-5 h-5 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-bold text-brand-ink mb-1">Monash University</h3>
              <p className="text-sm text-muted-foreground">Melbourne, VIC</p>
            </Card>
            <Card className="p-6 border border-brand-hairline hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl font-bold text-brand-ink">#67</span>
                <MapPin className="w-5 h-5 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-bold text-brand-ink mb-1">UNSW Sydney</h3>
              <p className="text-sm text-muted-foreground">Sydney, NSW</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Popular Courses */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-normal tracking-[-0.02em] text-brand-ink mb-4">Popular Courses</h2>
            <p className="text-xl text-muted-foreground">High-demand programmes in Australia</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="p-4 border border-brand-hairline hover:border-accent transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                <span className="text-brand-ink font-medium text-sm">Engineering & Mining</span>
              </div>
            </Card>
            <Card className="p-4 border border-brand-hairline hover:border-accent transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                <span className="text-brand-ink font-medium text-sm">Business & Commerce</span>
              </div>
            </Card>
            <Card className="p-4 border border-brand-hairline hover:border-accent transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                <span className="text-brand-ink font-medium text-sm">Nursing & Medicine</span>
              </div>
            </Card>
            <Card className="p-4 border border-brand-hairline hover:border-accent transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                <span className="text-brand-ink font-medium text-sm">IT & Cyber Security</span>
              </div>
            </Card>
            <Card className="p-4 border border-brand-hairline hover:border-accent transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                <span className="text-brand-ink font-medium text-sm">Accounting & Finance</span>
              </div>
            </Card>
            <Card className="p-4 border border-brand-hairline hover:border-accent transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                <span className="text-brand-ink font-medium text-sm">Environmental Science</span>
              </div>
            </Card>
            <Card className="p-4 border border-brand-hairline hover:border-accent transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                <span className="text-brand-ink font-medium text-sm">Hospitality & Tourism</span>
              </div>
            </Card>
            <Card className="p-4 border border-brand-hairline hover:border-accent transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                <span className="text-brand-ink font-medium text-sm">Data Analytics</span>
              </div>
            </Card>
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
                  <span className="font-semibold text-brand-ink text-right max-w-[55%]">AUD 20,000 – 45,000/year</span>
                </li>
                <li className="flex justify-between items-center border-b border-brand-hairline pb-3">
                  <span className="text-muted-foreground">Living Costs</span>
                  <span className="font-semibold text-brand-ink text-right max-w-[55%]">AUD 20,000 – 27,000/year</span>
                </li>
                <li className="flex justify-between items-center">
                  <span className="text-muted-foreground">Scholarships</span>
                  <span className="font-semibold text-accent text-right max-w-[55%]">Yes — Australia Awards + university scholarships</span>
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
                    <p className="font-semibold text-brand-ink">Student Visa (Subclass 500)</p>
                    <p className="text-sm text-muted-foreground">Duration of course + 2 months</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-brand-ink">Work Rights</p>
                    <p className="text-sm text-muted-foreground">48 hours per fortnight during studies</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-brand-ink">Post-Study Work Visa (485)</p>
                    <p className="text-sm text-muted-foreground">2–4 years depending on course level</p>
                  </div>
                </li>
              </ul>
              <Button
                onClick={() => setLocation("/visa-guidance")}
                variant="outline"
                className="mt-6 border-brand-hairline text-brand-ink hover:bg-brand-subtle rounded-full px-6 w-full"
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
            <p className="text-xl text-muted-foreground">Common questions about studying in Australia</p>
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
            <h3 className="font-serif text-lg font-medium text-brand-ink mb-2">Ready to study in Australia?</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Our counsellors specialise in Australia admissions. Get a personalised plan covering university selection, visa preparation, and scholarship opportunities.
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
            title={`Start Your Australia Education Journey`}
            subtitle="Get expert guidance on university selection, applications, and visa process"
          />
        </div>
      </section>

      <Footer />
    </div>
  );
}
