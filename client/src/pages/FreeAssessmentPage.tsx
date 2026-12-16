import { useState } from "react";
import Navigation from "@/components/navigation/Navigation";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useInquirySubmission } from "@/lib/trpc";
import { getPersistedAttribution } from "@/lib/crm";
import { toast } from "sonner";
import { CheckCircle, ArrowRight, Star } from "lucide-react";

const COUNTRIES = ["United Kingdom", "Ireland", "Germany", "Canada", "Australia", "New Zealand", "USA", "Netherlands"];
const QUALIFICATIONS = ["10th Standard", "12th Standard / HSC", "Diploma", "Bachelor's Degree", "Master's Degree"];
const IELTS_OPTIONS = ["7.0+", "6.5", "6.0", "5.5", "Not yet taken", "Planning to take"];
const BUDGETS = ["Under ₹15 Lakhs", "₹15 – ₹25 Lakhs", "₹25 – ₹50 Lakhs", "₹50 Lakhs+"];
const INTAKES = ["January 2027", "May 2027", "September 2027", "January 2028", "September 2028"];

export default function FreeAssessment() {
  const createInquiry = useInquirySubmission();
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "", email: "", phone: "",
    country: "", qualification: "", ielts: "", budget: "", intake: "",
  });

  const set = (k: string, v: string) => setForm(p => ({ ...p, [k]: v }));

  const handleSubmit = async () => {
    try {
      await createInquiry.mutateAsync({
        name: form.name, email: form.email, phone: form.phone,
        subject: `Free Assessment — ${form.country}`,
        destination: form.country,
        qualification: form.qualification,
        intake: form.intake,
        message: `Country: ${form.country} | Qualification: ${form.qualification} | IELTS: ${form.ielts} | Budget: ${form.budget} | Intake: ${form.intake}`,
        lead_source: "Free Assessment Form",
        ...getPersistedAttribution(),
      });
      setSubmitted(true);
    } catch {
      toast.error("Something went wrong. Please try again or WhatsApp us.");
    }
  };

  if (submitted) return (
    <div className="min-h-screen bg-brand-subtle">
      <Navigation />
      <div className="container py-32 text-center max-w-lg mx-auto">
        <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-10 h-10 text-green-600" />
        </div>
        <h1 className="text-3xl font-bold text-brand-ink mb-3">Assessment Submitted!</h1>
        <p className="text-muted-foreground mb-6">Your profile has been received. A senior counselor from our Tiruchengode, London, or Dubai team will review your academic background, test status, and budget to share a personalised university shortlist within 24 hours.</p>
        <a href="https://wa.me/919943738177" target="_blank" rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-8 py-3 text-sm font-semibold text-white hover:bg-[#20c25c] transition">
          Chat on WhatsApp
        </a>
      </div>
      <Footer />
    </div>
  );

  return (
    <div className="min-h-screen bg-brand-subtle">
      <Navigation />

      <section className="relative overflow-hidden py-16 brand-hero">
        <div className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#108184]/20 blur-3xl" />
        <div className="container relative z-10 text-center max-w-2xl mx-auto">
          <span className="inline-block rounded-full brand-glass-dark px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#7EDAD6] mb-5">
            Free Service
          </span>
          <h1 className="text-4xl sm:text-5xl font-normal tracking-[-0.025em] text-white mb-3">Get Your Free Profile Assessment</h1>
          <p className="text-[#FAF8F5]/85 text-center">Fill in your details and we'll shortlist the best universities for your profile — completely free.</p>
          <div className="flex justify-center gap-2 mt-6">
            {[1,2,3].map(n => (
              <div key={n} className={`h-2 rounded-full transition-all ${n <= step ? "w-12 bg-accent" : "w-6 bg-white/20"}`} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container max-w-xl mx-auto">
          <div className="brand-card rounded-2xl p-8">

            {step === 1 && (
              <div className="space-y-5">
                <h2 className="text-xl font-bold text-brand-ink">Your Contact Details</h2>
                <div>
                  <label className="text-xs font-semibold text-brand-ink mb-1.5 block">Full Name *</label>
                  <Input value={form.name} onChange={e => set("name", e.target.value)} placeholder="Your full name" className="rounded-xl h-11" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-brand-ink mb-1.5 block">Email (optional)</label>
                  <Input type="email" value={form.email} onChange={e => set("email", e.target.value)} placeholder="you@email.com" className="rounded-xl h-11" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-brand-ink mb-1.5 block">Phone / WhatsApp *</label>
                  <Input type="tel" value={form.phone} onChange={e => set("phone", e.target.value)} placeholder="+91 XXXXXXXXXX" className="rounded-xl h-11" />
                </div>
                <Button onClick={() => { if (form.name && form.phone) setStep(2); else toast.error("Please fill all fields"); }}
                  className="w-full h-12 rounded-xl bg-accent hover:bg-[#0C6B6E] text-white font-semibold">
                  Continue <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-5">
                <h2 className="text-xl font-bold text-brand-ink">Your Academic Profile</h2>
                <div>
                  <label className="text-xs font-semibold text-brand-ink mb-2 block">Target Country *</label>
                  <div className="grid grid-cols-2 gap-2">
                    {COUNTRIES.map(c => (
                      <button key={c} onClick={() => set("country", c)}
                        className={`text-sm rounded-xl border p-2.5 text-left transition-all ${form.country === c ? "border-accent bg-brand-subtle text-accent font-semibold" : "border-brand-hairline text-muted-foreground hover:border-accent"}`}>
                        {c}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-xs font-semibold text-brand-ink mb-2 block">Highest Qualification *</label>
                  <div className="space-y-2">
                    {QUALIFICATIONS.map(q => (
                      <button key={q} onClick={() => set("qualification", q)}
                        className={`w-full text-sm rounded-xl border p-2.5 text-left transition-all ${form.qualification === q ? "border-accent bg-brand-subtle text-accent font-semibold" : "border-brand-hairline text-muted-foreground hover:border-accent"}`}>
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" onClick={() => setStep(1)} className="flex-1 rounded-xl h-11">Back</Button>
                  <Button onClick={() => { if (form.country && form.qualification) setStep(3); else toast.error("Please select country and qualification"); }}
                    className="flex-1 h-11 rounded-xl bg-accent hover:bg-[#0C6B6E] text-white font-semibold">
                    Continue <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-5">
                <h2 className="text-xl font-bold text-brand-ink">Almost done!</h2>
                <div>
                  <label className="text-xs font-semibold text-brand-ink mb-2 block">IELTS / English Test Score</label>
                  <div className="grid grid-cols-2 gap-2">
                    {IELTS_OPTIONS.map(o => (
                      <button key={o} onClick={() => set("ielts", o)}
                        className={`text-sm rounded-xl border p-2.5 text-left transition-all ${form.ielts === o ? "border-accent bg-brand-subtle text-accent font-semibold" : "border-brand-hairline text-muted-foreground hover:border-accent"}`}>
                        {o}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-xs font-semibold text-brand-ink mb-2 block">Budget Range (Total including tuition + living)</label>
                  <div className="space-y-2">
                    {BUDGETS.map(b => (
                      <button key={b} onClick={() => set("budget", b)}
                        className={`w-full text-sm rounded-xl border p-2.5 text-left transition-all ${form.budget === b ? "border-accent bg-brand-subtle text-accent font-semibold" : "border-brand-hairline text-muted-foreground hover:border-accent"}`}>
                        {b}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-xs font-semibold text-brand-ink mb-2 block">Preferred Intake</label>
                  <div className="grid grid-cols-2 gap-2">
                    {INTAKES.map(i => (
                      <button key={i} onClick={() => set("intake", i)}
                        className={`text-sm rounded-xl border p-2.5 text-left transition-all ${form.intake === i ? "border-accent bg-brand-subtle text-accent font-semibold" : "border-brand-hairline text-muted-foreground hover:border-accent"}`}>
                        {i}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" onClick={() => setStep(2)} className="flex-1 rounded-xl h-11">Back</Button>
                  <Button onClick={handleSubmit} disabled={createInquiry.isPending}
                    className="flex-1 h-12 rounded-xl bg-accent hover:bg-[#0C6B6E] text-white font-bold">
                    {createInquiry.isPending ? "Submitting..." : "Get My Free Assessment"}
                  </Button>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Star className="w-3.5 h-3.5 text-accent" />
                  Free service · No commitment · Response within 24 hours
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
