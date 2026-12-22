import { useState } from "react";
import Navigation from "@/components/navigation/Navigation";
import Footer from "@/components/layout/Footer";
import StudentEnquiryForm from "@/components/shared/StudentEnquiryForm";
import { APPROVED_DESTINATIONS } from "@shared/nawinsConfig";
import { Calendar, CheckCircle2 } from "lucide-react";

const INTAKE_TIMELINES: Record<
  string,
  { label: string; milestones: { window: string; task: string }[] }
> = {
  "May 2027": {
    label: "May 2027 Intake (Immediate Action)",
    milestones: [
      { window: "Now – Jan 2027", task: "Finalise university shortlist, SOP, LORs, and submit applications." },
      { window: "Jan – Feb 2027", task: "Complete IELTS/PTE (if pending), receive conditional/unconditional offers." },
      { window: "Feb – Mar 2027", task: "Arrange education loan / financial funds, pay tuition deposit, request CAS/CoE." },
      { window: "Mar – Apr 2027", task: "Complete TB test (where required), submit student visa application, book travel & housing." },
    ],
  },
  "September 2027": {
    label: "September 2027 Intake (Main Global Intake)",
    milestones: [
      { window: "Dec 2026 – Feb 2027", task: "Profile evaluation, university shortlisting, and IELTS/PTE preparation." },
      { window: "Feb – Apr 2027", task: "Submit university applications and apply for early-bird & merit scholarships." },
      { window: "May – Jun 2027", task: "Accept offer, arrange education loan / financial maintenance funds, and pay deposit." },
      { window: "Jun – Aug 2027", task: "Receive CAS/I-20/PAL, complete visa biometrics, accommodation booking & pre-departure." },
    ],
  },
  "January 2028": {
    label: "January 2028 Intake",
    milestones: [
      { window: "Apr – Jun 2027", task: "Course & country selection, academic document check, and English test planning." },
      { window: "Jul – Sep 2027", task: "Submit applications, SOP/LOR review, and scholarship submissions." },
      { window: "Oct – Nov 2027", task: "Offer acceptance, deposit payment, financial/loan sanction, and CAS/visa prep." },
      { window: "Nov – Dec 2027", task: "Visa filing, accommodation confirmation, and pre-departure briefing." },
    ],
  },
};

export default function IntakePlannerPage() {
  const [intake, setIntake] = useState("September 2027");
  const [country, setCountry] = useState("United Kingdom");
  const plan = INTAKE_TIMELINES[intake] ?? INTAKE_TIMELINES["September 2027"];

  return (
    <div className="min-h-screen bg-brand-subtle pb-16 md:pb-0">
      <Navigation />

      <section className="brand-hero py-14 text-white">
        <div className="container text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 rounded-full brand-glass-dark px-4 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#7EDAD6] mb-4">
            <Calendar className="w-3.5 h-3.5" /> Application Preparation Timeline
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-[-0.025em] mb-3">
            2027 Intake Planner
          </h1>
          <p className="text-white/85 text-sm sm:text-base">
            Select your target intake and destination to view a month-by-month preparation roadmap from shortlisting to visa filing.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="container max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-8">
          <div className="rounded-2xl border border-brand-hairline bg-white p-6 sm:p-8 shadow-sm space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-primary mb-2">
                  Target Intake
                </label>
                <div className="flex flex-wrap gap-2">
                  {Object.keys(INTAKE_TIMELINES).map((key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setIntake(key)}
                      className={`rounded-full px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
                        intake === key
                          ? "bg-primary text-white"
                          : "bg-[#F7F9FB] text-primary border border-brand-hairline hover:border-accent"
                      }`}
                    >
                      {key}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="planner-dest" className="block text-xs font-bold uppercase tracking-wider text-primary mb-2">
                  Preferred Destination
                </label>
                <select
                  id="planner-dest"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="h-10 w-full rounded-xl border border-brand-hairline bg-white px-3 text-sm text-primary"
                >
                  {APPROVED_DESTINATIONS.map((c) => (
                    <option key={c.id} value={c.name}>{c.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <h2 className="text-lg font-bold text-primary mb-4">
                {plan.label} — {country}
              </h2>
              <div className="space-y-3">
                {plan.milestones.map((m, idx) => (
                  <div key={m.window} className="flex gap-3.5 rounded-xl border border-brand-hairline bg-[#F7F9FB] p-4">
                    <div className="h-7 w-7 rounded-full bg-accent text-white text-xs font-bold flex items-center justify-center shrink-0">
                      {idx + 1}
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-accent">{m.window}</p>
                      <p className="text-sm text-primary mt-0.5 flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{m.task}</span>
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-brand-hairline bg-white p-6 sm:p-8 shadow-sm h-fit">
            <StudentEnquiryForm
              leadSource="Intake Planner"
              defaultDestination={country}
              whatsappContext="general"
              title="Lock In Your 2027 Application Timeline"
              subtitle={`Get a tailored checklist for ${country} (${intake}).`}
            />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
