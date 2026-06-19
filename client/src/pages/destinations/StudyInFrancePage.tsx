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

export default function StudyInFrance() {
  const [, setLocation] = useLocation();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    { question: "Do I need to speak French to study in France?", answer: "Not always. Many grandes écoles and private universities offer full English-taught programmes. Public universities mostly teach in French, so B2 French level is recommended." },
    { question: "How affordable is studying in France vs UK?", answer: "Much more affordable. Public university fees are just €170–€450/year (vs £15,000+ in UK). Even private business schools (€10,000–€20,000) are cheaper than equivalent UK programmes." },
    { question: "What is the Eiffel Excellence Scholarship?", answer: "A prestigious French government scholarship covering tuition, monthly stipend (€1,181), accommodation, flights, and health insurance. Highly competitive but worth applying." },
    { question: "Can I stay in France and work after graduation?", answer: "Yes — the APS (Autorisation Provisoire de Séjour) allows graduates to stay 2 years to seek or begin work in France." }
  ];

  return (
    <div className="min-h-screen bg-brand-subtle">
      <Navigation />

      {/* Hero */}
      <section className="py-20 bg-gradient-to-r from-[#002395] via-[#002395] to-[#ED2939]">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block rounded-full bg-white/20 px-4 py-1.5 text-sm font-semibold text-white mb-4">
                🇫🇷 Art, Culture & World-Class Grandes Écoles
              </span>
              <h1 className="text-5xl font-bold text-white mb-6">Study in France</h1>
              <p className="text-xl text-blue-100 mb-8">France is home to some of Europe's most prestigious business and engineering schools. With affordable fees and a rich cultural heritage, France is an ideal destination for ambitious students.</p>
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
                    <p className="text-4xl font-bold text-white">3,500+</p>
                    <p className="text-blue-200 text-sm mt-1">Institutions</p>
                  </div>
                  <div className="text-center">
                    <p className="text-4xl font-bold text-white">€170–450</p>
                    <p className="text-blue-200 text-sm mt-1">Annual Tuition (Public)</p>
                  </div>
                  <div className="text-center">
                    <p className="text-4xl font-bold text-white">2 Years</p>
                    <p className="text-blue-200 text-sm mt-1">Post-Study Work</p>
                  </div>
                  <div className="text-center">
                    <p className="text-4xl font-bold text-white">964 hrs/year</p>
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
            <h2 className="text-4xl font-bold text-brand-ink mb-4">Why Study in France?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">Discover what makes France a top destination for international students</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="p-6 border-0 shadow-md hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">🏛️</div>
              <h3 className="text-xl font-bold text-brand-ink mb-2">Grandes Écoles</h3>
              <p className="text-muted-foreground">Unique to France — elite schools like HEC Paris, ESSEC, INSEAD for business and engineering</p>
            </Card>
            <Card className="p-6 border-0 shadow-md hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">💶</div>
              <h3 className="text-xl font-bold text-brand-ink mb-2">Very Affordable Fees</h3>
              <p className="text-muted-foreground">Public universities charge only €170–€450/year — some of the lowest in Europe</p>
            </Card>
            <Card className="p-6 border-0 shadow-md hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">🗼</div>
              <h3 className="text-xl font-bold text-brand-ink mb-2">Cultural Capital</h3>
              <p className="text-muted-foreground">Paris is the fashion, art, and cultural capital of the world</p>
            </Card>
            <Card className="p-6 border-0 shadow-md hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">🌍</div>
              <h3 className="text-xl font-bold text-brand-ink mb-2">Strong Global Network</h3>
              <p className="text-muted-foreground">French degrees are respected worldwide, especially in business, arts, and engineering</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Top Universities */}
      <section className="py-20 bg-brand-subtle">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-brand-ink mb-4">Top Universities in France</h2>
            <p className="text-xl text-muted-foreground">QS World University Rankings</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="p-6 border border-brand-hairline hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl font-bold text-brand-ink">#24</span>
                <MapPin className="w-5 h-5 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-bold text-brand-ink mb-1">Paris Sciences et Lettres</h3>
              <p className="text-sm text-muted-foreground">Paris</p>
            </Card>
            <Card className="p-6 border border-brand-hairline hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl font-bold text-brand-ink">#38</span>
                <MapPin className="w-5 h-5 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-bold text-brand-ink mb-1">Institut Polytechnique de Paris</h3>
              <p className="text-sm text-muted-foreground">Palaiseau</p>
            </Card>
            <Card className="p-6 border border-brand-hairline hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl font-bold text-brand-ink">#59</span>
                <MapPin className="w-5 h-5 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-bold text-brand-ink mb-1">Sorbonne University</h3>
              <p className="text-sm text-muted-foreground">Paris</p>
            </Card>
            <Card className="p-6 border border-brand-hairline hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl font-bold text-brand-ink">#76</span>
                <MapPin className="w-5 h-5 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-bold text-brand-ink mb-1">Université Paris-Saclay</h3>
              <p className="text-sm text-muted-foreground">Paris</p>
            </Card>
            <Card className="p-6 border border-brand-hairline hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl font-bold text-brand-ink">#27</span>
                <MapPin className="w-5 h-5 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-bold text-brand-ink mb-1">HEC Paris</h3>
              <p className="text-sm text-muted-foreground">Paris (Business)</p>
            </Card>
            <Card className="p-6 border border-brand-hairline hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl font-bold text-brand-ink">#1</span>
                <MapPin className="w-5 h-5 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-bold text-brand-ink mb-1">INSEAD</h3>
              <p className="text-sm text-muted-foreground">Fontainebleau (MBA)</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Popular Courses */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-brand-ink mb-4">Popular Courses</h2>
            <p className="text-xl text-muted-foreground">High-demand programmes in France</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="p-4 border border-brand-hairline hover:border-brand-blue-dark transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span className="text-brand-ink font-medium text-sm">Fashion & Luxury Management</span>
              </div>
            </Card>
            <Card className="p-4 border border-brand-hairline hover:border-brand-blue-dark transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span className="text-brand-ink font-medium text-sm">Business & MBA</span>
              </div>
            </Card>
            <Card className="p-4 border border-brand-hairline hover:border-brand-blue-dark transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span className="text-brand-ink font-medium text-sm">Engineering (Grandes Écoles)</span>
              </div>
            </Card>
            <Card className="p-4 border border-brand-hairline hover:border-brand-blue-dark transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span className="text-brand-ink font-medium text-sm">Culinary Arts & Hospitality</span>
              </div>
            </Card>
            <Card className="p-4 border border-brand-hairline hover:border-brand-blue-dark transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span className="text-brand-ink font-medium text-sm">International Relations</span>
              </div>
            </Card>
            <Card className="p-4 border border-brand-hairline hover:border-brand-blue-dark transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span className="text-brand-ink font-medium text-sm">Fine Arts & Design</span>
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
                <span className="text-brand-ink font-medium text-sm">Aerospace Engineering</span>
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
                  <span className="font-semibold text-brand-ink text-right max-w-[55%]">€170 – €450/year (Public) | €8,000–€20,000 (Private/Grandes Écoles)</span>
                </li>
                <li className="flex justify-between items-center border-b border-gray-100 pb-3">
                  <span className="text-muted-foreground">Living Costs</span>
                  <span className="font-semibold text-brand-ink text-right max-w-[55%]">€10,000 – €16,000/year</span>
                </li>
                <li className="flex justify-between items-center">
                  <span className="text-muted-foreground">Scholarships</span>
                  <span className="font-semibold text-green-600 text-right max-w-[55%]">Yes — Eiffel Excellence Scholarship + Campus France grants</span>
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
                    <p className="font-semibold text-brand-ink">Long-Stay Student Visa (VLS-TS)</p>
                    <p className="text-sm text-muted-foreground">Up to 1 year, renewable</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-brand-ink">Work Rights</p>
                    <p className="text-sm text-muted-foreground">964 hours per year (~20 hrs/week)</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-brand-ink">Post-Study</p>
                    <p className="text-sm text-muted-foreground">2-year APS (temporary residence) after graduation</p>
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
            <p className="text-xl text-muted-foreground">Common questions about studying in France</p>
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
            <h3 className="text-xl font-bold text-brand-ink mb-2">Ready to study in France?</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Our counsellors specialise in France admissions. Get a personalised plan covering university selection, visa preparation, and scholarship opportunities.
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
            title={`Start Your France Education Journey`}
            subtitle="Get expert guidance on university selection, applications, and visa process"
          />
        </div>
      </section>

      <Footer />
    </div>
  );
}
