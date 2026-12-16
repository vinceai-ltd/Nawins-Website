import Navigation from "@/components/navigation/Navigation";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useInquirySubmission } from "@/lib/trpc";
import { getPersistedAttribution } from "@/lib/crm";
import { toast } from "sonner";
import { useState } from "react";
import { Gift, Users, CheckCircle, Share2 } from "lucide-react";

export default function ReferAFriend() {
  const createInquiry = useInquirySubmission();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    yourName: "", yourPhone: "", friendName: "", friendPhone: "", friendDestination: "",
  });
  const set = (k: string, v: string) => setForm(p => ({ ...p, [k]: v }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createInquiry.mutateAsync({
        name: form.yourName,
        phone: form.yourPhone,
        email: null,
        subject: `Referral — Friend: ${form.friendName}`,
        destination: form.friendDestination,
        message: `Referrer: ${form.yourName} (${form.yourPhone})\nFriend: ${form.friendName} (${form.friendPhone})\nDestination: ${form.friendDestination}`,
        lead_source: "Refer a Friend",
        ...getPersistedAttribution(),
      });
      setSubmitted(true);
    } catch {
      toast.error("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-brand-subtle">
      <Navigation />

      <section className="relative overflow-hidden py-20 brand-hero">
        <div className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#108184]/20 blur-3xl" />
        <div className="container relative z-10 text-center max-w-2xl mx-auto">
          <span className="inline-block rounded-full brand-glass-dark px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#7EDAD6] mb-5">Referral Programme</span>
          <h1 className="text-4xl sm:text-5xl font-normal tracking-[-0.025em] text-white mb-4">Refer a Friend</h1>
          <p className="text-[#FAF8F5]/85 text-lg text-center">Know someone who wants to study abroad? Refer them to Nawins Education and help them achieve their dreams.</p>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-12 bg-white">
        <div className="container max-w-3xl">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
            {[
              { icon: Share2, title: "Share the Opportunity", desc: "Tell your friend about Nawins Education's free counseling and UK university guidance." },
              { icon: Users, title: "We Take Care of Them", desc: "Your friend gets a dedicated counselor, university shortlist, and full application support." },
              { icon: Gift, title: "You Both Benefit", desc: "Your friend gets expert guidance. You get our heartfelt thanks and referral recognition." },
            ].map(b => (
              <div key={b.title} className="text-center p-6 rounded-2xl bg-brand-subtle border border-brand-hairline">
                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center mx-auto mb-4">
                  <b.icon className="w-6 h-6 text-[#FAF8F5]" />
                </div>
                <h3 className="font-bold text-brand-ink mb-2">{b.title}</h3>
                <p className="text-sm text-muted-foreground">{b.desc}</p>
              </div>
            ))}
          </div>

          {submitted ? (
            <div className="text-center py-10 rounded-2xl bg-green-50 border border-green-200">
              <CheckCircle className="w-14 h-14 text-green-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-brand-ink mb-2">Referral Submitted!</h2>
              <p className="text-muted-foreground">Thank you, {form.yourName}! Our counseling team has logged your referral and will reach out to <strong>{form.friendName}</strong> via phone or WhatsApp within 24 hours.</p>
            </div>
          ) : (
            <div className="rounded-2xl bg-white border border-brand-hairline p-8 shadow-sm">
              <h2 className="text-xl font-bold text-brand-ink mb-6">Submit a Referral</h2>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <p className="text-xs font-bold text-accent uppercase tracking-widest mb-3">Your Details</p>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-brand-ink mb-1.5 block">Your Name *</label>
                      <Input value={form.yourName} onChange={e => set("yourName", e.target.value)} placeholder="Your name" required className="rounded-xl h-11" />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-brand-ink mb-1.5 block">Your Phone *</label>
                      <Input type="tel" value={form.yourPhone} onChange={e => set("yourPhone", e.target.value)} placeholder="+91 XXXXXXXXXX" required className="rounded-xl h-11" />
                    </div>
                  </div>
                </div>
                <div>
                  <p className="text-xs font-bold text-accent uppercase tracking-widest mb-3">Friend's Details</p>
                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-semibold text-brand-ink mb-1.5 block">Friend's Name *</label>
                        <Input value={form.friendName} onChange={e => set("friendName", e.target.value)} placeholder="Friend's name" required className="rounded-xl h-11" />
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-brand-ink mb-1.5 block">Friend's Phone *</label>
                        <Input type="tel" value={form.friendPhone} onChange={e => set("friendPhone", e.target.value)} placeholder="+91 XXXXXXXXXX" required className="rounded-xl h-11" />
                      </div>
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-brand-ink mb-1.5 block">Preferred Study Destination</label>
                      <Input value={form.friendDestination} onChange={e => set("friendDestination", e.target.value)} placeholder="e.g. United Kingdom" className="rounded-xl h-11" />
                    </div>
                  </div>
                </div>
                <Button type="submit" disabled={createInquiry.isPending}
                  className="w-full h-12 rounded-xl bg-accent hover:bg-[#0C6B6E] text-white font-bold text-sm">
                  {createInquiry.isPending ? "Submitting..." : "Submit Referral"}
                </Button>
                <p className="text-xs text-center text-muted-foreground">Your friend's details will be treated with complete privacy and used only to contact them about Nawins Education services.</p>
              </form>
            </div>
          )}
        </div>
      </section>
      <Footer />
    </div>
  );
}
