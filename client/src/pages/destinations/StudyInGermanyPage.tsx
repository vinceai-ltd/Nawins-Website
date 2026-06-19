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

export default function StudyInGermany() {
  const [, setLocation] = useLocation();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    { question: "Do I need to know German to study in Germany?", answer: "Not always. Many universities offer English-taught programmes (especially at postgraduate level). However, learning basic German helps with daily life and job opportunities." },
    { question: "Is it really free to study in Germany?", answer: "Yes! Most public universities do not charge tuition fees for international students — only a semester contribution (€150–€350). Private universities do charge fees." },
    { question: "What is the IELTS/German language requirement?", answer: "For English-taught programmes: IELTS 6.0–7.0 or TOEFL 80+. For German-taught programmes: TestDaF Level 4 or DSH-2 is typically required." },
    { question: "Can I work in Germany after my degree?", answer: "Yes — graduates can apply for an 18-month job-seeker visa to find work in Germany. Once employed, you can apply for a residence permit." }
  ];

  return (
    <div className="min-h-screen bg-brand-subtle">
      <Navigation />

      {/* Hero */}
      <section className="py-20 bg-gradient-to-r from-[#000000] via-[#DD0000] to-[#FFCE00]">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block rounded-full bg-white/20 px-4 py-1.5 text-sm font-semibold text-white mb-4">
                🇩🇪 Study Free in Europe's Largest Economy
              </span>
              <h1 className="text-5xl font-bold text-white mb-6">Study in Germany</h1>
              <p className="text-xl text-blue-100 mb-8">Germany is a top choice for international students seeking affordable or even free university education combined with strong engineering, science, and business programmes.</p>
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
                    <p className="text-4xl font-bold text-white">400+</p>
                    <p className="text-blue-200 text-sm mt-1">Universities</p>
                  </div>
                  <div className="text-center">
                    <p className="text-4xl font-bold text-white">Free Tuition</p>
                    <p className="text-blue-200 text-sm mt-1">Public Universities</p>
                  </div>
                  <div className="text-center">
                    <p className="text-4xl font-bold text-white">18 Months</p>
                    <p className="text-blue-200 text-sm mt-1">Job-Seeker Visa</p>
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
            <h2 className="text-4xl font-bold text-brand-ink mb-4">Why Study in Germany?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">Discover what makes Germany a top destination for international students</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="p-6 border-0 shadow-md hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">🆓</div>
              <h3 className="text-xl font-bold text-brand-ink mb-2">Free/Low Tuition</h3>
              <p className="text-muted-foreground">Most public universities charge only a semester fee (€150–€350). No tuition fees for international students!</p>
            </Card>
            <Card className="p-6 border-0 shadow-md hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">🏭</div>
              <h3 className="text-xl font-bold text-brand-ink mb-2">Industrial Powerhouse</h3>
              <p className="text-muted-foreground">Home to BMW, Mercedes, Siemens, Bosch, SAP — incredible internship and job opportunities</p>
            </Card>
            <Card className="p-6 border-0 shadow-md hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">🎓</div>
              <h3 className="text-xl font-bold text-brand-ink mb-2">Research Excellence</h3>
              <p className="text-muted-foreground">Germany invests heavily in R&D — ideal for engineering, science, and technology</p>
            </Card>
            <Card className="p-6 border-0 shadow-md hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">🌍</div>
              <h3 className="text-xl font-bold text-brand-ink mb-2">EU Living & Working</h3>
              <p className="text-muted-foreground">German degree opens doors across the entire EU job market</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Top Universities */}
      <section className="py-20 bg-brand-subtle">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-brand-ink mb-4">Top Universities in Germany</h2>
            <p className="text-xl text-muted-foreground">QS World University Rankings</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="p-6 border border-brand-hairline hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl font-bold text-brand-ink">#37</span>
                <MapPin className="w-5 h-5 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-bold text-brand-ink mb-1">Technical University of Munich (TUM)</h3>
              <p className="text-sm text-muted-foreground">Munich</p>
            </Card>
            <Card className="p-6 border border-brand-hairline hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl font-bold text-brand-ink">#54</span>
                <MapPin className="w-5 h-5 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-bold text-brand-ink mb-1">LMU Munich</h3>
              <p className="text-sm text-muted-foreground">Munich</p>
            </Card>
            <Card className="p-6 border border-brand-hairline hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl font-bold text-brand-ink">#87</span>
                <MapPin className="w-5 h-5 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-bold text-brand-ink mb-1">Heidelberg University</h3>
              <p className="text-sm text-muted-foreground">Heidelberg</p>
            </Card>
            <Card className="p-6 border border-brand-hairline hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl font-bold text-brand-ink">#120</span>
                <MapPin className="w-5 h-5 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-bold text-brand-ink mb-1">Humboldt University Berlin</h3>
              <p className="text-sm text-muted-foreground">Berlin</p>
            </Card>
            <Card className="p-6 border border-brand-hairline hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl font-bold text-brand-ink">#131</span>
                <MapPin className="w-5 h-5 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-bold text-brand-ink mb-1">Karlsruhe Institute of Technology</h3>
              <p className="text-sm text-muted-foreground">Karlsruhe</p>
            </Card>
            <Card className="p-6 border border-brand-hairline hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl font-bold text-brand-ink">#161</span>
                <MapPin className="w-5 h-5 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-bold text-brand-ink mb-1">RWTH Aachen University</h3>
              <p className="text-sm text-muted-foreground">Aachen</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Popular Courses */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-brand-ink mb-4">Popular Courses</h2>
            <p className="text-xl text-muted-foreground">High-demand programmes in Germany</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="p-4 border border-brand-hairline hover:border-brand-blue-dark transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span className="text-brand-ink font-medium text-sm">Mechanical Engineering</span>
              </div>
            </Card>
            <Card className="p-4 border border-brand-hairline hover:border-brand-blue-dark transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span className="text-brand-ink font-medium text-sm">Automotive Engineering</span>
              </div>
            </Card>
            <Card className="p-4 border border-brand-hairline hover:border-brand-blue-dark transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span className="text-brand-ink font-medium text-sm">Computer Science</span>
              </div>
            </Card>
            <Card className="p-4 border border-brand-hairline hover:border-brand-blue-dark transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span className="text-brand-ink font-medium text-sm">Business Informatics</span>
              </div>
            </Card>
            <Card className="p-4 border border-brand-hairline hover:border-brand-blue-dark transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span className="text-brand-ink font-medium text-sm">MBA (International)</span>
              </div>
            </Card>
            <Card className="p-4 border border-brand-hairline hover:border-brand-blue-dark transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span className="text-brand-ink font-medium text-sm">Electrical Engineering</span>
              </div>
            </Card>
            <Card className="p-4 border border-brand-hairline hover:border-brand-blue-dark transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span className="text-brand-ink font-medium text-sm">Physics & Mathematics</span>
              </div>
            </Card>
            <Card className="p-4 border border-brand-hairline hover:border-brand-blue-dark transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span className="text-brand-ink font-medium text-sm">Chemical Engineering</span>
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
                  <span className="font-semibold text-brand-ink text-right max-w-[55%]">€0 – €3,000/year (Public) | €10,000–€20,000 (Private)</span>
                </li>
                <li className="flex justify-between items-center border-b border-gray-100 pb-3">
                  <span className="text-muted-foreground">Living Costs</span>
                  <span className="font-semibold text-brand-ink text-right max-w-[55%]">€10,000 – €14,000/year</span>
                </li>
                <li className="flex justify-between items-center">
                  <span className="text-muted-foreground">Scholarships</span>
                  <span className="font-semibold text-green-600 text-right max-w-[55%]">Yes — DAAD Scholarships (fully funded) + Erasmus</span>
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
                    <p className="font-semibold text-brand-ink">Student Visa (National Visa D)</p>
                    <p className="text-sm text-muted-foreground">Until admission letter, then residence permit</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-brand-ink">Work Rights</p>
                    <p className="text-sm text-muted-foreground">120 full days or 240 half days per year</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-brand-ink">Job-Seeker Visa</p>
                    <p className="text-sm text-muted-foreground">18 months to find work after graduation</p>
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
            <p className="text-xl text-muted-foreground">Common questions about studying in Germany</p>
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
            <h3 className="text-xl font-bold text-brand-ink mb-2">Ready to study in Germany?</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Our counsellors specialise in Germany admissions. Get a personalised plan covering university selection, visa preparation, and scholarship opportunities.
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
            title={`Start Your Germany Education Journey`}
            subtitle="Get expert guidance on university selection, applications, and visa process"
          />
        </div>
      </section>

      <Footer />
    </div>
  );
}
