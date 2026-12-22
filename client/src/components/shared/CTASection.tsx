import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Phone, MessageCircle, CheckCircle, ArrowRight, X, Users } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import AmbientSparks from "@/components/shared/AmbientSparks";

interface CTASectionProps {
  variant?: "default" | "inline" | "floating";
  title?: string;
  subtitle?: string;
  showWhatsApp?: boolean;
  showPhone?: boolean;
  showCalendar?: boolean;
  className?: string;
}

// ── IDP-style Enquiry Modal ──────────────────────────────────────────
function EnquiryModal({ onClose }: { onClose: () => void }) {
  const createInquiry = trpc.inquiries.create.useMutation();
  const [step, setStep] = useState(1);
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({
    firstName: "", lastName: "", email: "", phone: "",
    destination: "", intake: "", studyLevel: "", budget: "",
  });
  const set = (k: string, v: string) => setForm(p => ({ ...p, [k]: v }));

  const DESTINATIONS = ["United Kingdom","Ireland","Germany","Canada","Australia","New Zealand","USA","Netherlands"];
  const INTAKES = ["January 2027","May 2027","September 2027","January 2028","September 2028"];
  const LEVELS = ["Foundation","Undergraduate","Postgraduate / Master's","PhD / Doctorate"];
  const BUDGETS = ["Under ₹15 Lakhs","₹15 – ₹25 Lakhs","₹25 – ₹50 Lakhs","₹50 Lakhs+"];

  const submit = async () => {
    try {
      const params = new URLSearchParams(window.location.search);
      await createInquiry.mutateAsync({
        name: `${form.firstName} ${form.lastName}`.trim(),
        email: form.email,
        phone: form.phone,
        subject: `Enquiry — ${form.destination || "Study Abroad"}`,
        message: `Destination: ${form.destination} | Intake: ${form.intake} | Level: ${form.studyLevel} | Budget: ${form.budget}`,
        lead_source: "Enquiry Modal",
        landing_page: window.location.pathname,
        utm_source: params.get("utm_source") ?? undefined,
        utm_medium: params.get("utm_medium") ?? undefined,
        utm_campaign: params.get("utm_campaign") ?? undefined,
      });
      setDone(true);
    } catch {
      toast.error("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="fixed inset-0 z-[9998] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div className="modal-enter relative z-10 w-full max-w-lg bg-white rounded-2xl overflow-hidden shadow-2xl" role="dialog" aria-modal="true" aria-label="Get Expert Guidance">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#0C3752] to-[#108184] px-6 py-5 flex items-start justify-between">
          <div>
            <h3 className="text-xl font-bold text-white">Get Expert Guidance</h3>
            <p className="text-[#FAF8F5]/85 text-sm mt-1">Fill in your details — our counselor will contact you within 24 hours</p>
          </div>
          <button type="button" aria-label="Close modal" onClick={onClose} className="text-white/80 hover:text-white transition-colors mt-1 p-1 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-6 py-6">
          {done ? (
            <div className="text-center py-6">
              <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
              <h4 className="text-xl font-bold text-brand-ink mb-2">Enquiry Submitted!</h4>
              <p className="text-muted-foreground text-sm mb-5">Our senior counselor will call you within 24 hours.</p>
              <a href="https://wa.me/919943738177" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#20c25c] transition">
                <MessageCircle className="w-4 h-4" /> Chat on WhatsApp Now
              </a>
            </div>
          ) : step === 1 ? (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-brand-ink mb-1.5 block">First Name *</label>
                  <Input value={form.firstName} onChange={e => set("firstName", e.target.value)} placeholder="First name" className="rounded-xl h-10 text-sm" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-brand-ink mb-1.5 block">Last Name *</label>
                  <Input value={form.lastName} onChange={e => set("lastName", e.target.value)} placeholder="Last name" className="rounded-xl h-10 text-sm" />
                </div>
              </div>
              <div>
                <label className="text-xs font-semibold text-brand-ink mb-1.5 block">Email Address *</label>
                <Input type="email" value={form.email} onChange={e => set("email", e.target.value)} placeholder="you@email.com" className="rounded-xl h-10 text-sm" />
              </div>
              <div>
                <label className="text-xs font-semibold text-brand-ink mb-1.5 block">Mobile Number *</label>
                <div className="flex gap-2">
                  <div className="flex items-center rounded-xl border border-input bg-brand-subtle px-3 text-sm text-muted-foreground h-10 shrink-0">+91</div>
                  <Input type="tel" value={form.phone} onChange={e => set("phone", e.target.value)} placeholder="99999 99999" className="rounded-xl h-10 text-sm flex-1" />
                </div>
              </div>
              <Button
                onClick={() => { if (form.firstName && form.email && form.phone) setStep(2); else toast.error("Please fill all required fields"); }}
                className="w-full h-11 rounded-xl bg-accent hover:bg-[#0C6B6E] text-white font-semibold">
                Continue <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-brand-ink mb-2 block">Preferred Study Destination *</label>
                <div className="grid grid-cols-2 gap-2">
                  {DESTINATIONS.map(d => (
                    <button key={d} onClick={() => set("destination", d)}
                      className={`text-xs rounded-lg border p-2 text-left transition-all ${form.destination === d ? "border-accent bg-brand-subtle text-accent font-semibold" : "border-brand-hairline text-muted-foreground hover:border-accent"}`}>
                      {d}
                    </button>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-brand-ink mb-2 block">Study Level</label>
                  <div className="space-y-1.5">
                    {LEVELS.map(l => (
                      <button key={l} onClick={() => set("studyLevel", l)}
                        className={`w-full text-xs rounded-lg border p-2 text-left transition-all ${form.studyLevel === l ? "border-accent bg-brand-subtle text-accent font-semibold" : "border-brand-hairline text-muted-foreground hover:border-accent"}`}>
                        {l}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-xs font-semibold text-brand-ink mb-2 block">Intake</label>
                  <div className="space-y-1.5">
                    {INTAKES.map(i => (
                      <button key={i} onClick={() => set("intake", i)}
                        className={`w-full text-xs rounded-lg border p-2 text-left transition-all ${form.intake === i ? "border-accent bg-brand-subtle text-accent font-semibold" : "border-brand-hairline text-muted-foreground hover:border-accent"}`}>
                        {i}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setStep(1)} className="flex-1 rounded-xl h-10 text-sm">Back</Button>
                <Button onClick={submit} disabled={createInquiry.isPending}
                  className="flex-[2] h-10 rounded-xl bg-accent hover:bg-[#0C6B6E] text-white font-bold text-sm">
                  {createInquiry.isPending ? "Submitting..." : "Submit Enquiry"}
                </Button>
              </div>
              <p className="text-[10px] text-center text-muted-foreground">
                By submitting you agree to our <a href="/privacy" className="underline">Privacy Policy</a>. We'll contact you within 24 hours.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ── Main CTA Section (home page) ─────────────────────────────────────
export default function CTASection({
  variant = "default",
  title = "Ready to Start Your Journey?",
  subtitle = "Book a free consultation with our expert counselors today",
  showWhatsApp = true,
  showPhone = true,
  showCalendar = true,
  className = "",
}: CTASectionProps) {
  const [showModal, setShowModal] = useState(false);

  if (variant === "inline") {
    return (
      <div className={`flex flex-wrap items-center justify-between gap-4 p-4 bg-brand-subtle rounded-xl border border-brand-hairline ${className}`}>
        <div>
          <p className="font-semibold text-brand-ink">{title}</p>
          <p className="text-sm text-muted-foreground">{subtitle}</p>
        </div>
        <Button onClick={() => setShowModal(true)}
          className="bg-accent hover:bg-[#0C6B6E] text-white font-semibold rounded-full">
          Book a free consultation <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
        {showModal && <EnquiryModal onClose={() => setShowModal(false)} />}
      </div>
    );
  }

  return (
    <>
      {/* Architectural Closing Banner */}
      <div className={`relative overflow-hidden rounded-2xl shadow-xl border border-brand-hairline ${className}`}>
        <div className="brand-hero py-16 md:py-20 px-6 relative">
          <AmbientSparks density="subtle" />
          <div className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full bg-[#108184]/15 blur-3xl glow-aura" />
          <div className="pointer-events-none absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-white/[0.04] blur-3xl glow-aura" />

          <div className="container relative z-10 text-center max-w-3xl mx-auto">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.18em] text-[#7EDAD6] mb-4">
              Begin Your Journey
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-[-0.02em] text-white mb-4 leading-tight">
              {title}
            </h2>
            <p className="text-[#FAF8F5]/80 text-base sm:text-lg mb-9 max-w-xl mx-auto text-center">
              {subtitle}
            </p>

            {/* Action buttons */}
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              <button
                onClick={() => setShowModal(true)}
                className="inline-flex items-center gap-2 rounded-full brand-cta px-8 py-4 text-base font-bold"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                Book a free consultation
              </button>
              <a
                href="https://wa.me/919943738177?text=Hi%20Nawins%20Education%2C%20I%20would%20like%20to%20know%20more%20about%20studying%20abroad."
                target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-8 py-4 text-base font-bold text-white shadow-lg hover:bg-[#20c25c] transition hover:-translate-y-0.5"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp Us
              </a>
              <a
                href="https://chat.whatsapp.com/Bqy00y2F3qX1jNQLMJmi0P"
                target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#7EDAD6]/50 bg-[#108184]/25 backdrop-blur-sm px-7 py-4 text-base font-semibold text-white hover:bg-[#108184]/40 transition hover:-translate-y-0.5"
              >
                <Users className="w-5 h-5 text-[#7EDAD6]" />
                Join WhatsApp Community
              </a>
              <a
                href="tel:+919943738177"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm px-8 py-4 text-base font-semibold text-white hover:bg-white/20 transition"
              >
                <Phone className="w-5 h-5" />
                +91 99437 38177
              </a>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-[#FAF8F5]/85">
              {["Free initial assessment", "Personalised university shortlisting", "Scholarship & loan guidance", "Transparent visa support"].map(t => (
                <span key={t} className="flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-[#7EDAD6]" /> {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {showModal && <EnquiryModal onClose={() => setShowModal(false)} />}
    </>
  );
}
