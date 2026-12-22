import Navigation from "@/components/navigation/Navigation";
import Footer from "@/components/layout/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { GraduationCap, MapPin, Clock, DollarSign, CheckCircle, Star, Briefcase, Globe } from "lucide-react";
import CTASection from "@/components/CTASection";
import { useState } from "react";

const QUICK_LINKS = [
  { label: "Scholarships", href: "/scholarships" },
  { label: "Visa Guidance", href: "/visa-guidance" },
  { label: "Student Essentials", href: "/student-essentials" },
];

export default function StudyInUK() {
  const [, setLocation] = useLocation();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    {
      question: "What are the entry requirements for UK universities?",
      answer: "Most UK universities require a bachelor's degree with good grades (typically 60%+ for top universities), English proficiency (IELTS 6.0-7.0), and relevant work experience for MBA programs. Specific requirements vary by university and course."
    },
    {
      question: "How much does it cost to study in the UK?",
      answer: "Tuition fees range from £15,000 to £40,000 per year depending on the university and course. Living costs are approximately £12,000-£18,000 per year outside London, and £15,000-£20,000 in London."
    },
    {
      question: "Can I work while studying in the UK?",
      answer: "Yes, international students can work up to 20 hours per week during term time and full-time during holidays. The Graduate Route visa allows you to stay and work for 2 years (3 years for PhD graduates) after completing your studies."
    },
    {
      question: "What is the Graduate Route visa?",
      answer: "The Graduate Route allows international students who have completed a degree at a UK university to stay and work in the UK for up to 2 years (or 3 years for PhD graduates). This is a great opportunity to gain international work experience."
    },
  ];

  const topUniversities = [
    { name: "University of Oxford", ranking: 1, location: "Oxford" },
    { name: "University of Cambridge", ranking: 2, location: "Cambridge" },
    { name: "Imperial College London", ranking: 6, location: "London" },
    { name: "UCL (University College London)", ranking: 9, location: "London" },
    { name: "University of Edinburgh", ranking: 22, location: "Edinburgh" },
    { name: "University of Manchester", ranking: 27, location: "Manchester" },
  ];

  const nawinsPartnerUniversities = [
    { name: "University of Greenwich", location: "London" },
    { name: "University of East London", location: "London" },
    { name: "University of Roehampton", location: "London" },
    { name: "Ulster University London", location: "London" },
    { name: "University of the West of Scotland", location: "London" },
    { name: "The University of Law", location: "London / Multiple" },
    { name: "University of Chester", location: "Chester" },
    { name: "University of Wolverhampton", location: "Wolverhampton" },
    { name: "University of Portsmouth", location: "Portsmouth" },
    { name: "Regent College London", location: "London" },
  ];

  const popularCourses = [
    "Business & Management",
    "Computer Science & IT",
    "Engineering",
    "Finance & Accounting",
    "Data Science & Analytics",
    "Medicine & Healthcare",
    "Law",
    "Marketing",
  ];

  return (
    <div className="min-h-screen bg-brand-subtle">
      <Navigation />

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 brand-hero">
        <div className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#108184]/20 blur-3xl" />
        <div className="container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full brand-glass-dark px-4 py-2 text-sm font-semibold text-[#7EDAD6] mb-4">
                <Star className="w-4 h-4 text-[#7EDAD6]" />
                World-Class Education
              </span>
              <h1 className="text-4xl sm:text-5xl font-normal tracking-[-0.025em] text-white mb-6">
                Study in the United Kingdom
              </h1>
              <p className="text-xl text-[#FAF8F5]/85 mb-8">
                Experience education at some of the world's most prestigious universities. The UK offers globally recognized degrees, rich cultural heritage, and excellent career opportunities.
              </p>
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
                  className="border-white/30 bg-white/10 text-white hover:bg-white/20 rounded-full px-8 py-3 cursor-pointer"
                >
                  Free Assessment
                </Button>
              </div>
            </div>
            <div className="hidden lg:block">
              <Card className="brand-glass-dark p-8">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <p className="text-4xl sm:text-5xl font-normal tracking-[-0.025em] text-white">183</p>
                    <p className="text-[#FAF8F5]/80">Universities</p>
                  </div>
                  <div className="text-center">
                    <p className="text-4xl sm:text-5xl font-normal tracking-[-0.025em] text-white">4</p>
                    <p className="text-[#FAF8F5]/80">In Top 10 Global</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl sm:text-3xl font-normal tracking-[-0.025em] text-white">1 Year</p>
                    <p className="text-[#FAF8F5]/80 text-xs mt-1">Taught Master's Duration</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl sm:text-3xl font-normal tracking-[-0.025em] text-white">18 Months</p>
                    <p className="text-[#FAF8F5]/80 text-xs mt-1">Graduate Visa (from Jan 2027)*</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Why UK Section */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-normal tracking-[-0.02em] text-brand-ink mb-4">Why Study in the UK?</h2>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto text-center">
              The UK is home to some of the world's oldest and most prestigious universities
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: GraduationCap, title: "World-Class Education", desc: "Globally recognized degrees from top-ranked universities" },
              { icon: Clock, title: "Shorter Duration", desc: "Complete your Master's in just 1 year" },
              { icon: Briefcase, title: "Work Opportunities", desc: "Work 20 hours/week during studies, 2 years post-study" },
              { icon: Globe, title: "Multicultural Environment", desc: "Join international students from around the world" },
            ].map((item, idx) => (
              <Card key={idx} className="p-6 border border-brand-hairline shadow-md hover:shadow-lg transition-shadow">
                <item.icon className="w-12 h-12 text-accent mb-4" />
                <h3 className="text-xl font-bold text-brand-ink mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Top Universities */}
      <section className="py-20 bg-brand-subtle">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-normal tracking-[-0.02em] text-brand-ink mb-4">Top UK Universities</h2>
            <p className="text-xl text-muted-foreground">Study at world-renowned institutions</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {topUniversities.map((uni, idx) => (
              <Card key={idx} className="p-6 border border-brand-hairline hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-3xl font-bold text-accent">#{uni.ranking}</span>
                  <MapPin className="w-5 h-5 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-bold text-brand-ink mb-2">{uni.name}</h3>
                <p className="text-sm text-muted-foreground">{uni.location}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Courses */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-normal tracking-[-0.02em] text-brand-ink mb-4">Popular Courses</h2>
            <p className="text-xl text-muted-foreground">Explore in-demand programs in the UK</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {popularCourses.map((course, idx) => (
              <Card key={idx} className="p-4 border border-brand-hairline hover:border-accent transition-colors cursor-pointer">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent" />
                  <span className="text-brand-ink font-medium">{course}</span>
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
            <Card className="p-8 border border-brand-hairline shadow-md">
              <div className="flex items-center gap-4 mb-6">
                <DollarSign className="w-12 h-12 text-accent" />
                <h2 className="text-2xl font-bold text-brand-ink">Costs & Funding</h2>
              </div>
              <ul className="space-y-4">
                <li className="flex justify-between">
                  <span className="text-muted-foreground">Tuition Fees</span>
                  <span className="font-semibold text-brand-ink">£15,000 - £40,000/year</span>
                </li>
                <li className="flex justify-between">
                  <span className="text-muted-foreground">Living Costs</span>
                  <span className="font-semibold text-brand-ink">£12,000 - £18,000/year</span>
                </li>
                <li className="flex justify-between">
                  <span className="text-muted-foreground">Scholarships Available</span>
                  <span className="font-semibold text-accent">Yes - Multiple Options</span>
                </li>
              </ul>
            </Card>

            <Card className="p-8 border border-brand-hairline shadow-md">
              <div className="flex items-center gap-4 mb-6">
                <MapPin className="w-12 h-12 text-accent" />
                <h2 className="text-2xl font-bold text-brand-ink">Visa Information</h2>
              </div>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-accent mt-1" />
                  <div>
                    <p className="font-semibold text-brand-ink">Student Visa (Tier 4)</p>
                    <p className="text-sm text-muted-foreground">Valid for duration of course</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-accent mt-1" />
                  <div>
                    <p className="font-semibold text-brand-ink">Work Rights</p>
                    <p className="text-sm text-muted-foreground">20 hours/week during term</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-accent mt-1" />
                  <div>
                    <p className="font-semibold text-brand-ink">Graduate Route</p>
                    <p className="text-sm text-muted-foreground">2 years post-study work visa</p>
                  </div>
                </li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="container max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-normal tracking-[-0.02em] text-brand-ink mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-muted-foreground">Get answers to common questions about studying in the UK</p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <Card key={idx} className="border-0 shadow-md">
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full p-6 text-left flex items-center justify-between"
                >
                  <span className="font-semibold text-brand-ink pr-8">{faq.question}</span>
                  <span className={`transform transition-transform ${openFaq === idx ? 'rotate-180' : ''}`}>
                    ▼
                  </span>
                </button>
                {openFaq === idx && (
                  <div className="px-6 pb-6">
                    <p className="text-muted-foreground">{faq.answer}</p>
                  </div>
                )}
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Quick resources */}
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
            <h3 className="text-xl font-bold text-brand-ink mb-2">Next steps</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Use scholarships page to find funding options, then follow visa guidance to prepare documents. If you're ready,
              book a free consultation so we can verify your exact requirements.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Button onClick={() => setLocation("/book-consultation")} className="brand-cta text-white rounded-full px-6 cursor-pointer">
                Book a free consultation
              </Button>
              <Button
                variant="outline"
                onClick={() => setLocation("/free-assessment")}
                className="border-brand-hairline text-brand-ink hover:bg-brand-subtle rounded-full px-6"
              >
                Free Assessment
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-brand-subtle">
        <div className="container">
          <CTASection
            title="Start Your UK Education Journey"
            subtitle="Get expert guidance on university selection, applications, and visa process"
          />
        </div>
      </section>


      <Footer />
    </div>
  );
}