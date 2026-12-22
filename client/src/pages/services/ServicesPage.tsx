import Navigation from "@/components/navigation/Navigation";
import Footer from "@/components/layout/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import {
  MessageSquare, BookOpen, FileText, Globe, Award,
  GraduationCap, MapPin, Users, CheckCircle, ArrowRight,
  Clock, Target, Laptop, BadgeCheck
} from "lucide-react";

const services = [
  {
    icon: MessageSquare,
    title: "Free Student Counseling",
    tagline: "Start your journey with expert, personalised guidance — at no cost.",
    desc: "Our senior counselors assess your academic background, English proficiency, financial capacity, and career goals to create a tailored study abroad roadmap. Whether you're a school leaver or a working professional, our counseling sessions cover everything from destination selection to realistic university shortlisting.",
    details: [
      "One-on-one sessions with senior counselors",
      "Academic profile evaluation and gap analysis",
      "Destination and intake planning",
      "Budget and financial planning guidance",
      "Course suitability and career alignment",
      "Ongoing support throughout your entire journey",
    ],
    color: "from-[#108184] to-[#0C3752]",
    bg: "bg-brand-subtle",
    iconColor: "text-accent",
  },
  {
    icon: BookOpen,
    title: "Course & University Selection",
    tagline: "Find the perfect university and programme to match your ambitions.",
    desc: "With access to over 10 active UK university partnerships and a growing international network, we match your profile to the institutions most likely to accept and support you. We compare tuition fees, rankings, entry requirements, student support services, and post-study work opportunities — so you make an informed decision.",
    details: [
      "Shortlisting from 10+ partner UK universities",
      "Course comparison: tuition, duration, rankings",
      "Entry requirement verification",
      "January, May, and September intake planning",
      "Pathway programme identification if needed",
      "University webinar and open day coordination",
    ],
    color: "from-[#108184] to-[#0C3752]",
    bg: "bg-primary",
    iconColor: "text-[#FAF8F5]",
  },
  {
    icon: FileText,
    title: "Application & SOP Support",
    tagline: "Professional document preparation that maximises your acceptance chances.",
    desc: "A strong application is more than filling forms — it tells your story. Our team crafts compelling Statements of Purpose (SOPs), reviews recommendation letters, verifies transcripts and certificates, and submits your application directly through our trusted partner network. We track every application in real time.",
    details: [
      "Statement of Purpose (SOP) drafting and editing",
      "Letter of Recommendation guidance",
      "Academic transcript verification",
      "Personal statement and CV preparation",
      "Application submission via our partner application portal",
      "Real-time application status tracking",
    ],
    color: "from-[#108184] to-[#0C3752]",
    bg: "bg-brand-subtle",
    iconColor: "text-accent",
  },
  {
    icon: Globe,
    title: "UK Visa Guidance & CAS Processing",
    tagline: "Navigate the UK visa process with confidence — we handle the complexity.",
    desc: "Our visa team has a 98% UK Student Visa success rate. We guide you through every step of the UKVI process — from CAS Shield registration to financial document preparation, biometric appointment booking, and interview coaching. We coordinate directly with your university to ensure your CAS is issued correctly and on time.",
    details: [
      "UK Student Visa (Tier 4) application management",
      "CAS Shield portal registration and tracking",
      "Financial evidence preparation and review",
      "UKVI interview preparation and mock sessions",
      "Biometric appointment assistance",
      "Visa tracking until decision received",
    ],
    color: "from-[#108184] to-[#0C3752]",
    bg: "bg-primary",
    iconColor: "text-[#FAF8F5]",
  },
  {
    icon: Award,
    title: "Scholarship & Funding Assistance",
    tagline: "Reduce your financial burden with scholarship identification and applications.",
    desc: "Many of our partner universities offer merit-based and needs-based scholarships for international students. Our team identifies scholarships you qualify for and helps you prepare strong applications. We also assist with education loan applications through our banking partner HDFC Credila.",
    details: [
      "University scholarship identification",
      "Merit-based and needs-based award applications",
      "HDFC Credila education loan coordination",
      "Fee waiver and bursary applications",
      "Scholarship eligibility assessment",
      "Application essay and documentation support",
    ],
    color: "from-[#108184] to-[#0C3752]",
    bg: "bg-brand-subtle",
    iconColor: "text-accent",
  },
  {
    icon: GraduationCap,
    title: "Language Test Preparation",
    tagline: "Achieve the score you need with targeted IELTS and TOEFL coaching.",
    desc: "English proficiency is a key requirement for most international universities. Our test preparation guidance covers IELTS, TOEFL, and Duolingo English Test — with study strategies, practice material, and coaching on band-improving techniques for listening, reading, writing, and speaking.",
    details: [
      "IELTS Academic and General Training coaching",
      "TOEFL iBT preparation guidance",
      "Duolingo English Test (DET) preparation",
      "Band score improvement strategies",
      "Mock test practice and feedback",
      "Speaking and writing module intensive support",
    ],
    color: "from-[#108184] to-[#0C3752]",
    bg: "bg-primary",
    iconColor: "text-[#FAF8F5]",
  },
  {
    icon: MapPin,
    title: "Pre-Departure Orientation",
    tagline: "Everything you need to know before you board the flight.",
    desc: "Leaving for an international university is a life-changing event. Our pre-departure orientation covers practical essentials — accommodation options, travel insurance, UK bank account setup, student registration at the university, and what to expect during your first few weeks. We make sure you arrive prepared.",
    details: [
      "Accommodation guidance and housing options",
      "Travel and student insurance advice",
      "UK bank account setup assistance",
      "Student registration and induction preparation",
      "Packing checklist and essential documentation",
      "24/7 contact for post-arrival questions",
    ],
    color: "from-[#108184] to-[#0C3752]",
    bg: "bg-brand-subtle",
    iconColor: "text-accent",
  },
  {
    icon: Users,
    title: "NRI & Overseas Indian Student Services",
    tagline: "Specialised support for Non-Resident Indians seeking UK education.",
    desc: "Non-Resident Indians face unique considerations when applying to UK universities — from overseas academic credential recognition to financial arrangements across multiple countries. Our NRI counseling service addresses these specific needs with tailored guidance.",
    details: [
      "Overseas academic credential verification",
      "NRI-specific scholarship identification",
      "Cross-border financial document coordination",
      "Dual-country visa and travel guidance",
      "UK university NRI admissions support",
      "Dedicated NRI counselor availability",
    ],
    color: "from-[#108184] to-[#0C3752]",
    bg: "bg-primary",
    iconColor: "text-[#FAF8F5]",
  },
];

