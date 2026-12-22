import { useState } from "react";
import Navigation from "@/components/navigation/Navigation";
import Footer from "@/components/layout/Footer";
import StudentEnquiryForm from "@/components/shared/StudentEnquiryForm";
import { Button } from "@/components/ui/button";
import { trackEvent } from "@/lib/analytics";
import { buildWhatsAppUrl } from "@shared/nawinsConfig";
import { ArrowRight, CheckCircle2, Info, MessageCircle, RotateCcw } from "lucide-react";
import { useLocation } from "wouter";

const STEPS = [
  {
    key: "qualification",
    question: "1. What is your current or highest qualification?",
    options: [
      "12th Standard / HSC",
      "Diploma",
      "Bachelor's Degree (3 Years)",
      "Bachelor's Degree (4 Years / B.E. / B.Tech)",
      "Master's Degree",
    ],
  },
  {
    key: "marks",
    question: "2. What is your approximate academic percentage or CGPA?",
    options: [
      "75%+ (or 7.5+ CGPA)",
      "60% – 74% (or 6.0 – 7.4 CGPA)",
      "55% – 59% (or 5.5 – 5.9 CGPA)",
      "50% – 54% (or academic backlogs)",
    ],
  },
  {
    key: "subject",
    question: "3. Which subject area are you interested in?",
    options: [
      "Computer Science, Data & AI",
      "Engineering & Technology",
      "Business, Management & MBA",
      "Healthcare, Nursing & Life Sciences",
      "Law, Finance & Humanities",
      "Not decided yet",
    ],
  },
  {
    key: "country",
    question: "4. Which destination do you prefer?",
    options: [
      "United Kingdom",
      "Germany",
      "Ireland",
      "Australia",
      "France",
      "Canada",
      "Open to recommendations",
    ],
  },
  {
    key: "budget",
    question: "5. What is your approximate total budget (tuition + living)?",
    options: [
      "Under ₹15 Lakhs (incl. public / low-tuition options)",
      "₹15 – ₹25 Lakhs",
      "₹25 – ₹40 Lakhs",
      "₹40 Lakhs+",
    ],
  },
  {
    key: "english",
    question: "6. What is your English language test status?",
    options: [
      "IELTS 6.5 or higher / PTE 59+",
      "IELTS 6.0 / PTE 54–58",
      "Preparing / Planning to take test",
      "Looking for MOI / English waiver options",
    ],
  },
  {
    key: "intake",
    question: "7. Which intake are you targeting?",
    options: ["January 2027", "May 2027", "September 2027", "January 2028"],
  },
] as const;

function buildPreliminaryGuidance(answers: Record<string, string>) {
  const country = answers.country || "United Kingdom";
  const marks = answers.marks || "";
  const english = answers.english || "";
  const budget = answers.budget || "";

  const notes: string[] = [];
  if (marks.includes("50%")) {
    notes.push("With 50%–54% or academic backlogs, pathway/pre-Master's programmes or selective institutions may fit best after transcript review.");
  } else if (marks.includes("75%")) {
    notes.push("Your academic profile may qualify for merit scholarships and competitive direct-entry universities.");
  } else {
    notes.push("Your academic percentage aligns with standard entry criteria across many accredited international universities.");
  }

  if (english.includes("Preparing") || english.includes("MOI")) {
    notes.push("You can apply for conditional offers now while completing IELTS/PTE, or explore universities that accept Medium of Instruction (MOI) where eligible.");
  }

  if (budget.includes("Under ₹15") && country !== "Germany") {
    notes.push("For budgets under ₹15 Lakhs, consider German public universities, education loan support, or targeted scholarships.");
  }

  return {
    headline: `Preliminary Profile Summary — ${country} (${answers.intake || "2027 Intake"})`,
    notes,
  };
}

