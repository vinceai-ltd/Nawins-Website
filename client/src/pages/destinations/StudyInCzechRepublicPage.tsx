import Navigation from "@/components/navigation/Navigation";
import Footer from "@/components/layout/Footer";
import StudentEnquiryForm from "@/components/shared/StudentEnquiryForm";
import CTASection from "@/components/CTASection";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import {
  CheckCircle2,
  GraduationCap,
  MessageCircle,
  ExternalLink,
  ShieldCheck,
  Briefcase,
  Globe,
  Clock,
} from "lucide-react";
import { buildWhatsAppUrl } from "@shared/nawinsConfig";
import { VISA_POLICIES } from "@shared/visaGuidance";
import { useState } from "react";

export default function StudyInCzechRepublicPage() {
  const [, setLocation] = useLocation();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const visa = VISA_POLICIES["czech-republic"];

  const faqs = [
    {
      question: "Are programmes in the Czech Republic taught in English?",
      answer:
        "Yes. Leading Czech public and private universities in Prague, Brno, and Ostrava offer English-taught Bachelor's, Master's, and medical programmes in Engineering, Computer Science, Business, and Medicine.",
    },
    {
      question: "What are the indicative tuition and living costs?",
      answer:
        "English-taught programmes typically range from €3,000 to €12,000 per year depending on the university and field, while student living expenses in Prague or Brno are generally lower than Western Europe.",
    },
    {
      question: "What are the main intakes for the Czech Republic?",
      answer:
        "The primary intake is September (Winter semester), with a secondary intake in February (Summer semester) for select programmes. Applications typically close 4–6 months prior to allow visa processing.",
    },
    {
      question: "Do Indian students need a student visa?",
      answer:
        "Yes. Non-EU students apply for a Czech Long-Term Visa or Residence Permit for Study Purposes with an official university acceptance letter, apostilled academic records, accommodation proof, and sufficient financial funds.",
    },
  ];

  return (
    <div className="min-h-screen bg-brand-subtle pb-16 md:pb-0">
      <Navigation />

      <section className="relative overflow-hidden py-16 sm:py-20 brand-hero text-white">
        <div className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#108184]/20 blur-3xl" />
        <div className="container relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <span className="inline-block rounded-full bg-white/10 border border-white/15 px-4 py-1.5 text-xs font-semibold text-[#FAF8F5] mb-4">
              🇨🇿 Central Europe · Engineering, IT &amp; Medicine
            </span>
            <h1 className="text-4xl sm:text-5xl font-normal tracking-[-0.025em] text-white mb-5">
              Study in the Czech Republic
            </h1>
            <p className="text-base sm:text-lg text-[#FAF8F5]/85 mb-7 leading-relaxed">
              Study at historic Central European universities offering internationally recognised English-taught degrees in Engineering, Computer Science, Business, and Medicine with reasonable living costs and Schengen access.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button
                onClick={() => setLocation("/free-assessment")}
                className="brand-cta text-white rounded-full px-7 py-5 font-bold text-sm cursor-pointer"
              >
                Get My Free Assessment
              </Button>
              <a
                href={buildWhatsAppUrl({ office: "india", destination: "Czech Republic" })}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white hover:bg-white/20"
              >
                <MessageCircle className="w-4 h-4 text-[#7EDAD6]" /> Chat on WhatsApp
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-white/15 bg-[#0C3752]/75 backdrop-blur-md p-7 text-white space-y-4">
            <h2 className="text-lg font-bold text-[#7EDAD6]">Key Overview</h2>
            <div className="grid grid-cols-2 gap-4 text-xs">
              <div className="rounded-xl bg-white/10 p-4">
                <p className="text-white/75">Main Intakes</p>
                <p className="text-sm font-bold mt-1 text-white">September &amp; February</p>
              </div>
              <div className="rounded-xl bg-white/10 p-4">
                <p className="text-white/75">Indicative Tuition</p>
                <p className="text-sm font-bold mt-1 text-white">€3,000 – €12,000 / yr</p>
              </div>
              <div className="rounded-xl bg-white/10 p-4">
                <p className="text-white/75">Popular Fields</p>
                <p className="text-sm font-bold mt-1 text-white">IT, Engineering, MBBS, Business</p>
              </div>
              <div className="rounded-xl bg-white/10 p-4">
                <p className="text-white/75">Mobility</p>
                <p className="text-sm font-bold mt-1 text-white">Schengen Area Access</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white border-b border-brand-hairline">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-normal tracking-[-0.02em] text-brand-ink mb-3">
              Why Study in the Czech Republic?
            </h2>
            <p className="text-base text-muted-foreground max-w-2xl mx-auto">
              A strong Central European destination for technical, medical, and business education in English.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                num: "01",
                title: "Affordable EU Tuition",
                desc: "Competitive tuition for English-taught degrees compared to Western Europe.",
              },
              {
                num: "02",
                title: "Strong STEM & Medicine",
                desc: "Established engineering, computer science, and medical faculties in Prague & Brno.",
              },
              {
                num: "03",
                title: "Lower Living Costs",
                desc: "Reasonable student accommodation, public transit, and living expenses.",
              },
              {
                num: "04",
                title: "Schengen Mobility",
                desc: "Reside in Central Europe with Schengen travel access and post-study job search options.",
              },
            ].map((item) => (
              <Card key={item.num} className="brand-card rounded-2xl p-6">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-brand-hairline bg-brand-canvas font-serif text-sm font-medium text-accent mb-4">
                  {item.num}
                </div>
                <h3 className="font-serif text-lg font-medium text-brand-ink mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-brand-subtle border-b border-brand-hairline">
        <div className="container max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="p-7 bg-white border border-brand-hairline rounded-2xl">
            <h2 className="text-2xl font-bold text-primary mb-4 flex items-center gap-2">
              <GraduationCap className="w-6 h-6 text-accent" /> Notable Universities (Application Guidance)
            </h2>
            <p className="text-xs text-muted-foreground mb-4">
              Nawins Education provides general application, documentation, and visa guidance for accredited Czech universities:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              {[
                { name: "Charles University (Prague)", focus: "Medicine, Sciences & Humanities" },
                { name: "Czech Technical University (CTU)", focus: "Engineering, AI & Architecture" },
                { name: "Masaryk University (Brno)", focus: "IT, Medicine & Social Sciences" },
                { name: "Brno University of Technology", focus: "Mechanical, Electrical & CS" },
              ].map((u) => (
                <div key={u.name} className="rounded-xl border border-brand-hairline bg-brand-subtle p-4">
                  <p className="font-bold text-primary">{u.name}</p>
                  <p className="text-xs text-muted-foreground mt-1">{u.focus}</p>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-7 bg-white border border-brand-hairline rounded-2xl">
            <h2 className="text-2xl font-bold text-primary mb-4 flex items-center gap-2">
              <ShieldCheck className="w-6 h-6 text-accent" /> {visa.visaName}
            </h2>
            <p className="inline-block rounded-full bg-accent/10 text-accent text-xs font-semibold px-3 py-1 mb-3">
              {visa.postStudyWorkBadge}
            </p>
            <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{visa.postStudyWorkSummary}</p>
            <ul className="space-y-2 text-xs text-muted-foreground mb-4">
              {visa.keyRequirements.map((req) => (
                <li key={req} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                  <span>{req}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-brand-hairline text-xs">
              <a
                href={visa.officialSourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-accent hover:underline"
              >
                {visa.officialSourceLabel} <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <span className="text-muted-foreground">Reviewed {visa.lastReviewed}</span>
            </div>
          </Card>
        </div>
      </section>

      <section className="py-16 bg-white border-b border-brand-hairline">
        <div className="container max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-8">
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-primary mb-3">Entry Requirements &amp; Timeline</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="rounded-xl border border-brand-hairline bg-brand-subtle p-4 flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-primary">Academic &amp; English</p>
                    <p className="text-muted-foreground mt-1">60%+ in 12th/Bachelor's · IELTS 6.0–6.5 or university entrance/interview</p>
                  </div>
                </div>
                <div className="rounded-xl border border-brand-hairline bg-brand-subtle p-4 flex items-start gap-2.5">
                  <Briefcase className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-primary">Apostille &amp; Nostrifikace</p>
                    <p className="text-muted-foreground mt-1">Degree recognition &amp; apostilled transcripts required for Czech visa filing</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-lg font-bold text-primary flex items-center gap-2">
                <Globe className="w-5 h-5 text-accent" /> Frequently Asked Questions
              </h3>
              {faqs.map((f, idx) => (
                <div key={f.question} className="rounded-xl border border-brand-hairline bg-[#F7F9FB] p-4">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    className="w-full text-left text-sm font-bold text-primary cursor-pointer"
                  >
                    {f.question}
                  </button>
                  {openFaq === idx && (
                    <p className="text-xs text-muted-foreground mt-2 leading-relaxed">{f.answer}</p>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-brand-hairline bg-[#F7F9FB] p-6 sm:p-8 shadow-sm h-fit">
            <StudentEnquiryForm
              leadSource="Destination — Czech Republic"
              defaultDestination="Czech Republic"
              whatsappContext="destination"
              title="Check Your Czech Republic Eligibility"
              subtitle="Get university options, fee estimates, and visa checklist."
            />
          </div>
        </div>
      </section>

      <section className="py-16 bg-brand-subtle">
        <div className="container">
          <CTASection
            title="Plan your Czech Republic application"
            subtitle="Get guidance on English-taught programmes, apostille steps, and Czech student visa preparation."
          />
        </div>
      </section>

      <Footer />
    </div>
  );
}
