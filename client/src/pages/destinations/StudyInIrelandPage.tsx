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

export default function StudyInIreland() {
  const [, setLocation] = useLocation();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    { question: "Do I need IELTS to study in Ireland?", answer: "Most Irish universities require IELTS 6.0–6.5. Some accept TOEFL (79+) or PTE (57+). Students from English-medium schools may be exempt." },
    { question: "Can I stay and work in Ireland after graduation?", answer: "Yes. The Third Level Graduate Programme allows 12 months (degree holders) or 24 months (master's/PhD) to remain and work or seek employment in Ireland." },
    { question: "Is Ireland expensive compared to the UK?", answer: "Tuition is generally lower than the UK (€10k–€25k vs £15k–£40k). Living costs are similar to London in Dublin but more affordable in Cork, Galway, or Limerick." },
    { question: "Are there good job opportunities for Indian graduates in Ireland?", answer: "Yes — especially in tech, pharma, finance, and business. Dublin has the highest concentration of tech companies in Europe." }
  ];

  return (
    <div className="min-h-screen bg-[#f7f9ff]">
      <Navigation />

      {/* Hero */}
      <section className="py-20 bg-gradient-to-r from-[#169b62] via-[#006837] to-[#169b62]">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block rounded-full bg-white/20 px-4 py-1.5 text-sm font-semibold text-white mb-4">
                🇮🇪 Europe's Tech & Business Hub
              </span>
              <h1 className="text-5xl font-bold text-white mb-6">Study in Ireland</h1>
              <p className="text-xl text-blue-100 mb-8">Ireland is the only English-speaking country in the EU, making it the ideal gateway to European careers. Home to major tech giants like Google, Apple, Meta, and Microsoft.</p>
              <div className="flex flex-wrap gap-4">
                <Button
                  onClick={() => setLocation("/free-assessment")}
                  className="bg-white text-[#07173d] hover:bg-blue-50 rounded-full px-8 py-3 font-semibold"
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
                    <p className="text-4xl font-bold text-white">28</p>
                    <p className="text-blue-200 text-sm mt-1">Universities</p>
                  </div>
                  <div className="text-center">
                    <p className="text-4xl font-bold text-white">2 Years</p>
                    <p className="text-blue-200 text-sm mt-1">Post-Study Work</p>
                  </div>
                  <div className="text-center">
                    <p className="text-4xl font-bold text-white">EU Access</p>
                    <p className="text-blue-200 text-sm mt-1">After Graduation</p>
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
            <h2 className="text-4xl font-bold text-[#07173d] mb-4">Why Study in Ireland?</h2>
            <p className="text-xl text-[#48608f] max-w-2xl mx-auto">Discover what makes Ireland a top destination for international students</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="p-6 border-0 shadow-md hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">🇪🇺</div>
              <h3 className="text-xl font-bold text-[#07173d] mb-2">Only English-Speaking EU Country</h3>
              <p className="text-[#48608f]">Study in English, work across all 27 EU member states</p>
            </Card>
            <Card className="p-6 border-0 shadow-md hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">💻</div>
              <h3 className="text-xl font-bold text-[#07173d] mb-2">Tech Industry Hub</h3>
              <p className="text-[#48608f]">Google, Apple, Meta, Microsoft, LinkedIn — all headquartered in Dublin</p>
            </Card>
            <Card className="p-6 border-0 shadow-md hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">🎓</div>
              <h3 className="text-xl font-bold text-[#07173d] mb-2">High Education Standards</h3>
              <p className="text-[#48608f]">QS-ranked universities with strong industry connections</p>
            </Card>
            <Card className="p-6 border-0 shadow-md hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">🏡</div>
              <h3 className="text-xl font-bold text-[#07173d] mb-2">Safe & Friendly Environment</h3>
              <p className="text-[#48608f]">One of the safest countries in Europe, welcoming to Indian students</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Top Universities */}
      <section className="py-20 bg-[#f7f9ff]">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[#07173d] mb-4">Top Universities in Ireland</h2>
            <p className="text-xl text-[#48608f]">QS World University Rankings</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="p-6 border border-[#d0d8e8] hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl font-bold text-[#07173d]">#87</span>
                <MapPin className="w-5 h-5 text-[#48608f]" />
              </div>
              <h3 className="text-lg font-bold text-[#07173d] mb-1">Trinity College Dublin</h3>
              <p className="text-sm text-[#48608f]">Dublin</p>
            </Card>
            <Card className="p-6 border border-[#d0d8e8] hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl font-bold text-[#07173d]">#181</span>
                <MapPin className="w-5 h-5 text-[#48608f]" />
              </div>
              <h3 className="text-lg font-bold text-[#07173d] mb-1">University College Dublin</h3>
              <p className="text-sm text-[#48608f]">Dublin</p>
            </Card>
            <Card className="p-6 border border-[#d0d8e8] hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl font-bold text-[#07173d]">#303</span>
                <MapPin className="w-5 h-5 text-[#48608f]" />
              </div>
              <h3 className="text-lg font-bold text-[#07173d] mb-1">University College Cork</h3>
              <p className="text-sm text-[#48608f]">Cork</p>
            </Card>
            <Card className="p-6 border border-[#d0d8e8] hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl font-bold text-[#07173d]">#349</span>
                <MapPin className="w-5 h-5 text-[#48608f]" />
              </div>
              <h3 className="text-lg font-bold text-[#07173d] mb-1">National University of Ireland, Galway</h3>
              <p className="text-sm text-[#48608f]">Galway</p>
            </Card>
            <Card className="p-6 border border-[#d0d8e8] hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl font-bold text-[#07173d]">#521</span>
                <MapPin className="w-5 h-5 text-[#48608f]" />
              </div>
              <h3 className="text-lg font-bold text-[#07173d] mb-1">Dublin City University</h3>
              <p className="text-sm text-[#48608f]">Dublin</p>
            </Card>
            <Card className="p-6 border border-[#d0d8e8] hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl font-bold text-[#07173d]">#601</span>
                <MapPin className="w-5 h-5 text-[#48608f]" />
              </div>
              <h3 className="text-lg font-bold text-[#07173d] mb-1">University of Limerick</h3>
              <p className="text-sm text-[#48608f]">Limerick</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Popular Courses */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[#07173d] mb-4">Popular Courses</h2>
            <p className="text-xl text-[#48608f]">High-demand programmes in Ireland</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="p-4 border border-[#d0d8e8] hover:border-[#17337d] transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span className="text-[#07173d] font-medium text-sm">Computer Science & Software Engineering</span>
              </div>
            </Card>
            <Card className="p-4 border border-[#d0d8e8] hover:border-[#17337d] transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span className="text-[#07173d] font-medium text-sm">Business & International Management</span>
              </div>
            </Card>
            <Card className="p-4 border border-[#d0d8e8] hover:border-[#17337d] transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span className="text-[#07173d] font-medium text-sm">Data Analytics & AI</span>
              </div>
            </Card>
            <Card className="p-4 border border-[#d0d8e8] hover:border-[#17337d] transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span className="text-[#07173d] font-medium text-sm">Pharmaceutical Sciences</span>
              </div>
            </Card>
            <Card className="p-4 border border-[#d0d8e8] hover:border-[#17337d] transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span className="text-[#07173d] font-medium text-sm">Finance & FinTech</span>
              </div>
            </Card>
            <Card className="p-4 border border-[#d0d8e8] hover:border-[#17337d] transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span className="text-[#07173d] font-medium text-sm">Cybersecurity</span>
              </div>
            </Card>
            <Card className="p-4 border border-[#d0d8e8] hover:border-[#17337d] transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span className="text-[#07173d] font-medium text-sm">Marketing & Digital Media</span>
              </div>
            </Card>
            <Card className="p-4 border border-[#d0d8e8] hover:border-[#17337d] transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span className="text-[#07173d] font-medium text-sm">Engineering</span>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Costs & Visa */}
      <section className="py-20 bg-[#f7f9ff]">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <Card className="p-8 border-0 shadow-md">
              <div className="flex items-center gap-4 mb-6">
                <DollarSign className="w-12 h-12 text-[#17337d]" />
                <h2 className="text-2xl font-bold text-[#07173d]">Costs & Funding</h2>
              </div>
              <ul className="space-y-4">
                <li className="flex justify-between items-center border-b border-gray-100 pb-3">
                  <span className="text-[#48608f]">Tuition Fees</span>
                  <span className="font-semibold text-[#07173d] text-right max-w-[55%]">€10,000 – €25,000/year</span>
                </li>
                <li className="flex justify-between items-center border-b border-gray-100 pb-3">
                  <span className="text-[#48608f]">Living Costs</span>
                  <span className="font-semibold text-[#07173d] text-right max-w-[55%]">€12,000 – €18,000/year</span>
                </li>
                <li className="flex justify-between items-center">
                  <span className="text-[#48608f]">Scholarships</span>
                  <span className="font-semibold text-green-600 text-right max-w-[55%]">Yes — Government of Ireland scholarships available</span>
                </li>
              </ul>
              <Button
                onClick={() => setLocation("/scholarships")}
                className="mt-6 bg-[#C59D50] hover:bg-[#B78D42] text-white rounded-full px-6 w-full"
              >
                View Scholarship Options
              </Button>
            </Card>

            <Card className="p-8 border-0 shadow-md">
              <div className="flex items-center gap-4 mb-6">
                <MapPin className="w-12 h-12 text-[#17337d]" />
                <h2 className="text-2xl font-bold text-[#07173d]">Visa Information</h2>
              </div>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-[#07173d]">Study Visa (Type D)</p>
                    <p className="text-sm text-[#48608f]">Duration of course</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-[#07173d]">Work Rights</p>
                    <p className="text-sm text-[#48608f]">20 hours per week during term</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-[#07173d]">Third Level Graduate Scheme</p>
                    <p className="text-sm text-[#48608f]">12–24 months post-study stay</p>
                  </div>
                </li>
              </ul>
              <Button
                onClick={() => setLocation("/visa-guidance")}
                variant="outline"
                className="mt-6 border-[#C59D50]/50 text-[#07173d] hover:bg-[#C59D50]/10 rounded-full px-6 w-full"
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
            <h2 className="text-4xl font-bold text-[#07173d] mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-[#48608f]">Common questions about studying in Ireland</p>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <Card key={idx} className="border-0 shadow-md overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4"
                >
                  <span className="font-semibold text-[#07173d]">{faq.question}</span>
                  <span className={`transform transition-transform flex-shrink-0 ${openFaq === idx ? "rotate-180" : ""}`}>▼</span>
                </button>
                {openFaq === idx && (
                  <div className="px-6 pb-6 border-t border-gray-100">
                    <p className="text-[#48608f] leading-relaxed pt-4">{faq.answer}</p>
                  </div>
                )}
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Resources */}
      <section className="py-14 bg-[#f7f9ff]">
        <div className="container max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {QUICK_LINKS.map((l) => (
              <button
                key={l.href}
                onClick={() => setLocation(l.href)}
                className="text-left rounded-2xl border border-blue-100 bg-white p-5 hover:border-[#C59D50]/50 hover:bg-[#C59D50]/5 transition"
              >
                <p className="text-sm font-semibold text-[#07173d]">{l.label}</p>
                <p className="text-xs text-[#48608f] mt-1">Explore guidance & next steps</p>
              </button>
            ))}
          </div>
          <div className="mt-8 rounded-2xl border border-[#C59D50]/25 bg-white p-6">
            <h3 className="text-xl font-bold text-[#07173d] mb-2">Ready to study in Ireland?</h3>
            <p className="text-sm text-[#48608f] leading-relaxed">
              Our counsellors specialise in Ireland admissions. Get a personalised plan covering university selection, visa preparation, and scholarship opportunities.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Button onClick={() => setLocation("/free-assessment")} className="bg-[#C59D50] hover:bg-[#B78D42] text-white rounded-full px-6">
                Free Assessment
              </Button>
              <Button variant="outline" onClick={() => setLocation("/book-consultation")} className="border-[#C59D50]/50 text-[#07173d] hover:bg-[#C59D50]/10 rounded-full px-6">
                Book Consultation
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#f7f9ff]">
        <div className="container">
          <CTASection
            title={`Start Your Ireland Education Journey`}
            subtitle="Get expert guidance on university selection, applications, and visa process"
          />
        </div>
      </section>

      <Footer />
    </div>
  );
}