export default function EligibilityChecker() {
  const [, setLocation] = useLocation();
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [completed, setCompleted] = useState(false);

  const currentStep = STEPS[stepIndex];

  const handleSelect = (option: string) => {
    if (stepIndex === 0 && Object.keys(answers).length === 0) {
      trackEvent("eligibility_started", { entry_point: "/eligibility-checker" });
    }
    const updated = { ...answers, [currentStep.key]: option };
    setAnswers(updated);

    if (stepIndex < STEPS.length - 1) {
      setStepIndex(stepIndex + 1);
    } else {
      setCompleted(true);
      trackEvent("eligibility_completed", {
        destination_interest: updated.country,
        intake: updated.intake,
        subject: updated.subject,
      });
    }
  };

  const reset = () => {
    setStepIndex(0);
    setAnswers({});
    setCompleted(false);
  };

  const guidance = buildPreliminaryGuidance(answers);

  return (
    <div className="min-h-screen bg-brand-subtle pb-16 md:pb-0">
      <Navigation />

      <section className="relative overflow-hidden py-14 brand-hero">
        <div className="container relative z-10 text-center max-w-2xl mx-auto">
          <span className="inline-block rounded-full brand-glass-dark px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#7EDAD6] mb-4">
            7-Step Profile Check
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-[-0.025em] text-white mb-3">
            University Eligibility Checker
          </h1>
          <p className="text-white/85 text-sm sm:text-base">
            Answer 7 quick questions to receive a preliminary study abroad assessment and personalised counsellor review.
          </p>
          {!completed && (
            <div className="flex justify-center gap-1.5 mt-6" aria-label={`Step ${stepIndex + 1} of ${STEPS.length}`}>
              {STEPS.map((s, idx) => (
                <div
                  key={s.key}
                  className={`h-2 rounded-full transition-all ${
                    idx <= stepIndex ? "w-9 bg-[#7EDAD6]" : "w-4 bg-white/25"
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-12">
        <div className="container max-w-3xl mx-auto">
          {!completed ? (
            <div className="bg-white rounded-2xl border border-brand-hairline p-6 sm:p-8 shadow-sm">
              <p className="text-xs font-bold text-accent uppercase tracking-widest mb-2">
                Step {stepIndex + 1} of {STEPS.length}
              </p>
              <h2 className="text-xl font-bold text-primary mb-6">{currentStep.question}</h2>
              <div className="space-y-2.5">
                {currentStep.options.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handleSelect(opt)}
                    className="w-full text-sm rounded-xl border border-brand-hairline p-3.5 text-left text-primary font-medium hover:border-accent hover:bg-brand-subtle hover:text-accent transition-all flex items-center justify-between group cursor-pointer"
                  >
                    <span>{opt}</span>
                    <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>
                ))}
              </div>
              {stepIndex > 0 && (
                <button
                  type="button"
                  onClick={() => setStepIndex(stepIndex - 1)}
                  className="mt-5 text-xs font-semibold text-muted-foreground hover:text-primary cursor-pointer"
                >
                  ← Previous step
                </button>
              )}
            </div>
          ) : (
            <div className="space-y-6">
              <div className="rounded-2xl border border-brand-hairline bg-white p-6 sm:p-8 shadow-sm">
                <div className="flex items-start gap-3 mb-4">
                  <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <h2 className="text-xl font-bold text-primary">{guidance.headline}</h2>
                    <p className="text-xs text-muted-foreground mt-1">
                      Qualification: {answers.qualification} · Marks: {answers.marks} · Budget: {answers.budget}
                    </p>
                  </div>
                </div>

                <div className="space-y-2.5 mb-5">
                  {guidance.notes.map((n) => (
                    <div key={n} className="rounded-xl bg-[#F7F9FB] border border-brand-hairline p-3.5 text-sm text-primary">
                      {n}
                    </div>
                  ))}
                </div>

                <div className="flex items-start gap-2 rounded-xl bg-amber-50 border border-amber-200 p-3 text-xs text-amber-900">
                  <Info className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>
                    This preliminary summary is for planning only and does not guarantee admission or scholarship awards. Final eligibility depends on official university transcript verification.
                  </span>
                </div>

                <div className="mt-5 flex flex-wrap gap-3">
                  <Button
                    variant="outline"
                    onClick={() => setLocation("/budget-calculator")}
                    className="rounded-full border-brand-hairline text-xs font-semibold cursor-pointer"
                  >
                    Estimate Study Budget
                  </Button>
                  <a
                    href={buildWhatsAppUrl({
                      office: "india",
                      context: "eligibility",
                      destination: answers.country !== "Open to recommendations" ? answers.country : undefined,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-4 py-2 text-xs font-bold text-white hover:bg-[#1fb857]"
                  >
                    <MessageCircle className="w-3.5 h-3.5" /> Discuss on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={reset}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-muted-foreground hover:text-primary ml-auto cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Start over
                  </button>
                </div>
              </div>

              <div className="rounded-2xl border border-brand-hairline bg-white p-6 sm:p-8 shadow-sm">
                <StudentEnquiryForm
                  leadSource="Eligibility Checker"
                  defaultDestination={
                    answers.country && answers.country !== "Open to recommendations"
                      ? answers.country
                      : "Not decided yet"
                  }
                  whatsappContext="eligibility"
                  title="Request Your Personalised University Shortlist"
                  subtitle="Share your WhatsApp number so a counsellor can send university options matched to your marks and budget."
                  compact
                />
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