const examDetails = [
  {
    name: "IELTS",
    fullName: "International English Language Testing System",
    scoreRange: "0 – 9 Band Score",
    duration: "2 hrs 45 min",
    sections: ["Listening — 30 min", "Reading — 60 min", "Writing — 60 min", "Speaking — 11–14 min"],
    validity: "2 years",
    deliveryMode: "Paper-based, Computer-delivered, or IELTS Online",
    typicalRequirement: "Band 6.0 – 7.0 for most UK universities",
    bestFor: "UK, Ireland, Australia & Canada visa applications",
    color: "from-[#108184] to-[#0C3752]",
    bg: "bg-brand-subtle",
    iconColor: "text-accent",
  },
  {
    name: "TOEFL iBT",
    fullName: "Test of English as a Foreign Language",
    scoreRange: "0 – 120 points",
    duration: "Approx. 2 hours",
    sections: ["Reading", "Listening", "Speaking", "Writing"],
    validity: "2 years",
    deliveryMode: "TOEFL Home Edition or test centre — fully computer-based",
    typicalRequirement: "80 – 100 points for most UK & US universities",
    bestFor: "USA, Canada & globally recognised institutions",
    color: "from-[#108184] to-[#0C3752]",
    bg: "bg-primary",
    iconColor: "text-[#FAF8F5]",
  },
  {
    name: "Duolingo English Test",
    fullName: "Duolingo English Test (DET)",
    scoreRange: "10 – 160 points",
    duration: "Approx. 1 hour",
    sections: ["Adaptive Literacy", "Comprehension", "Conversation", "Production"],
    validity: "2 years",
    deliveryMode: "Fully online & at-home, online proctored — results in ~48 hours",
    typicalRequirement: "100 – 120 points, accepted by 100+ UK universities",
    bestFor: "Fast turnaround, budget-friendly, remote-first applicants",
    color: "from-[#108184] to-[#0C3752]",
    bg: "bg-brand-subtle",
    iconColor: "text-accent",
  },
];

