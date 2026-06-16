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

export default function StudyInCanada() {
  const [, setLocation] = useLocation();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    { question: "What are the IELTS requirements for Canada?", answer: "Most Canadian universities require IELTS 6.0–6.5 overall. Some accept Duolingo (105+) or TOEFL (80+). The SDS stream requires IELTS 6.0 with no band below 6.0." },
    { question: "Can I get PR after studying in Canada?", answer: "Yes! Canada offers the Post-Graduate Work Permit (PGWP) for up to 3 years. After working, you can apply for Express Entry or Provincial Nominee Program (PNP) for permanent residency." },
    { question: "How long does a Canadian student visa take?", answer: "SDS (Student Direct Stream) applications are processed in 20 working days for eligible countries including India. Regular stream takes 8–12 weeks." },
    { question: "Can I work in Canada while studying?", answer: "Yes — international students can work 20 hours per week during term time and full-time during scheduled breaks and holidays." }
  ];

  return (
    <div className="min-h-screen bg-[#f7f9ff]">
      <Navigation />

      {/* Hero */}
      <section className="py-20 bg-gradient-to-r from-[#0d2e5e] via-[#1a4a8c] to-[#c8102e]">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block rounded-full bg-white/20 px-4 py-1.5 text-sm font-semibold text-white mb-4">
                🇨🇦 Gateway to North America
              </span>
              <h1 className="text-5xl font-bold text-white mb-6">Study in Canada</h1>
              <p className="text-xl text-blue-100 mb-8">Canada is one of the world's top study destinations, offering world-class education, multicultural cities, and a clear pathway to permanent residency.</p>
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
                    <p className="text-4xl font-bold text-white">96</p>
                    <p className="text-blue-200 text-sm mt-1">Universities</p>
                  </div>
                  <div className="text-center">
                    <p className="text-4xl font-bold text-white">3 Years</p>
                    <p className="text-blue-200 text-sm mt-1">Post-Study Work</p>
                  </div>
                  <div className="text-center">
                    <p className="text-4xl font-bold text-white">Top 10</p>
                    <p className="text-blue-200 text-sm mt-1">Globally Ranked</p>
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
            <h2 className="text-4xl font-bold text-[#07173d] mb-4">Why Study in Canada?</h2>
            <p className="text-xl text-[#48608f] max-w-2xl mx-auto">Discover what makes Canada a top destination for international students</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="p-6 border-0 shadow-md hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">🎓</div>
              <h3 className="text-xl font-bold text-[#07173d] mb-2">QS-Ranked Universities</h3>
              <p className="text-[#48608f]">Home to top universities including UofT, McGill, UBC ranked in world's top 50</p>
            </Card>
            <Card className="p-6 border-0 shadow-md hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">🏠</div>
              <h3 className="text-xl font-bold text-[#07173d] mb-2">Safe & Welcoming</h3>
              <p className="text-[#48608f]">One of the world's safest countries with welcoming immigration policies</p>
            </Card>
            <Card className="p-6 border-0 shadow-md hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">💼</div>
              <h3 className="text-xl font-bold text-[#07173d] mb-2">Post-Study Work (PGWP)</h3>
              <p className="text-[#48608f]">Work for up to 3 years after graduation — clear PR pathway</p>
            </Card>
            <Card className="p-6 border-0 shadow-md hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">🌍</div>
              <h3 className="text-xl font-bold text-[#07173d] mb-2">Multicultural Society</h3>
              <p className="text-[#48608f]">60+ languages spoken — Indian community very well established</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Top Universities */}
      <section className="py-20 bg-[#f7f9ff]">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[#07173d] mb-4">Top Universities in Canada</h2>
            <p className="text-xl text-[#48608f]">QS World University Rankings</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="p-6 border border-[#d0d8e8] hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl font-bold text-[#07173d]">#21</span>
                <MapPin className="w-5 h-5 text-[#48608f]" />
              </div>
              <h3 className="text-lg font-bold text-[#07173d] mb-1">University of Toronto</h3>
              <p className="text-sm text-[#48608f]">Toronto, ON</p>
            </Card>
            <Card className="p-6 border border-[#d0d8e8] hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl font-bold text-[#07173d]">#31</span>
                <MapPin className="w-5 h-5 text-[#48608f]" />
              </div>
              <h3 className="text-lg font-bold text-[#07173d] mb-1">McGill University</h3>
              <p className="text-sm text-[#48608f]">Montreal, QC</p>
            </Card>
            <Card className="p-6 border border-[#d0d8e8] hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl font-bold text-[#07173d]">#34</span>
                <MapPin className="w-5 h-5 text-[#48608f]" />
              </div>
              <h3 className="text-lg font-bold text-[#07173d] mb-1">University of British Columbia</h3>
              <p className="text-sm text-[#48608f]">Vancouver, BC</p>
            </Card>
            <Card className="p-6 border border-[#d0d8e8] hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl font-bold text-[#07173d]">#111</span>
                <MapPin className="w-5 h-5 text-[#48608f]" />
              </div>
              <h3 className="text-lg font-bold text-[#07173d] mb-1">University of Alberta</h3>
              <p className="text-sm text-[#48608f]">Edmonton, AB</p>
            </Card>
            <Card className="p-6 border border-[#d0d8e8] hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl font-bold text-[#07173d]">#140</span>
                <MapPin className="w-5 h-5 text-[#48608f]" />
              </div>
              <h3 className="text-lg font-bold text-[#07173d] mb-1">McMaster University</h3>
              <p className="text-sm text-[#48608f]">Hamilton, ON</p>
            </Card>
            <Card className="p-6 border border-[#d0d8e8] hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl font-bold text-[#07173d]">#149</span>
                <MapPin className="w-5 h-5 text-[#48608f]" />
              </div>
              <h3 className="text-lg font-bold text-[#07173d] mb-1">University of Waterloo</h3>
              <p className="text-sm text-[#48608f]">Waterloo, ON</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Popular Courses */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[#07173d] mb-4">Popular Courses</h2>
            <p className="text-xl text-[#48608f]">High-demand programmes in Canada</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="p-4 border border-[#d0d8e8] hover:border-[#17337d] transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span className="text-[#07173d] font-medium text-sm">Computer Science & AI</span>
              </div>
            </Card>
            <Card className="p-4 border border-[#d0d8e8] hover:border-[#17337d] transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span className="text-[#07173d] font-medium text-sm">Business Administration (MBA)</span>
              </div>
            </Card>
            <Card className="p-4 border border-[#d0d8e8] hover:border-[#17337d] transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span className="text-[#07173d] font-medium text-sm">Engineering</span>
              </div>
            </Card>
            <Card className="p-4 border border-[#d0d8e8] hover:border-[#17337d] transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span className="text-[#07173d] font-medium text-sm">Data Science</span>
              </div>
            </Card>
            <Card className="p-4 border border-[#d0d8e8] hover:border-[#17337d] transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span className="text-[#07173d] font-medium text-sm">Nursing & Healthcare</span>
              </div>
            </Card>
            <Card className="p-4 border border-[#d0d8e8] hover:border-[#17337d] transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span className="text-[#07173d] font-medium text-sm">Finance & Banking</span>
              </div>
            </Card>
            <Card className="p-4 border border-[#d0d8e8] hover:border-[#17337d] transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span className="text-[#07173d] font-medium text-sm">Hospitality Management</span>
              </div>
            </Card>
            <Card className="p-4 border border-[#d0d8e8] hover:border-[#17337d] transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span className="text-[#07173d] font-medium text-sm">Supply Chain & Logistics</span>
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
                  <span className="font-semibold text-[#07173d] text-right max-w-[55%]">CAD 15,000 – 35,000/year</span>
                </li>
                <li className="flex justify-between items-center border-b border-gray-100 pb-3">
                  <span className="text-[#48608f]">Living Costs</span>
                  <span className="font-semibold text-[#07173d] text-right max-w-[55%]">CAD 12,000 – 18,000/year</span>
                </li>
                <li className="flex justify-between items-center">
                  <span className="text-[#48608f]">Scholarships</span>
                  <span className="font-semibold text-green-600 text-right max-w-[55%]">Yes — Many universities offer merit awards</span>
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
                    <p className="font-semibold text-[#07173d]">Student Permit (SDS/Regular)</p>
                    <p className="text-sm text-[#48608f]">Duration of course + 90 days</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-[#07173d]">Work Rights</p>
                    <p className="text-sm text-[#48608f]">20 hours/week during studies</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-[#07173d]">PGWP</p>
                    <p className="text-sm text-[#48608f]">Up to 3 years post-study work</p>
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
            <p className="text-xl text-[#48608f]">Common questions about studying in Canada</p>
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
            <h3 className="text-xl font-bold text-[#07173d] mb-2">Ready to study in Canada?</h3>
            <p className="text-sm text-[#48608f] leading-relaxed">
              Our counsellors specialise in Canada admissions. Get a personalised plan covering university selection, visa preparation, and scholarship opportunities.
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
            title={`Start Your Canada Education Journey`}
            subtitle="Get expert guidance on university selection, applications, and visa process"
          />
        </div>
      </section>

      <Footer />
    </div>
  );
}
