import { useMemo, useState } from "react";
import Navigation from "@/components/navigation/Navigation";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { trpc } from "@/lib/trpc";
import { APPROVED_DESTINATIONS } from "@shared/nawinsConfig";
import { trackEvent } from "@/lib/analytics";
import { toast } from "sonner";
import {
  Building2,
  Calendar,
  CheckCircle2,
  GraduationCap,
  QrCode,
  Users,
} from "lucide-react";

const ROADSHOW_MODULES = [
  "Study abroad awareness seminars",
  "Scholarship workshops",
  "International career planning",
  "Education budget workshops",
  "Individual academic assessments",
  "Parent guidance sessions",
  "University application workshops",
  "Online counselling sessions",
];

type RegTab = "student_event" | "student_counselling" | "college_workshop";

export default function CollegeConnectPage() {
  const params = useMemo(() => new URLSearchParams(window.location.search), []);
  const initialCampaign = params.get("campaign") || "roadshow-2027";
  const initialEvent = params.get("event") || "";
  const initialCollege = params.get("college") || "";
  const initialSource = params.get("source") || (params.get("qr") ? `qr-${params.get("qr")}` : "college-connect");

  const [tab, setTab] = useState<RegTab>("student_event");
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    collegeName: initialCollege,
    campaignId: initialCampaign,
    eventId: initialEvent,
    counsellingInterest: "Study abroad awareness seminar",
    destination: "United Kingdom",
    qualification: "Final Year Bachelor's",
    honeypot: "",
  });
  const [savedRef, setSavedRef] = useState<string | null>(null);

  const registerMutation = trpc.roadshow.register.useMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await registerMutation.mutateAsync({
        registrationType: tab,
        fullName: form.fullName,
        phone: form.phone,
        email: form.email || undefined,
        collegeName: form.collegeName || undefined,
        campaignId: form.campaignId || undefined,
        eventId: form.eventId || undefined,
        registrationSource: initialSource,
        counsellingInterest: form.counsellingInterest || undefined,
        destination: form.destination || undefined,
        qualification: form.qualification || undefined,
        honeypot: form.honeypot,
      });
      setSavedRef(res.referenceNumber);
      trackEvent("workshop_registration", {
        registration_type: tab,
        campaign_id: form.campaignId,
        event_id: form.eventId,
        destination_interest: form.destination,
      });
      toast.success("Registration confirmed!", {
        description: `Reference: ${res.referenceNumber}`,
      });
    } catch (err: any) {
      toast.error(err?.message || "Could not complete registration. Please check your phone number.");
    }
  };

  return (
    <div className="min-h-screen bg-brand-subtle pb-16 md:pb-0">
      <Navigation />

      <section className="brand-hero py-14 sm:py-18 text-white">
        <div className="container max-w-5xl mx-auto text-center">
          <span className="inline-flex items-center gap-2 rounded-full brand-glass-dark px-4 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#7EDAD6] mb-4">
            <Calendar className="w-3.5 h-3.5" /> Campus &amp; Online Outreach 2027
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-[-0.025em] mb-4">
            Nawins Global Education &amp; Career Roadshow 2027
          </h1>
          <p className="text-white/85 text-sm sm:text-base max-w-2xl mx-auto">
            Bringing practical study abroad workshops, scholarship briefings, budget planning, and 1-on-1 profile assessments to colleges and students across Tamil Nadu.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="container max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-8">
          {/* Programme Modules */}
          <div className="space-y-6">
            <div className="rounded-2xl border border-brand-hairline bg-white p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl font-bold text-primary mb-2">What the Roadshow Covers</h2>
              <p className="text-xs text-muted-foreground mb-5">
                Designed for engineering, arts &amp; science, management, and healthcare colleges across Tamil Nadu.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {ROADSHOW_MODULES.map((mod) => (
                  <div key={mod} className="flex items-start gap-2.5 rounded-xl bg-[#F7F9FB] border border-brand-hairline p-3 text-xs font-semibold text-primary">
                    <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                    <span>{mod}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-brand-hairline bg-white p-6 flex items-start gap-3">
              <QrCode className="w-6 h-6 text-accent shrink-0 mt-0.5" />
              <div className="text-xs text-muted-foreground">
                <p className="font-bold text-primary">Campaign &amp; QR Attribution Active</p>
                <p className="mt-1">
                  Campaign ID: <code className="bg-[#F7F9FB] px-1.5 py-0.5 rounded">{form.campaignId}</code>
                  {form.eventId && (
                    <> · Event: <code className="bg-[#F7F9FB] px-1.5 py-0.5 rounded">{form.eventId}</code></>
                  )}
                </p>
              </div>
            </div>
          </div>

          {/* 3 Separate Registration Journeys */}
          <div className="rounded-2xl border border-brand-hairline bg-white p-6 sm:p-8 shadow-sm">
            <div className="grid grid-cols-3 gap-2 mb-6">
              {[
                { id: "student_event", label: "Event Registration", icon: Users },
                { id: "student_counselling", label: "Student Counselling", icon: GraduationCap },
                { id: "college_workshop", label: "College Representative", icon: Building2 },
              ].map((t) => {
                const Icon = t.icon;
                const active = tab === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      setTab(t.id as RegTab);
                      setSavedRef(null);
                    }}
                    className={`rounded-xl border p-2.5 text-center text-xs font-bold transition cursor-pointer flex flex-col items-center gap-1 ${
                      active
                        ? "border-accent bg-accent text-white"
                        : "border-brand-hairline bg-[#F7F9FB] text-primary hover:border-accent"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{t.label}</span>
                  </button>
                );
              })}
            </div>

            {savedRef ? (
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                <h3 className="text-lg font-bold text-primary">Registration Saved</h3>
                <p className="text-sm text-muted-foreground">
                  Reference Number: <strong className="font-mono text-primary">{savedRef}</strong>
                </p>
                <p className="text-xs text-muted-foreground">
                  Our coordinator will confirm event details or counselling schedule with you shortly.
                </p>
                <Button variant="outline" onClick={() => setSavedRef(null)} className="rounded-full text-xs">
                  Register Another
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="hidden" aria-hidden="true">
                  <input
                    type="text"
                    tabIndex={-1}
                    value={form.honeypot}
                    onChange={(e) => setForm((p) => ({ ...p, honeypot: e.target.value }))}
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-primary mb-1">
                    {tab === "college_workshop" ? "Faculty / Placement Officer Name *" : "Student Full Name *"}
                  </label>
                  <Input
                    required
                    value={form.fullName}
                    onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))}
                    placeholder="Full name"
                    className="h-10 rounded-xl"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-primary mb-1">Mobile / WhatsApp *</label>
                    <Input
                      required
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                      placeholder="+91 98765 43210"
                      className="h-10 rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-primary mb-1">Email (Optional)</label>
                    <Input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                      placeholder="you@college.edu"
                      className="h-10 rounded-xl"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-primary mb-1">
                    College / Institution Name {tab === "college_workshop" ? "*" : "(Optional)"}
                  </label>
                  <Input
                    required={tab === "college_workshop"}
                    value={form.collegeName}
                    onChange={(e) => setForm((p) => ({ ...p, collegeName: e.target.value }))}
                    placeholder="e.g. K.S.R. College of Engineering, Tiruchengode"
                    className="h-10 rounded-xl"
                  />
                </div>

                {tab !== "college_workshop" ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-primary mb-1">Current Qualification</label>
                      <Input
                        value={form.qualification}
                        onChange={(e) => setForm((p) => ({ ...p, qualification: e.target.value }))}
                        placeholder="e.g. B.E. Final Year"
                        className="h-10 rounded-xl"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-primary mb-1">Preferred Destination</label>
                      <select
                        value={form.destination}
                        onChange={(e) => setForm((p) => ({ ...p, destination: e.target.value }))}
                        className="h-10 w-full rounded-xl border border-brand-hairline bg-white px-3 text-xs text-primary"
                      >
                        {[...APPROVED_DESTINATIONS.map((d) => d.name), "Not decided yet"].map((d) => (
                          <option key={d} value={d}>{d}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                ) : (
                  <div>
                    <label className="block text-xs font-semibold text-primary mb-1">Requested Session Type</label>
                    <select
                      value={form.counsellingInterest}
                      onChange={(e) => setForm((p) => ({ ...p, counsellingInterest: e.target.value }))}
                      className="h-10 w-full rounded-xl border border-brand-hairline bg-white px-3 text-xs text-primary"
                    >
                      {ROADSHOW_MODULES.map((m) => (
                        <option key={m} value={m}>{m}</option>
                      ))}
                    </select>
                  </div>
                )}

                <Button
                  type="submit"
                  disabled={registerMutation.isPending}
                  className="w-full h-11 rounded-full brand-cta text-white font-bold text-sm cursor-pointer"
                >
                  {registerMutation.isPending ? "Submitting..." : "Complete Roadshow Registration"}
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
