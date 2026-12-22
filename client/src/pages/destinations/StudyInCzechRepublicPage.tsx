import Navigation from "@/components/navigation/Navigation";
import Footer from "@/components/layout/Footer";
import StudentEnquiryForm from "@/components/shared/StudentEnquiryForm";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { CheckCircle2, GraduationCap, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@shared/nawinsConfig";
import { useState } from "react";

export default function StudyInCzechRepublicPage() {
  const [, setLocation] = useLocation();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      question: "Are programmes in the Czech Republic taught in English?",
      answer:
        "Yes. Major Czech public and private universities offer English-taught Bachelor's, Master's, and medical programmes in Engineering, Computer Science, Business, and Medicine.",
    },
    {
      question: "What are the indicative tuition and living costs?",
      answer:
        "English-taught programmes typically range around €3,000–€12,000 per year depending on the university and field, while monthly student living costs in Prague or Brno are generally lower than Western Europe.",
    },
    {
      question: "What are the main intakes for the Czech Republic?",
      answer:
        "The primary intake is September (Winter semester), with a secondary intake in February (Summer semester) for select programmes.",
    },
    {
      question: "Do Indian students need a student visa?",
      answer:
        "Yes. Non-EU students apply for a Czech Long-Term Visa / Residence Permit for Study Purposes with an official university acceptance letter, accommodation proof, and financial funds.",
    },
  ];

  return (
    <div className="min-h-screen bg-brand-subtle pb-16 md:pb-0">
      <Navigation />

      <section className="relative overflow-hidden py-16 sm:py-20 brand-hero text-white">
        <div className="container relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <span className="inline-block rounded-full bg-white/10 border border-white/15 px-4 py-1.5 text-xs font-semibold text-[#FAF8F5] mb-4">
              🇨🇿 Central Europe · Engineering, IT &amp; Medicine
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-[-0.025em] text-white mb-5">
              Study in the Czech Republic
            </h1>
            <p className="text-base sm:text-lg text-[#FAF8F5]/85 mb-7 leading-relaxed">
              Study at historic Central European universities offering internationally recognised English-taught degrees in Engineering, Computer Science, Business, and Medicine with reasonable living costs.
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

      <section className="py-14 bg-white border-b border-brand-hairline">
        <div className="container max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-8">
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-primary mb-3">Why Consider the Czech Republic?</h2>
              <ul className="space-y-2.5 text-sm text-muted-foreground">
                {[
                  "Recognised European degrees in Engineering, AI, Business, and Medicine",
                  "English-taught programmes with competitive tuition compared to Western Europe",
                  "Central European location in Prague, Brno, and Ostrava",
                  "Structured visa documentation and pre-departure support from Nawins Education",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="text-lg font-bold text-primary flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-accent" /> Frequently Asked Questions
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

      <Footer />
    </div>
  );
}