export default function Services() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      <section className="relative overflow-hidden py-24 brand-hero">
        <div className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#108184]/15 blur-3xl" />
        <div className="container relative z-10">
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-8 bg-[#7EDAD6]" />
            <span className="text-xs font-medium tracking-[0.16em] uppercase text-[#7EDAD6]">
              Education Consultancy
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-normal tracking-[-0.025em] text-white mb-5 max-w-3xl">
            Comprehensive Support for Your Study Abroad Journey
          </h1>
          <p className="text-base sm:text-lg text-[#FAF8F5]/80 max-w-2xl">
            Structured counsel across university shortlisting, SOP editing, scholarships, CAS compliance, and arrival readiness.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button
              onClick={() => setLocation("/book-consultation")}
              className="brand-cta rounded-full px-8 py-6 font-semibold text-white cursor-pointer"
            >
              Book a free consultation
            </Button>
            <Button
              onClick={() => setLocation("/destinations")}
              variant="outline"
              className="rounded-full border-white/25 bg-transparent text-white hover:bg-white/10 px-8 py-6 cursor-pointer"
            >
              Explore Destinations
            </Button>
          </div>
        </div>
      </section>

      <section className="py-24 bg-brand-canvas">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((service, idx) => (
              <Card key={idx} className="brand-card p-8 rounded-2xl">
                <div className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${service.bg} mb-5`}>
                  <service.icon className={`w-6 h-6 ${service.iconColor}`} />
                </div>
                <h2 className="text-2xl font-normal tracking-[-0.015em] text-brand-ink mb-1">{service.title}</h2>
                <p className="text-sm font-semibold mb-3 text-accent">
                  {service.tagline}
                </p>
                <p className="text-muted-foreground mb-5 text-sm leading-relaxed">{service.desc}</p>
                <ul className="space-y-2">
                  {service.details.map((d, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-brand-ink/85">{d}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Exam Details Section */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="text-center mb-14">
            <span className="inline-block rounded-full bg-brand-subtle border border-brand-hairline px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-accent mb-4">
              Language Test Preparation
            </span>
            <h2 className="text-3xl sm:text-4xl font-normal tracking-[-0.02em] text-brand-ink mb-3">IELTS, TOEFL & Duolingo — Know Your Options</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-center">
              Every university and visa route accepts a different mix of English tests. Here's exactly what each one involves, so you can choose the right test for your timeline and budget.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {examDetails.map((exam) => (
              <Card key={exam.name} className="p-7 border border-brand-hairline bg-white hover:shadow-xl transition-all flex flex-col">
                <div className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${exam.bg} mb-4`}>
                  <BadgeCheck className={`w-6 h-6 ${exam.iconColor}`} />
                </div>
                <h3 className="text-xl font-bold text-brand-ink mb-1">{exam.name}</h3>
                <p className="text-xs font-semibold mb-5 text-accent">
                  {exam.fullName}
                </p>

                <div className="space-y-4 text-sm flex-1">
                  <div className="flex items-start gap-3">
                    <Target className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-brand-ink">Score Range</p>
                      <p className="text-muted-foreground">{exam.scoreRange}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-brand-ink">Test Duration</p>
                      <p className="text-muted-foreground">{exam.duration}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <FileText className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-brand-ink mb-1">Test Sections</p>
                      <ul className="text-muted-foreground space-y-0.5">
                        {exam.sections.map((s) => (
                          <li key={s}>• {s}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Laptop className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-brand-ink">Delivery Mode</p>
                      <p className="text-muted-foreground">{exam.deliveryMode}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Award className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-brand-ink">Validity</p>
                      <p className="text-muted-foreground">{exam.validity}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-5 border-t border-brand-hairline">
                  <p className="text-xs font-semibold text-accent mb-1">Typical Requirement</p>
                  <p className="text-sm text-brand-ink/85 mb-3">{exam.typicalRequirement}</p>
                  <p className="text-xs font-semibold text-accent mb-1">Best For</p>
                  <p className="text-sm text-brand-ink/85">{exam.bestFor}</p>
                </div>
              </Card>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Button
              onClick={() => setLocation("/book-consultation")}
              className="rounded-full bg-accent hover:bg-[#0C6B6E] px-8 py-3 font-semibold text-white"
            >
              Book a Free Test Prep Consultation
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { val: "180+", label: "Students Guided" },
              { val: "50+", label: "Partner Universities" },
              { val: "98%", label: "Visa Success Rate" },
              { val: "2023", label: "Established" },
            ].map((s) => (
              <div key={s.label} className="rounded-2xl bg-brand-subtle p-6 border border-brand-hairline">
                <p className="text-3xl font-bold text-primary mb-1">{s.val}</p>
                <p className="text-sm text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 brand-hero">
        <div className="container text-center">
          <h2 className="text-3xl sm:text-4xl font-normal tracking-[-0.02em] text-white mb-4">Ready to Begin?</h2>
          <p className="text-[#FAF8F5]/85 mb-8 max-w-xl mx-auto text-center">
            Book your free consultation today and let us map out your personalised study abroad journey.
          </p>
          <Button
            size="lg"
            onClick={() => setLocation("/book-consultation")}
            className="brand-cta rounded-full text-white font-semibold px-10 cursor-pointer"
          >
            Book a free consultation
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
