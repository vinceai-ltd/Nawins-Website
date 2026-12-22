import { useState } from "react";
import Navigation from "@/components/navigation/Navigation";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { Building2, CheckCircle2, Handshake } from "lucide-react";

export default function PartnersPage() {
  const createInquiry = trpc.inquiries.create.useMutation();
  const [savedRef, setSavedRef] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: "",
    organisation: "",
    email: "",
    phone: "",
    category: "University Partnership" as "University Partnership" | "College Collaboration" | "Business Proposal",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await createInquiry.mutateAsync({
        name: form.name,
        email: form.email,
        phone: form.phone,
        category: form.category,
        subject: `${form.category} — ${form.organisation}`,
        lead_source: "Partner With Us Page",
        landing_page: "/partners",
        message: `Organisation: ${form.organisation}\n${form.message}`,
      });
      setSavedRef(res.referenceNumber);
      toast.success("Partnership enquiry received.");
    } catch (err: any) {
      toast.error(err?.message || "Failed to submit partnership enquiry.");
    }
  };

  return (
    <div className="min-h-screen bg-brand-subtle pb-16 md:pb-0">
      <Navigation />

      <section className="brand-hero py-14 text-white">
        <div className="container max-w-3xl mx-auto text-center">
          <span className="inline-flex items-center gap-2 rounded-full brand-glass-dark px-4 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#7EDAD6] mb-4">
            <Handshake className="w-3.5 h-3.5" /> Institutional &amp; B2B Desk
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-[-0.025em] mb-3">
            Partner With Nawins Education
          </h1>
          <p className="text-white/85 text-sm sm:text-base">
            Separate institutional desk for university recruitment agreements, Tamil Nadu college collaborations, and business proposals — kept distinct from student admissions.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="container max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="rounded-2xl border border-brand-hairline bg-white p-6">
              <Building2 className="w-6 h-6 text-accent mb-3" />
              <h2 className="text-lg font-bold text-primary mb-2">Institutional Collaboration</h2>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Nawins EduTech Private Limited works with international universities, authorised recruitment partners, and Tamil Nadu higher-education institutions for compliant student recruitment and campus awareness workshops.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-brand-hairline bg-white p-6 sm:p-8 shadow-sm">
            {savedRef ? (
              <div className="text-center py-6 space-y-3">
                <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                <h3 className="text-lg font-bold text-primary">Proposal Logged</h3>
                <p className="text-xs text-muted-foreground">Reference: <strong>{savedRef}</strong></p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5">
                <h3 className="text-base font-bold text-primary">Submit Institutional Enquiry</h3>
                <Input required placeholder="Contact Name *" value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} />
                <Input required placeholder="University / College / Organisation *" value={form.organisation} onChange={(e) => setForm((p) => ({ ...p, organisation: e.target.value }))} />
                <Input required type="email" placeholder="Official Email *" value={form.email} onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))} />
                <Input required type="tel" placeholder="Phone Number (with country code) *" value={form.phone} onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))} />
                <select
                  value={form.category}
                  onChange={(e) => setForm((p) => ({ ...p, category: e.target.value as any }))}
                  className="h-10 w-full rounded-xl border border-brand-hairline px-3 text-xs font-semibold text-primary bg-white"
                >
                  <option value="University Partnership">University Partnership</option>
                  <option value="College Collaboration">College Collaboration</option>
                  <option value="Business Proposal">Business Proposal</option>
                </select>
                <textarea
                  rows={3}
                  placeholder="Outline your partnership or collaboration proposal..."
                  value={form.message}
                  onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                  className="w-full rounded-xl border border-brand-hairline p-3 text-xs"
                />
                <Button type="submit" disabled={createInquiry.isPending} className="w-full rounded-full brand-cta text-white font-bold text-xs h-11">
                  {createInquiry.isPending ? "Submitting..." : "Submit Partnership Enquiry"}
                </Button>
              </form>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
