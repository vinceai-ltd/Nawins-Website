import Navigation from "@/components/navigation/Navigation";
import Footer from "@/components/shared/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useMemo, useRef, useState } from "react";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import {
  Briefcase,
  MapPin,
  Clock,
  GraduationCap,
  HeartHandshake,
  Users,
  TrendingUp,
  IndianRupee,
  CheckCircle2,
  Send,
  Mail,
} from "lucide-react";

type Role = {
  title: string;
  department: string;
  openings: string;
  salary: string;
  description: string;
  responsibilities: string[];
  location: string;
  employmentType: string;
  experience: string;
};

export default function Careers() {
  const formRef = useRef<HTMLDivElement>(null);
  const submitApplication = trpc.jobApplications.create.useMutation();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    city: "",
    position: "Student Counsellor",
    experience: "",
    resumeFile: "",
    coverLetter: "",
  });

  const roles: Role[] = useMemo(
    () => [
      {
        title: "Student Counsellor",
        department: "Admissions & Counselling",
        openings: "Actively Hiring",
        salary: "₹2.4L – ₹4.8L / yr + Incentives",
        description:
          "Guide aspiring students with empathetic, outcome-driven counselling to choose the right study destination, course, and UK/global university.",
        responsibilities: [
          "Conduct 1-on-1 profile evaluations for UK, Canada, Australia, and European intakes",
          "Shortlist universities and guide students on SOPs, LORs, and scholarship eligibility",
          "Maintain accurate student pipelines in HubSpot CRM from lead to offer acceptance",
        ],
        location: "Tiruchengode / Chennai · UK Coordination",
        employmentType: "Full-time",
        experience: "0–3 years (Freshers with strong English communication welcome)",
      },
      {
        title: "Relationship Manager",
        department: "University Partnerships",
        openings: "Actively Hiring",
        salary: "₹3.6L – ₹6.5L / yr + Performance Bonus",
        description:
          "Build and manage long-term relationships with international university partners and B2B sub-agents to ensure smooth admissions.",
        responsibilities: [
          "Coordinate directly with UK & European university admissions teams on offer turnaround",
          "Onboard and support B2B partner agencies across Tamil Nadu & South India",
          "Represent Nawins Education at university fairs, webinars, and spot-assessment days",
        ],
        location: "India · International Outreach",
        employmentType: "Full-time",
        experience: "2–5 years in B2B relationship management or overseas education",
      },
      {
        title: "Documentation Executive",
        department: "Admissions & Visa Compliance",
        openings: "Actively Hiring",
        salary: "₹2.2L – ₹4.0L / yr",
        description:
          "Own document accuracy, university portal submissions, CAS Shield verification, and timely UKVI/global student visa filing.",
        responsibilities: [
          "Verify academic transcripts, financial statements, TB tests, and English test scores",
          "Submit university applications and track conditional/unconditional offer conditions",
          "Prepare complete UKVI Student Visa & eVisa checklists with zero error rate",
        ],
        location: "Tiruchengode / Remote-Hybrid",
        employmentType: "Full-time",
        experience: "1–4 years in overseas education documentation or visa filing",
      },
      {
        title: "Digital Marketing Executive",
        department: "Growth & Brand",
        openings: "Actively Hiring",
        salary: "₹2.8L – ₹5.0L / yr",
        description:
          "Create high-converting student acquisition campaigns across Meta, Google Ads, SEO, and short-form video.",
        responsibilities: [
          "Manage paid lead-generation campaigns for Jan/May/Sep international intakes",
          "Produce university highlight reels, student success stories, and WhatsApp creatives",
          "Track CPL, conversion rates, and UTM attribution into HubSpot CRM",
        ],
        location: "Hybrid · Remote-friendly",
        employmentType: "Full-time",
        experience: "1–4 years in performance marketing, Meta/Google Ads, or edtech growth",
      },
      {
        title: "Operations Executive",
        department: "Student Operations",
        openings: "Actively Hiring",
        salary: "₹2.4L – ₹4.2L / yr",
        description:
          "Own daily operational excellence and ensure smooth workflows across counselling, documentation, and pre-departure teams.",
        responsibilities: [
          "Coordinate student onboarding, interview schedules, and pre-departure briefings",
          "Track SLA timelines across offer letters, tuition deposits, and CAS issuance",
          "Maintain CRM hygiene, reporting dashboards, and partner commission records",
        ],
        location: "Tiruchengode, Tamil Nadu",
        employmentType: "Full-time",
        experience: "1–4 years in operations, CRM coordination, or edtech administration",
      },
      {
        title: "Business Development Executive",
        department: "Growth & Outreach",
        openings: "Actively Hiring",
        salary: "₹2.6L – ₹5.5L / yr + Uncapped Incentives",
        description:
          "Drive student outreach through college seminars, institutional tie-ups, and regional referral networks.",
        responsibilities: [
          "Organize campus seminars, education expos, and career workshops across colleges",
          "Convert student leads into booked counselling sessions with senior advisors",
          "Expand Nawins Education's regional footprint across Tamil Nadu & neighbouring states",
        ],
        location: "Tamil Nadu · Field & Office",
        employmentType: "Full-time",
        experience: "1–5 years in education sales or business development",
      },
    ],
    []
  );

  const values = [
    {
      icon: HeartHandshake,
      title: "Student-First Culture",
      description:
        "Honest counselling, respectful communication, and accountability for every student's future.",
    },
    {
      icon: Users,
      title: "Team & Incentives",
      description:
        "Competitive base salary, transparent performance incentives, and structured UK/global training.",
    },
    {
      icon: TrendingUp,
      title: "Fast Career Growth",
      description:
        "Clear progression from Counsellor to Senior Advisor, Team Lead, and Regional Manager.",
    },
  ];

  const handleApplyClick = (roleTitle: string) => {
    setForm((prev) => ({ ...prev, position: roleTitle }));
    setSubmitted(false);
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const params = new URLSearchParams(window.location.search);
      await submitApplication.mutateAsync({
        fullName: form.fullName,
        email: form.email,
        phone: form.phone || undefined,
        city: form.city || undefined,
        position: form.position,
        experience: form.experience || undefined,
        resumeFile: form.resumeFile || undefined,
        coverLetter: form.coverLetter || undefined,
        landing_page: window.location.pathname,
        utm_source: params.get("utm_source") ?? undefined,
        utm_medium: params.get("utm_medium") ?? undefined,
        utm_campaign: params.get("utm_campaign") ?? undefined,
      });
      setSubmitted(true);
      toast.success("Application submitted!", {
        description: "Your application has been sent to careers@nawinseducation.com.",
      });
      setForm({
        fullName: "",
        email: "",
        phone: "",
        city: "",
        position: roles[0].title,
        experience: "",
        resumeFile: "",
        coverLetter: "",
      });
    } catch {
      toast.error("Failed to submit application", {
        description: "Please try again or email your CV directly to careers@nawinseducation.com.",
      });
    }
  };

  return (
    <div className="min-h-screen bg-brand-subtle">
      <Navigation />

      {/* Hero */}
      <section className="relative overflow-hidden py-20 brand-hero">
        <div className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#108184]/20 blur-3xl" />
        <div className="container relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/20 px-4 py-1.5 text-xs font-semibold text-[#7EDAD6] mb-5">
            <Briefcase className="w-3.5 h-3.5" /> Massive Hiring Drive · Join Our Expanding Team
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold tracking-[-0.025em] text-white mb-4">
            Careers at Nawins Education
          </h1>
          <p className="text-lg text-white/85 max-w-2xl mb-6">
            Join a fast-growing international education consultancy and help students secure admissions across the UK and 20 global study destinations.
          </p>
          <a
            href="mailto:careers@nawinseducation.com"
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-xs font-semibold text-white hover:bg-white/20 transition-colors"
          >
            <Mail className="w-4 h-4 text-[#7EDAD6]" /> Direct HR Desk: careers@nawinseducation.com
          </a>
        </div>
      </section>

      {/* Why Join Us */}
      <section className="py-16 bg-white border-b border-brand-hairline">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-brand-ink mb-3">
              Why Join Nawins Education?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-center">
              We hire people who combine empathy, precision, and ambition — so every student journey is handled with care and excellence.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((v) => {
              const Icon = v.icon;
              return (
                <Card key={v.title} className="brand-card p-6 rounded-2xl">
                  <div className="w-12 h-12 rounded-xl bg-[#EFF4F8] flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="font-bold text-brand-ink text-lg mb-2">{v.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{v.description}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Open Roles with JDs & Salaries */}
      <section className="py-16 bg-[#F7F9FB] border-b border-brand-hairline">
        <div className="container">
          <div className="text-center mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-accent mb-2">
              Open Positions
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-brand-ink mb-3">
              Current Job Openings &amp; Packages
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-center">
              Review our industry roles, responsibilities, and compensation ranges. Click Apply on any role to submit your application directly to our HR team.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {roles.map((r) => (
              <Card key={r.title} className="brand-card p-6 sm:p-7 rounded-2xl flex flex-col justify-between gap-5">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="rounded-full bg-[#EFF4F8] px-3 py-1 text-[11px] font-bold text-accent">
                      {r.department}
                    </span>
                    <span className="rounded-full bg-[#0C3752] px-3 py-1 text-[11px] font-semibold text-white">
                      {r.openings}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-brand-ink mb-2">{r.title}</h3>

                  <div className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-bold text-emerald-800 mb-3">
                    <IndianRupee className="w-3.5 h-3.5" /> {r.salary}
                  </div>

                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                    {r.description}
                  </p>

                  <div className="mb-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-primary mb-2">
                      Key Responsibilities
                    </p>
                    <ul className="space-y-1.5">
                      {r.responsibilities.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-muted-foreground">
                          <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-1.5 pt-3 border-t border-brand-hairline text-xs text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-accent shrink-0" />
                      <span>{r.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-accent shrink-0" />
                      <span>{r.employmentType}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <GraduationCap className="w-3.5 h-3.5 text-accent shrink-0" />
                      <span>{r.experience}</span>
                    </div>
                  </div>
                </div>

                <Button
                  type="button"
                  onClick={() => handleApplyClick(r.title)}
                  className="w-full rounded-full brand-cta py-5 text-sm font-bold text-white"
                >
                  Apply for {r.title}
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Direct Application Form (routes to careers@nawinsedutech.com) */}
      <section ref={formRef} className="py-16 sm:py-20 bg-white">
        <div className="container max-w-3xl">
          <div className="text-center mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-accent mb-2">
              Direct Application
            </p>
            <h2 className="text-3xl font-bold text-brand-ink mb-2">
              Submit Your Application
            </h2>
            <p className="text-sm text-muted-foreground text-center">
              All applications are routed directly to <strong className="text-primary">careers@nawinseducation.com</strong> and our HR desk.
            </p>
          </div>

          {submitted ? (
            <Card className="p-8 sm:p-10 text-center rounded-2xl border border-emerald-200 bg-emerald-50/60">
              <CheckCircle2 className="w-14 h-14 text-emerald-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-brand-ink mb-2">Application Received!</h3>
              <p className="text-sm text-muted-foreground max-w-md mx-auto mb-6 text-center">
                Thank you for applying to Nawins Education. Our HR team at{" "}
                <strong>careers@nawinseducation.com</strong> will review your profile and get back to you shortly.
              </p>
              <Button
                type="button"
                variant="outline"
                onClick={() => setSubmitted(false)}
                className="rounded-full"
              >
                Submit Another Application
              </Button>
            </Card>
          ) : (
            <Card className="p-6 sm:p-8 rounded-2xl border border-brand-hairline shadow-lg">
              <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-primary mb-1.5">Full Name *</label>
                  <Input
                    required
                    value={form.fullName}
                    onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))}
                    placeholder="Your full name"
                    className="h-11 bg-[#F7F9FB] border-brand-hairline"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-primary mb-1.5">Email Address *</label>
                  <Input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                    placeholder="you@example.com"
                    className="h-11 bg-[#F7F9FB] border-brand-hairline"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-primary mb-1.5">Phone / WhatsApp *</label>
                  <Input
                    required
                    value={form.phone}
                    onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                    placeholder="+91 98765 43210"
                    className="h-11 bg-[#F7F9FB] border-brand-hairline"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-primary mb-1.5">Current City *</label>
                  <Input
                    required
                    value={form.city}
                    onChange={(e) => setForm((p) => ({ ...p, city: e.target.value }))}
                    placeholder="e.g. Chennai / Tiruchengode"
                    className="h-11 bg-[#F7F9FB] border-brand-hairline"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-primary mb-1.5">Role Applied For *</label>
                  <select
                    value={form.position}
                    onChange={(e) => setForm((p) => ({ ...p, position: e.target.value }))}
                    className="w-full h-11 rounded-md border border-brand-hairline bg-[#F7F9FB] px-3 text-sm text-primary focus:outline-none focus:ring-2 focus:ring-accent"
                  >
                    {roles.map((r) => (
                      <option key={r.title} value={r.title}>
                        {r.title} ({r.salary})
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-primary mb-1.5">Years of Experience</label>
                  <Input
                    value={form.experience}
                    onChange={(e) => setForm((p) => ({ ...p, experience: e.target.value }))}
                    placeholder="e.g. Fresher / 2 years"
                    className="h-11 bg-[#F7F9FB] border-brand-hairline"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-primary mb-1.5">
                    Resume / LinkedIn / Google Drive Link
                  </label>
                  <Input
                    value={form.resumeFile}
                    onChange={(e) => setForm((p) => ({ ...p, resumeFile: e.target.value }))}
                    placeholder="https://drive.google.com/... or LinkedIn profile URL"
                    className="h-11 bg-[#F7F9FB] border-brand-hairline"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-primary mb-1.5">
                    Why do you want to join Nawins Education?
                  </label>
                  <Textarea
                    rows={4}
                    value={form.coverLetter}
                    onChange={(e) => setForm((p) => ({ ...p, coverLetter: e.target.value }))}
                    placeholder="Tell us briefly about your relevant experience, notice period, and expected salary..."
                    className="bg-[#F7F9FB] border-brand-hairline"
                  />
                </div>
                <div className="sm:col-span-2 pt-2">
                  <Button
                    type="submit"
                    disabled={submitApplication.isPending}
                    className="w-full h-12 rounded-full brand-cta text-sm font-bold text-white"
                  >
                    <Send className="w-4 h-4 mr-2" />
                    {submitApplication.isPending ? "Submitting..." : "Submit Application to Careers Desk"}
                  </Button>
                </div>
              </form>
            </Card>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
