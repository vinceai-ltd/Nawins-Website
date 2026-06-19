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

export default function StudyInUnitedStates() {
  const [, setLocation] = useLocation();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    { question: "What is OPT and how does it work?", answer: "Optional Practical Training (OPT) allows F-1 visa holders to work in the USA for 12 months after graduation. STEM graduates can extend OPT by 24 months (total 3 years)." },
    { question: "What IELTS or SAT score do I need?", answer: "Graduate programmes: IELTS 6.5–7.5 or TOEFL 90–110. Undergraduate: SAT/ACT + English proficiency test. Top universities (MIT, Harvard) require near-perfect scores." },
    { question: "Are there scholarships available for Indian students?", answer: "Yes — many universities offer need-based aid and merit scholarships. Fulbright, Joint Japan World Bank, and university-specific fellowships are available." },
    { question: "What is the H-1B visa?", answer: "H-1B is a work visa for specialty occupations. Many Indian graduates in tech and engineering apply after completing OPT. The annual cap is 85,000 — competitive but very common for STEM graduates." }
  ];

  return (
    <div className="min-h-screen bg-brand-subtle">
      <Navigation />

      {/* Hero */}
      <section className="py-20 bg-gradient-to-r from-[#002868] via-[#BF0A30] to-[#002868]">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block rounded-full bg-white/20 px-4 py-1.5 text-sm font-semibold text-white mb-4">
                🇺🇸 The American Dream — Education Edition
              </span>
              <h1 className="text-5xl font-bold text-white mb-6">Study in United States</h1>
              <p className="text-xl text-blue-100 mb-8">The USA has the world's largest and most diverse higher education system. Home to the Ivy League, Silicon Valley, and Wall Street — an American degree opens doors worldwide.</p>
              <div className="flex flex-wrap gap-4">
                <Button
                  onClick={() => setLocation("/free-assessment")}
                  className="bg-white text-brand-ink hover:bg-blue-50 rounded-full px-8 py-3 font-semibold"
                >
                  Free Assessment
                </Button>
                <Button
                  onClick={() => setLocation("/book-consultation")}
                  variant="outline"
                  className="border-white text-white hover:bg-white/10 rounded-full px-8 py-3"
                >
                  Book Consultation
                </Button>
              </div>
            </div>
            <div className="hidden lg:block">
              <Card className="bg-white/10 backdrop-blur-md border-white/20 p-8">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <p className="text-4xl font-bold text-white">4,000+</p>
                    <p className="text-blue-200 text-sm mt-1">Universities</p>
                  </div>
                  <div className="text-center">
                    <p className="text-4xl font-bold text-white">60 in Top 100</p>
                    <p className="text-blue-200 text-sm mt-1">QS World Rankings</p>
                  </div>
                  <div className="text-center">
                    <p className="text-4xl font-bold text-white">OPT: 3 Years</p>
                    <p className="text-blue-200 text-sm mt-1">Post-Study Work</p>
                  </div>
                  <div className="text-center">
                    <p className="text-4xl font-bold text-white">20hrs/wk</p>
                    <p className="text-blue-200 text-sm mt-1">Work Rights</p>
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
            <h2 className="text-4xl font-bold text-brand-ink mb-4">Why Study in United States?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">Discover what makes United States a top destination for international students</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="p-6 border-0 shadow-md hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">🏛️</div>
              <h3 className="text-xl font-bold text-brand-ink mb-2">World's Best Universities</h3>
              <p className="text-muted-foreground">Harvard, MIT, Stanford, Caltech — 60+ universities in the global top 100</p>
            </Card>
            <Card className="p-6 border-0 shadow-md hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">💻</div>
              <h3 className="text-xl font-bold text-brand-ink mb-2">Silicon Valley Access</h3>
              <p className="text-muted-foreground">Tech capital of the world — Google, Apple, Microsoft, Meta, Tesla</p>
            </Card>
            <Card className="p-6 border-0 shadow-md hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">🔬</div>
              <h3 className="text-xl font-bold text-brand-ink mb-2">Research & Innovation</h3>
              <p className="text-muted-foreground">USA leads global research in medicine, AI, space, and engineering</p>
            </Card>
            <Card className="p-6 border-0 shadow-md hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">🤝</div>
              <h3 className="text-xl font-bold text-brand-ink mb-2">Largest Indian Diaspora Abroad</h3>
              <p className="text-muted-foreground">4+ million strong Indian-American community — incredible support network</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Top Universities */}
      <section className="py-20 bg-brand-subtle">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-brand-ink mb-4">Top Universities in United States</h2>
            <p className="text-xl text-muted-foreground">QS World University Rankings</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="p-6 border border-brand-hairline hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl font-bold text-brand-ink">#1</span>
                <MapPin className="w-5 h-5 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-bold text-brand-ink mb-1">Massachusetts Institute of Technology (MIT)</h3>
              <p className="text-sm text-muted-foreground">Cambridge, MA</p>
            </Card>
            <Card className="p-6 border border-brand-hairline hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl font-bold text-brand-ink">#5</span>
                <MapPin className="w-5 h-5 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-bold text-brand-ink mb-1">Stanford University</h3>
              <p className="text-sm text-muted-foreground">Stanford, CA</p>
            </Card>
            <Card className="p-6 border border-brand-hairline hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl font-bold text-brand-ink">#4</span>
                <MapPin className="w-5 h-5 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-bold text-brand-ink mb-1">Harvard University</h3>
              <p className="text-sm text-muted-foreground">Cambridge, MA</p>
            </Card>
            <Card className="p-6 border border-brand-hairline hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl font-bold text-brand-ink">#10</span>
                <MapPin className="w-5 h-5 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-bold text-brand-ink mb-1">California Institute of Technology</h3>
              <p className="text-sm text-muted-foreground">Pasadena, CA</p>
            </Card>
            <Card className="p-6 border border-brand-hairline hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl font-bold text-brand-ink">#11</span>
                <MapPin className="w-5 h-5 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-bold text-brand-ink mb-1">University of Chicago</h3>
              <p className="text-sm text-muted-foreground">Chicago, IL</p>
            </Card>
            <Card className="p-6 border border-brand-hairline hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl font-bold text-brand-ink">#12</span>
                <MapPin className="w-5 h-5 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-bold text-brand-ink mb-1">Cornell University</h3>
              <p className="text-sm text-muted-foreground">Ithaca, NY</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Popular Courses */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-brand-ink mb-4">Popular Courses</h2>
            <p className="text-xl text-muted-foreground">High-demand programmes in United States</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="p-4 border border-brand-hairline hover:border-brand-blue-dark transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span className="text-brand-ink font-medium text-sm">Computer Science & AI</span>
              </div>
            </Card>
            <Card className="p-4 border border-brand-hairline hover:border-brand-blue-dark transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span className="text-brand-ink font-medium text-sm">Business (MBA)</span>
              </div>
            </Card>
            <Card className="p-4 border border-brand-hairline hover:border-brand-blue-dark transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span className="text-brand-ink font-medium text-sm">Data Science & Analytics</span>
              </div>
            </Card>
            <Card className="p-4 border border-brand-hairline hover:border-brand-blue-dark transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span className="text-brand-ink font-medium text-sm">Electrical & Mechanical Engineering</span>
              </div>
            </Card>
            <Card className="p-4 border border-brand-hairline hover:border-brand-blue-dark transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span className="text-brand-ink font-medium text-sm">Medicine & Public Health</span>
              </div>
            </Card>
            <Card className="p-4 border border-brand-hairline hover:border-brand-blue-dark transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span className="text-brand-ink font-medium text-sm">Finance & Investment Banking</span>
              </div>
            </Card>
            <Card className="p-4 border border-brand-hairline hover:border-brand-blue-dark transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span className="text-brand-ink font-medium text-sm">Law (LLM)</span>
              </div>
            </Card>
            <Card className="p-4 border border-brand-hairline hover:border-brand-blue-dark transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span className="text-brand-ink font-medium text-sm">Film & Media</span>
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
                <DollarSign className="w-12 h-12 text-brand-blue-dark" />
                <h2 className="text-2xl font-bold text-brand-ink">Costs & Funding</h2>
              </div>
              <ul className="space-y-4">
                <li className="flex justify-between items-center border-b border-gray-100 pb-3">
                  <span className="text-muted-foreground">Tuition Fees</span>
                  <span className="font-semibold text-brand-ink text-right max-w-[55%]">USD 20,000 – 60,000/year</span>
                </li>
                <li className="flex justify-between items-center border-b border-gray-100 pb-3">
                  <span className="text-muted-foreground">Living Costs</span>
                  <span className="font-semibold text-brand-ink text-right max-w-[55%]">USD 15,000 – 25,000/year</span>
                </li>
                <li className="flex justify-between items-center">
                  <span className="text-muted-foreground">Scholarships</span>
                  <span className="font-semibold text-green-600 text-right max-w-[55%]">Yes — Need-based + merit scholarships at most universities</span>
                </li>
              </ul>
              <Button
                onClick={() => setLocation("/scholarships")}
                className="mt-6 bg-accent hover:bg-accent text-white rounded-full px-6 w-full"
              >
                View Scholarship Options
              </Button>
            </Card>

            <Card className="p-8 border-0 shadow-md">
              <div className="flex items-center gap-4 mb-6">
                <MapPin className="w-12 h-12 text-brand-blue-dark" />
                <h2 className="text-2xl font-bold text-brand-ink">Visa Information</h2>
              </div>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-brand-ink">F-1 Student Visa</p>
                    <p className="text-sm text-muted-foreground">Duration of Status (D/S)</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-brand-ink">Work Rights</p>
                    <p className="text-sm text-muted-foreground">20 hours on-campus during term</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-brand-ink">OPT (Optional Practical Training)</p>
                    <p className="text-sm text-muted-foreground">12 months (3 years for STEM graduates)</p>
                  </div>
                </li>
              </ul>
              <Button
                onClick={() => setLocation("/visa-guidance")}
                variant="outline"
                className="mt-6 border-accent/50 text-brand-ink hover:bg-accent/10 rounded-full px-6 w-full"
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
            <h2 className="text-4xl font-bold text-brand-ink mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-muted-foreground">Common questions about studying in United States</p>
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
                  <div className="px-6 pb-6 border-t border-gray-100">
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
                className="text-left rounded-2xl border border-blue-100 bg-white p-5 hover:border-accent/50 hover:bg-accent/5 transition"
              >
                <p className="text-sm font-semibold text-brand-ink">{l.label}</p>
                <p className="text-xs text-muted-foreground mt-1">Explore guidance & next steps</p>
              </button>
            ))}
          </div>
          <div className="mt-8 rounded-2xl border border-accent/25 bg-white p-6">
            <h3 className="text-xl font-bold text-brand-ink mb-2">Ready to study in United States?</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Our counsellors specialise in United States admissions. Get a personalised plan covering university selection, visa preparation, and scholarship opportunities.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Button onClick={() => setLocation("/free-assessment")} className="bg-accent hover:bg-accent text-white rounded-full px-6">
                Free Assessment
              </Button>
              <Button variant="outline" onClick={() => setLocation("/book-consultation")} className="border-accent/50 text-brand-ink hover:bg-accent/10 rounded-full px-6">
                Book Consultation
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-brand-subtle">
        <div className="container">
          <CTASection
            title={`Start Your United States Education Journey`}
            subtitle="Get expert guidance on university selection, applications, and visa process"
          />
        </div>
      </section>

      <Footer />
    </div>
  );
}
