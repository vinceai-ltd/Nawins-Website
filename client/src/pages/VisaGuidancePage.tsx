import Navigation from "@/components/navigation/Navigation";
import Footer from "@/components/layout/Footer";
import CTASection from "@/components/CTASection";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { CheckCircle2, FileText, GraduationCap, ShieldCheck, Clock } from "lucide-react";
import { useMemo, useState } from "react";

const STEPS = [
  {
    icon: FileText,
    title: "1) Prepare your documents",
    body:
      "We help you collect the right academic + personal documents (transcripts, passport, SOP, financial proof) and ensure they match your course & intake.",
  },
  {
    icon: GraduationCap,
    title: "2) Build the right university application",
    body:
      "We shortlist universities based on eligibility, course fit, and visa strategy. Then we support your application with clear guidance on course selection and documents.",
  },
  {
    icon: ShieldCheck,
    title: "3) Visa application + compliance",
    body:
      "We verify your visa readiness, timelines, and key compliance points. We also guide you on CAS, UKVI eVisa/biometrics steps, and travel planning.",
  },
  {
    icon: Clock,
    title: "4) Post-arrival support",
    body:
      "Get support after arrival for UKVI eVisa verification, university registration, and staying compliant throughout your studies.",
  },
];

export default function VisaGuidancePage() {
  const [, setLocation] = useLocation();
  const [activeStep, setActiveStep] = useState(0);

  const checklist = useMemo(
    () => [
      "Passport validity check (6+ months beyond course end)",
      "CAS number + university offer letter",
      "SOP guidance and course rationale",
      "Financial proof review",
      "Biometrics appointment timeline guidance",
      "Arrival + UKVI eVisa setup planning",
      "Compliance tips for attendance & reporting",
    ],
    []
  );

  return (
    <div className="min-h-screen bg-brand-subtle">
      <Navigation />

      <section className="relative overflow-hidden py-20 brand-hero">
        <div className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#108184]/20 blur-3xl" />
        <div className="container relative z-10 max-w-4xl">
          <span className="inline-block rounded-full brand-glass-dark px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#7EDAD6] mb-5">
            Visa Guidance
          </span>
          <h1 className="text-4xl sm:text-5xl font-normal tracking-[-0.025em] text-white mb-4">UK Student Visa Support</h1>
          <p className="text-[#FAF8F5]/85 text-lg">
            Step-by-step visa guidance for Indian students — from document preparation to post-arrival compliance.
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="container max-w-5xl space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            <Card className="brand-card p-6">
              <h2 className="text-2xl font-bold text-brand-ink mb-4">How we guide you</h2>
              <div className="space-y-3">
                {STEPS.map((step, idx) => {
                  const Icon = step.icon;
                  const isActive = idx === activeStep;
                  return (
                    <button
                      key={idx}
                      onClick={() => setActiveStep(idx)}
                      className={
                        "w-full text-left rounded-2xl border p-4 transition-all " +
                        (isActive
                          ? "border-accent bg-brand-subtle"
                          : "border-brand-hairline bg-white hover:bg-brand-subtle/50")
                      }
                    >
                      <div className="flex items-start gap-3">
                        <div
                          className={
                            "w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 " +
                            (isActive ? "bg-accent text-white" : "bg-brand-subtle text-brand-ink")
                          }
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="font-bold text-brand-ink">{step.title}</p>
                          {isActive && <p className="text-sm text-muted-foreground mt-1">{step.body}</p>}
                          {!isActive && <p className="text-sm text-muted-foreground mt-1">Click to view details</p>}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </Card>

            <Card className="brand-card p-6">
              <h3 className="text-xl font-bold text-brand-ink mb-4">Document readiness checklist</h3>
              <div className="space-y-3">
                {checklist.map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent mt-0.5" />
                    <p className="text-sm text-muted-foreground leading-relaxed">{item}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Button
                  onClick={() => setLocation("/book-consultation")}
                  className="bg-accent hover:bg-[#0C6B6E] text-white rounded-full px-6"
                >
                  Book a free consultation
                </Button>
                <Button
                  onClick={() => setLocation("/free-assessment")}
                  variant="outline"
                  className="border-brand-hairline text-brand-ink hover:bg-brand-subtle rounded-full px-6"
                >
                  Free Assessment
                </Button>
              </div>

              <p className="text-xs text-muted-foreground mt-4">
                Note: Requirements vary by course/university. We verify your specific case during consultation.
              </p>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 bg-brand-subtle">
        <div className="container">
          <CTASection
            title="Need visa clarity?"
            subtitle="Book a call and get a personalized UK visa roadmap for your course and intake."
          />
        </div>
      </section>

      <Footer />
    </div>
  );
}

