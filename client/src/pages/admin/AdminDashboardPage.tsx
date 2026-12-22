import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { useLocation } from "wouter";
import { toast } from "sonner";
import {
  LayoutDashboard, LogOut, Eye, Settings2, MessageSquareQuote, HelpCircle,
  Building2, Globe2, Newspaper, PlusCircle, Trash2, Save, RefreshCw,
  UserCheck, UserPlus, Users, Copy, CheckCircle2, Send, ExternalLink, GraduationCap, Clock, Check,
  BarChart3, ClipboardList,
} from "lucide-react";
import { trpc } from "@/lib/trpc";
import AdmissionsCrmTab from "@/components/admin/AdmissionsCrmTab";
import CeoRevenueTab from "@/components/admin/CeoRevenueTab";

// Admin password is verified server-side against BLOG_ADMIN_PASSWORD.

const TABS = [
  { id: "crm", label: "Admissions CRM", icon: ClipboardList },
  { id: "revenue", label: "CEO Revenue", icon: BarChart3 },
  { id: "clients", label: "⚡ Client ID Hub", icon: UserCheck },
  { id: "settings", label: "Stats & Contact", icon: Settings2 },
  { id: "testimonials", label: "Testimonials", icon: MessageSquareQuote },
  { id: "faqs", label: "FAQs", icon: HelpCircle },
  { id: "partners", label: "Partner Universities", icon: Building2 },
  { id: "destinations", label: "Destinations", icon: Globe2 },
  { id: "news", label: "Industry News", icon: Newspaper },
] as const;

type TabId = (typeof TABS)[number]["id"];

export default function AdminDashboard() {
  const [, setLocation] = useLocation();
  const [authed, setAuthed] = useState(false);
  const [pw, setPw] = useState("");
  const [activeTab, setActiveTab] = useState<TabId>("crm");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pw.trim()) { setAuthed(true); }
    else toast.error("Please enter the admin password.");
  };

  if (!authed) return (
    <div className="min-h-screen bg-brand-subtle flex items-center justify-center p-4">
      <Card className="p-8 w-full max-w-sm border border-brand-hairline shadow-lg">
        <div className="text-center mb-6">
          <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center mx-auto mb-4">
            <LayoutDashboard className="w-7 h-7 text-accent" />
          </div>
          <h1 className="text-xl font-bold text-brand-ink">Nawins Admin Dashboard</h1>
          <p className="text-sm text-muted-foreground mt-1">Manage site content — stats, FAQs, partners, destinations & more</p>
        </div>
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-brand-ink mb-1.5 block">Admin Password</label>
            <Input type="password" value={pw} onChange={e => setPw(e.target.value)} placeholder="Enter admin password" required className="rounded-xl h-11" />
          </div>
          <Button type="submit" className="w-full h-11 rounded-xl bg-accent hover:bg-[#0C6B6E] text-white font-semibold">
            Login to Dashboard
          </Button>
        </form>
        <button onClick={() => setLocation("/admin/blog")} className="w-full text-center text-xs text-muted-foreground hover:text-accent mt-4 transition-colors">
          Go to Blog Admin instead →
        </button>
      </Card>
    </div>
  );

  return (
    <div className="min-h-screen bg-brand-subtle">
      <div className="bg-primary text-white px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-accent/30 flex items-center justify-center">
            <LayoutDashboard className="w-4 h-4 text-accent" />
          </div>
          <span className="font-semibold text-sm">Nawins Admin Dashboard</span>
        </div>
        <div className="flex items-center gap-4">
          <button onClick={() => setLocation("/admin/blog")} className="text-xs text-[#FAF8F5]/80 hover:text-white transition-colors">
            Blog Admin →
          </button>
          <button onClick={() => setLocation("/")} className="text-xs text-[#FAF8F5]/80 hover:text-white flex items-center gap-1.5 transition-colors">
            <Eye className="w-3.5 h-3.5" /> View Live Site
          </button>
          <button onClick={() => { setAuthed(false); setPw(""); }} className="text-xs text-[#FAF8F5]/80 hover:text-red-300 flex items-center gap-1.5 transition-colors">
            <LogOut className="w-3.5 h-3.5" /> Logout
          </button>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-8">
        {/* Tab nav */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-6">
          {TABS.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-shrink-0 flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                activeTab === tab.id ? "bg-primary text-white" : "bg-white text-muted-foreground border border-brand-hairline hover:bg-brand-subtle"
              }`}
            >
              <tab.icon className="w-4 h-4" /> {tab.label}
            </button>
          ))}
        </div>

        {activeTab === "crm" && <AdmissionsCrmTab password={pw} />}
        {activeTab === "revenue" && <CeoRevenueTab password={pw} />}
        {activeTab === "clients" && <ClientHubTab password={pw} />}
        {activeTab === "settings" && <SettingsTab password={pw} />}
        {activeTab === "testimonials" && <TestimonialsTab password={pw} />}
        {activeTab === "faqs" && <FaqsTab password={pw} />}
        {activeTab === "partners" && <PartnersTab password={pw} />}
        {activeTab === "destinations" && <DestinationsTab password={pw} />}
        {activeTab === "news" && <NewsTab password={pw} />}
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────────────────────
// Shared bits
// ────────────────────────────────────────────────────────────────────────

function EmptyState({ label }: { label: string }) {
  return (
    <Card className="p-10 text-center border border-brand-hairline">
      <p className="text-muted-foreground">{label}</p>
    </Card>
  );
}

// ────────────────────────────────────────────────────────────────────────
// Stats & Contact (key/value settings)
// ────────────────────────────────────────────────────────────────────────

const SETTING_FIELDS = [
  { key: "stat_visa_success", label: "Visa Approval Rate", placeholder: "98%", category: "stats" },
  { key: "stat_students_guided", label: "Students Guided", placeholder: "180+", category: "stats" },
  { key: "stat_university_partners", label: "University Partners", placeholder: "50+", category: "stats" },
  { key: "stat_uk_universities", label: "UK Universities", placeholder: "40+", category: "stats" },
  { key: "stat_destinations", label: "Study Destinations", placeholder: "11", category: "stats" },
  { key: "contact_email", label: "Email", placeholder: "info@nawinseducation.com", category: "contact" },
  { key: "contact_phone_india", label: "Phone (India)", placeholder: "+91 99437 38177", category: "contact" },
  { key: "contact_phone_uk", label: "Phone (UK)", placeholder: "+44 77780 99414", category: "contact" },
  { key: "contact_address", label: "Head Office Address", placeholder: "No 59/3 - 13/4, ...", category: "contact" },
] as const;

function SettingsTab({ password }: { password: string }) {
  const utils = trpc.useUtils?.() as any;
  const query = trpc.admin.settings.list.useQuery({ password });
  const upsertMutation = trpc.admin.settings.upsert.useMutation({
    onSuccess: () => { toast.success("Saved."); utils?.admin?.settings?.list?.invalidate?.(); },
    onError: (e: any) => toast.error(e?.message || "Failed to save."),
  });

  const valueFor = (key: string) => query.data?.find((s: any) => s.settingKey === key)?.settingValue ?? "";
  const [draft, setDraft] = useState<Record<string, string>>({});

  const save = (field: typeof SETTING_FIELDS[number]) => {
    const value = draft[field.key] !== undefined ? draft[field.key] : valueFor(field.key);
    upsertMutation.mutate({ password, settingKey: field.key, settingValue: value, label: field.label, category: field.category });
  };

  if (query.isLoading) return <p className="text-muted-foreground text-sm">Loading…</p>;

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-lg font-bold text-brand-ink mb-1">Homepage Stats</h2>
        <p className="text-sm text-muted-foreground mb-4">These numbers appear in the hero section and throughout the site.</p>
        <div className="grid sm:grid-cols-2 gap-4">
          {SETTING_FIELDS.filter(f => f.category === "stats").map(field => (
            <Card key={field.key} className="p-4 border border-brand-hairline">
              <label className="text-xs font-semibold text-brand-ink mb-1.5 block">{field.label}</label>
              <div className="flex gap-2">
                <Input
                  defaultValue={valueFor(field.key)}
                  placeholder={field.placeholder}
                  onChange={e => setDraft(d => ({ ...d, [field.key]: e.target.value }))}
                  className="rounded-lg h-10"
                />
                <Button size="sm" onClick={() => save(field)} className="rounded-lg flex-shrink-0">
                  <Save className="w-4 h-4" />
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-lg font-bold text-brand-ink mb-1">Contact Information</h2>
        <p className="text-sm text-muted-foreground mb-4">Shown on the Contact page and in the footer.</p>
        <div className="grid sm:grid-cols-2 gap-4">
          {SETTING_FIELDS.filter(f => f.category === "contact").map(field => (
            <Card key={field.key} className="p-4 border border-brand-hairline">
              <label className="text-xs font-semibold text-brand-ink mb-1.5 block">{field.label}</label>
              <div className="flex gap-2">
                <Input
                  defaultValue={valueFor(field.key)}
                  placeholder={field.placeholder}
                  onChange={e => setDraft(d => ({ ...d, [field.key]: e.target.value }))}
                  className="rounded-lg h-10"
                />
                <Button size="sm" onClick={() => save(field)} className="rounded-lg flex-shrink-0">
                  <Save className="w-4 h-4" />
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────────────────────
// Testimonials
// ────────────────────────────────────────────────────────────────────────

function TestimonialsTab({ password }: { password: string }) {
  const utils = trpc.useUtils?.() as any;
  const query = trpc.admin.testimonials.list.useQuery({ password });
  const invalidate = () => utils?.admin?.testimonials?.list?.invalidate?.();
  const createMutation = trpc.admin.testimonials.create.useMutation({ onSuccess: () => { toast.success("Added."); invalidate(); }, onError: (e: any) => toast.error(e?.message) });
  const deleteMutation = trpc.admin.testimonials.delete.useMutation({ onSuccess: () => { toast.success("Deleted."); invalidate(); } });

  const [form, setForm] = useState({ studentName: "", testimonialText: "", universityName: "", rating: 5 });

  return (
    <div className="space-y-6">
      <Card className="p-5 border border-brand-hairline">
        <h3 className="text-sm font-bold text-brand-ink mb-3">Add Testimonial</h3>
        <div className="grid sm:grid-cols-2 gap-3 mb-3">
          <Input placeholder="Student name" value={form.studentName} onChange={e => setForm(f => ({ ...f, studentName: e.target.value }))} className="rounded-lg" />
          <Input placeholder="University" value={form.universityName} onChange={e => setForm(f => ({ ...f, universityName: e.target.value }))} className="rounded-lg" />
        </div>
        <textarea placeholder="Testimonial text" value={form.testimonialText} onChange={e => setForm(f => ({ ...f, testimonialText: e.target.value }))} rows={3}
          className="w-full rounded-lg border border-brand-hairline bg-brand-subtle px-3 py-2 text-sm mb-3" />
        <Button
          onClick={() => {
            if (!form.studentName || !form.testimonialText) return toast.error("Name and text required.");
            createMutation.mutate({ password, ...form });
            setForm({ studentName: "", testimonialText: "", universityName: "", rating: 5 });
          }}
          className="rounded-lg flex items-center gap-2"
        >
          <PlusCircle className="w-4 h-4" /> Add Testimonial
        </Button>
      </Card>

      {!query.isLoading && (query.data?.length ?? 0) === 0 && <EmptyState label="No testimonials yet." />}
      <div className="space-y-3">
        {query.data?.map((t: any) => (
          <Card key={t.id} className="p-4 border border-brand-hairline flex items-start justify-between gap-4">
            <div>
              <p className="font-bold text-sm text-brand-ink">{t.studentName} {t.universityName ? `· ${t.universityName}` : ""}</p>
              <p className="text-sm text-muted-foreground mt-1">{t.testimonialText}</p>
            </div>
            <button onClick={() => deleteMutation.mutate({ password, id: t.id })} className="text-red-500 hover:bg-red-50 rounded-lg p-2 flex-shrink-0">
              <Trash2 className="w-4 h-4" />
            </button>
          </Card>
        ))}
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────────────────────
// FAQs
// ────────────────────────────────────────────────────────────────────────

function FaqsTab({ password }: { password: string }) {
  const utils = trpc.useUtils?.() as any;
  const query = trpc.admin.faqs.list.useQuery({ password });
  const invalidate = () => utils?.admin?.faqs?.list?.invalidate?.();
  const createMutation = trpc.admin.faqs.create.useMutation({ onSuccess: () => { toast.success("Added."); invalidate(); }, onError: (e: any) => toast.error(e?.message) });
  const deleteMutation = trpc.admin.faqs.delete.useMutation({ onSuccess: () => { toast.success("Deleted."); invalidate(); } });

  const [form, setForm] = useState({ question: "", answer: "", category: "General" });

  return (
    <div className="space-y-6">
      <Card className="p-5 border border-brand-hairline">
        <h3 className="text-sm font-bold text-brand-ink mb-3">Add FAQ</h3>
        <Input placeholder="Question" value={form.question} onChange={e => setForm(f => ({ ...f, question: e.target.value }))} className="rounded-lg mb-3" />
        <textarea placeholder="Answer" value={form.answer} onChange={e => setForm(f => ({ ...f, answer: e.target.value }))} rows={3}
          className="w-full rounded-lg border border-brand-hairline bg-brand-subtle px-3 py-2 text-sm mb-3" />
        <Input placeholder="Category (e.g. Visa, Admissions)" value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))} className="rounded-lg mb-3" />
        <Button
          onClick={() => {
            if (!form.question || !form.answer) return toast.error("Question and answer required.");
            createMutation.mutate({ password, ...form });
            setForm({ question: "", answer: "", category: "General" });
          }}
          className="rounded-lg flex items-center gap-2"
        >
          <PlusCircle className="w-4 h-4" /> Add FAQ
        </Button>
      </Card>

      {!query.isLoading && (query.data?.length ?? 0) === 0 && <EmptyState label="No FAQs yet." />}
      <div className="space-y-3">
        {query.data?.map((f: any) => (
          <Card key={f.id} className="p-4 border border-brand-hairline flex items-start justify-between gap-4">
            <div>
              <span className="text-[10px] font-semibold text-accent bg-brand-subtle border border-brand-hairline px-2 py-0.5 rounded-full">{f.category}</span>
              <p className="font-bold text-sm text-brand-ink mt-1.5">{f.question}</p>
              <p className="text-sm text-muted-foreground mt-1">{f.answer}</p>
            </div>
            <button onClick={() => deleteMutation.mutate({ password, id: f.id })} className="text-red-500 hover:bg-red-50 rounded-lg p-2 flex-shrink-0">
              <Trash2 className="w-4 h-4" />
            </button>
          </Card>
        ))}
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────────────────────
// Partner Universities
// ────────────────────────────────────────────────────────────────────────

function PartnersTab({ password }: { password: string }) {
  const utils = trpc.useUtils?.() as any;
  const query = trpc.admin.partnerUniversities.list.useQuery({ password });
  const invalidate = () => utils?.admin?.partnerUniversities?.list?.invalidate?.();
  const createMutation = trpc.admin.partnerUniversities.create.useMutation({ onSuccess: () => { toast.success("Added."); invalidate(); }, onError: (e: any) => toast.error(e?.message) });
  const deleteMutation = trpc.admin.partnerUniversities.delete.useMutation({ onSuccess: () => { toast.success("Deleted."); invalidate(); } });

  const [form, setForm] = useState({ name: "", domain: "" });

  return (
    <div className="space-y-6">
      <Card className="p-5 border border-brand-hairline">
        <h3 className="text-sm font-bold text-brand-ink mb-3">Add Partner University</h3>
        <p className="text-xs text-muted-foreground mb-3">"Domain" is the university's website (e.g. gre.ac.uk) — used to fetch their logo automatically. Leave blank if unsure; it will show the name as text instead.</p>
        <div className="grid sm:grid-cols-2 gap-3 mb-3">
          <Input placeholder="University name" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} className="rounded-lg" />
          <Input placeholder="Domain (e.g. gre.ac.uk)" value={form.domain} onChange={e => setForm(f => ({ ...f, domain: e.target.value }))} className="rounded-lg" />
        </div>
        <Button
          onClick={() => {
            if (!form.name) return toast.error("Name required.");
            createMutation.mutate({ password, ...form });
            setForm({ name: "", domain: "" });
          }}
          className="rounded-lg flex items-center gap-2"
        >
          <PlusCircle className="w-4 h-4" /> Add Partner
        </Button>
      </Card>

      {!query.isLoading && (query.data?.length ?? 0) === 0 && <EmptyState label="No partner universities added yet — the live site is currently showing its built-in default list." />}
      <div className="grid sm:grid-cols-2 gap-3">
        {query.data?.map((p: any) => (
          <Card key={p.id} className="p-4 border border-brand-hairline flex items-center justify-between gap-3">
            <div>
              <p className="font-bold text-sm text-brand-ink">{p.name}</p>
              <p className="text-xs text-muted-foreground">{p.domain || "No domain set"}</p>
            </div>
            <button onClick={() => deleteMutation.mutate({ password, id: p.id })} className="text-red-500 hover:bg-red-50 rounded-lg p-2 flex-shrink-0">
              <Trash2 className="w-4 h-4" />
            </button>
          </Card>
        ))}
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────────────────────
// Destinations
// ────────────────────────────────────────────────────────────────────────

function DestinationsTab({ password }: { password: string }) {
  const utils = trpc.useUtils?.() as any;
  const query = trpc.admin.destinations.list.useQuery({ password });
  const invalidate = () => utils?.admin?.destinations?.list?.invalidate?.();
  const createMutation = trpc.admin.destinations.create.useMutation({ onSuccess: () => { toast.success("Added."); invalidate(); }, onError: (e: any) => toast.error(e?.message) });
  const deleteMutation = trpc.admin.destinations.delete.useMutation({ onSuccess: () => { toast.success("Deleted."); invalidate(); } });

  const [form, setForm] = useState({ name: "", flag: "", tag: "", universityCount: "", programs: "", href: "", imageUrl: "" });

  return (
    <div className="space-y-6">
      <Card className="p-5 border border-brand-hairline">
        <h3 className="text-sm font-bold text-brand-ink mb-3">Add Destination</h3>
        <p className="text-xs text-muted-foreground mb-3">Adding here supplements the site's built-in destinations — it won't remove the existing ones.</p>
        <div className="grid sm:grid-cols-3 gap-3 mb-3">
          <Input placeholder="Country name" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} className="rounded-lg" />
          <Input placeholder="Flag emoji 🇬🇧" value={form.flag} onChange={e => setForm(f => ({ ...f, flag: e.target.value }))} className="rounded-lg" />
          <Input placeholder="Tag (e.g. PR pathway)" value={form.tag} onChange={e => setForm(f => ({ ...f, tag: e.target.value }))} className="rounded-lg" />
        </div>
        <div className="grid sm:grid-cols-3 gap-3 mb-3">
          <Input placeholder="University count (e.g. 20+)" value={form.universityCount} onChange={e => setForm(f => ({ ...f, universityCount: e.target.value }))} className="rounded-lg" />
          <Input placeholder="Programs (comma-separated)" value={form.programs} onChange={e => setForm(f => ({ ...f, programs: e.target.value }))} className="rounded-lg" />
          <Input placeholder="Link path (e.g. /study-in-x)" value={form.href} onChange={e => setForm(f => ({ ...f, href: e.target.value }))} className="rounded-lg" />
        </div>
        <Input placeholder="Image URL" value={form.imageUrl} onChange={e => setForm(f => ({ ...f, imageUrl: e.target.value }))} className="rounded-lg mb-3" />
        <Button
          onClick={() => {
            if (!form.name) return toast.error("Name required.");
            createMutation.mutate({ password, ...form });
            setForm({ name: "", flag: "", tag: "", universityCount: "", programs: "", href: "", imageUrl: "" });
          }}
          className="rounded-lg flex items-center gap-2"
        >
          <PlusCircle className="w-4 h-4" /> Add Destination
        </Button>
      </Card>

      {!query.isLoading && (query.data?.length ?? 0) === 0 && <EmptyState label="No custom destinations added yet — the live site is showing its built-in default list." />}
      <div className="grid sm:grid-cols-2 gap-3">
        {query.data?.map((d: any) => (
          <Card key={d.id} className="p-4 border border-brand-hairline flex items-center justify-between gap-3">
            <div>
              <p className="font-bold text-sm text-brand-ink">{d.flag} {d.name}</p>
              <p className="text-xs text-muted-foreground">{d.tag} · {d.universityCount}</p>
            </div>
            <button onClick={() => deleteMutation.mutate({ password, id: d.id })} className="text-red-500 hover:bg-red-50 rounded-lg p-2 flex-shrink-0">
              <Trash2 className="w-4 h-4" />
            </button>
          </Card>
        ))}
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────────────────────
// Industry News
// ────────────────────────────────────────────────────────────────────────

function NewsTab({ password }: { password: string }) {
  const query = trpc.news.list.useQuery({ limit: 20 });
  const refreshMutation = trpc.admin.news.refreshNow.useMutation({
    onSuccess: (res: any) => {
      toast.success(`Refreshed — ${res.fetched ?? 0} articles updated.`);
      query.refetch();
    },
    onError: (e: any) => toast.error(e?.message || "Refresh failed."),
  });

  return (
    <div className="space-y-6">
      <Card className="p-5 border border-brand-hairline flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-brand-ink">Industry News (The PIE News)</h3>
          <p className="text-xs text-muted-foreground mt-1">Auto-refreshes every 24 hours. Shows headline + short excerpt + link to the original article — never the full text, to respect their copyright.</p>
        </div>
        <Button onClick={() => refreshMutation.mutate({ password })} disabled={refreshMutation.isPending} className="rounded-lg flex items-center gap-2 flex-shrink-0">
          <RefreshCw className={`w-4 h-4 ${refreshMutation.isPending ? "animate-spin" : ""}`} /> Refresh Now
        </Button>
      </Card>

      {!query.isLoading && (query.data?.length ?? 0) === 0 && <EmptyState label="No articles fetched yet — click Refresh Now, or wait for the next scheduled refresh." />}
      <div className="space-y-3">
        {query.data?.map((n: any) => (
          <Card key={n.id} className="p-4 border border-brand-hairline">
            <p className="font-bold text-sm text-brand-ink">{n.title}</p>
            <p className="text-sm text-muted-foreground mt-1">{n.excerpt}</p>
            <a href={n.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-xs text-accent hover:underline mt-2 inline-block">
              {n.sourceUrl}
            </a>
          </Card>
        ))}
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────────────────────
// ⚡ INSTANT CLIENT ID HUB (B2C & B2B)
// ────────────────────────────────────────────────────────────────────────

const CLIENT_STAGES = [
  { value: "lead", label: "1. Lead Created" },
  { value: "counselling", label: "2. Profile & Counselling" },
  { value: "documents_pending", label: "3. Document Verification" },
  { value: "applied", label: "4. University Application" },
  { value: "conditional_offer", label: "5. Conditional Offer 🎉" },
  { value: "unconditional_offer", label: "6. Unconditional Offer 🎓" },
  { value: "cas_issued", label: "7. CAS Letter Issued 🇬🇧" },
  { value: "visa_approved", label: "8. Visa Approved ✈️" },
  { value: "enrolled", label: "9. Enrolled / Flown 🌟" },
] as const;

function ClientHubTab({ password }: { password: string }) {
  const [creatorType, setCreatorType] = useState<"student" | "partner">("student");
  const [subTab, setSubTab] = useState<"students" | "agencies">("students");

  // Form State
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [destination, setDestination] = useState("UK");
  const [targetProgram, setTargetProgram] = useState("");
  const [targetIntake, setTargetIntake] = useState("Sep 2026");
  const [agencyCode, setAgencyCode] = useState("");
  const [notes, setNotes] = useState("");
  const [commissionRate, setCommissionRate] = useState("15.00");
  const [city, setCity] = useState("");

  // Result display
  const [generatedResult, setGeneratedResult] = useState<{
    type: "student" | "partner";
    code: string;
    name: string;
    phone: string;
    url: string;
  } | null>(null);

  const studentsQuery = trpc.clientManager.listStudents.useQuery({ password });
  const agenciesQuery = trpc.clientManager.listAgencies.useQuery({ password });

  const createStudentMutation = trpc.clientManager.createStudent.useMutation({
    onSuccess: (data) => {
      setGeneratedResult({
        type: "student",
        code: data.studentCode,
        name: fullName,
        phone,
        url: `https://www.nawinseducation.com${data.trackingUrl}`,
      });
      toast.success(`Student ID Created: ${data.studentCode}`);
      studentsQuery.refetch();
    },
    onError: (e) => toast.error(e.message || "Failed to create student"),
  });

  const createPartnerMutation = trpc.clientManager.createPartnerAgency.useMutation({
    onSuccess: (data) => {
      setGeneratedResult({
        type: "partner",
        code: data.agencyCode,
        name: fullName,
        phone,
        url: `https://www.nawinseducation.com${data.partnerSubmitUrl}`,
      });
      toast.success(`Partner Agency Registered: ${data.agencyCode}`);
      agenciesQuery.refetch();
    },
    onError: (e) => toast.error(e.message || "Failed to register partner"),
  });

  const updateStageMutation = trpc.clientManager.updateStudentStage.useMutation({
    onSuccess: () => {
      toast.success("Application stage updated & WhatsApp sent to student!");
      studentsQuery.refetch();
    },
    onError: (e) => toast.error(e.message || "Failed to update stage"),
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (creatorType === "student") {
      createStudentMutation.mutate({
        password,
        fullName,
        email,
        phone,
        destinationCountry: destination,
        targetProgram: targetProgram || undefined,
        targetIntake,
        agencyCode: agencyCode || undefined,
        counsellorNotes: notes || undefined,
      });
    } else {
      createPartnerMutation.mutate({
        password,
        agencyName: fullName,
        contactPerson: fullName,
        email,
        phone,
        city: city || undefined,
        commissionRate,
      });
    }
  };

  const isPending = createStudentMutation.isPending || createPartnerMutation.isPending;

  return (
    <div className="space-y-8">
      {/* Top Generator Card */}
      <Card className="p-6 sm:p-8 border border-brand-hairline shadow-sm bg-gradient-to-br from-white to-brand-subtle/40 rounded-2xl">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-brand-hairline pb-5 mb-6">
          <div>
            <h2 className="text-xl font-bold text-brand-ink flex items-center gap-2">
              <UserCheck className="w-5 h-5 text-accent" />
              Instant Client ID Generator
            </h2>
            <p className="text-xs text-muted-foreground mt-0.5">
              Issue individual IDs on the spot for walk-ins, phone calls, or WhatsApp enquiries.
            </p>
          </div>

          {/* Toggle Type */}
          <div className="flex gap-1.5 p-1 bg-brand-subtle rounded-xl">
            <button
              onClick={() => { setCreatorType("student"); setGeneratedResult(null); }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                creatorType === "student" ? "bg-white text-accent shadow-sm" : "text-muted-foreground hover:text-accent"
              }`}
            >
              🎓 B2C Student
            </button>
            <button
              onClick={() => { setCreatorType("partner"); setGeneratedResult(null); }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                creatorType === "partner" ? "bg-white text-accent shadow-sm" : "text-muted-foreground hover:text-accent"
              }`}
            >
              🏢 B2B Partner Agent
            </button>
          </div>
        </div>

        {generatedResult ? (
          <div className="p-6 bg-white border border-emerald-200 rounded-2xl text-center space-y-4 shadow-sm animate-in zoom-in-95">
            <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
            <div>
              <h3 className="text-lg font-bold text-primary">
                {generatedResult.type === "student" ? "Student ID Created Successfully!" : "Partner Agency Registered!"}
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                Client: <span className="font-semibold text-primary">{generatedResult.name}</span> ({generatedResult.phone})
              </p>
            </div>

            <div className="p-4 bg-brand-subtle border border-brand-hairline rounded-xl max-w-md mx-auto">
              <span className="text-[11px] font-bold text-accent uppercase tracking-wider block">
                {generatedResult.type === "student" ? "Generated Student Code" : "Generated Agency Code"}
              </span>
              <div className="text-3xl font-mono font-extrabold text-accent mt-1">
                {generatedResult.code}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto pt-2">
              <Button
                variant="outline"
                className="flex-1 rounded-xl h-10 border-brand-hairline"
                onClick={() => {
                  navigator.clipboard.writeText(generatedResult.code);
                  toast.success("Code copied!");
                }}
              >
                <Copy className="w-4 h-4 mr-2" /> Copy ID
              </Button>
              <Button
                variant="outline"
                className="flex-1 rounded-xl h-10 border-brand-hairline"
                onClick={() => {
                  navigator.clipboard.writeText(
                    generatedResult.type === "student"
                      ? `Hello ${generatedResult.name}! Your Nawins Student ID is *${generatedResult.code}*. You can track your UK university application here: ${generatedResult.url}`
                      : `Welcome to Nawins Partner Network, ${generatedResult.name}! Your Agency ID is *${generatedResult.code}*. Submit student leads using: ${generatedResult.url}`
                  );
                  toast.success("WhatsApp text copied!");
                }}
              >
                <Send className="w-4 h-4 mr-2 text-emerald-600" /> Copy WhatsApp Msg
              </Button>
              <a href={generatedResult.url} target="_blank" rel="noreferrer" className="flex-1">
                <Button className="w-full rounded-xl h-10 bg-accent hover:bg-[#0C6B6E] text-white">
                  <ExternalLink className="w-4 h-4 mr-2" /> Open Link
                </Button>
              </a>
            </div>

            <Button
              variant="ghost"
              className="text-xs text-muted-foreground mt-2"
              onClick={() => {
                setFullName("");
                setEmail("");
                setPhone("");
                setTargetProgram("");
                setNotes("");
                setAgencyCode("");
                setCity("");
                setGeneratedResult(null);
              }}
            >
              + Onboard Another Client
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="text-xs font-semibold text-primary block mb-1">
                  {creatorType === "student" ? "Student Full Name *" : "Agency / Company Name *"}
                </label>
                <Input
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder={creatorType === "student" ? "e.g. Ramesh Kumar" : "e.g. Apex Global Academy"}
                  className="rounded-xl h-10"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-primary block mb-1">
                  Phone / WhatsApp *
                </label>
                <Input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 99437 XXXXX"
                  className="rounded-xl h-10"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-primary block mb-1">
                  Email Address *
                </label>
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="client@gmail.com"
                  className="rounded-xl h-10"
                  required
                />
              </div>
            </div>

            {creatorType === "student" ? (
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                <div>
                  <label className="text-xs font-semibold text-primary block mb-1">Destination</label>
                  <select
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className="w-full h-10 rounded-xl border border-brand-hairline bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                  >
                    <option value="UK">United Kingdom (UK)</option>
                    <option value="Canada">Canada</option>
                    <option value="Australia">Australia</option>
                    <option value="Ireland">Ireland</option>
                    <option value="Germany">Germany</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-primary block mb-1">Intake</label>
                  <select
                    value={targetIntake}
                    onChange={(e) => setTargetIntake(e.target.value)}
                    className="w-full h-10 rounded-xl border border-brand-hairline bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                  >
                    <option value="Sep 2026">Sep 2026</option>
                    <option value="Jan 2027">Jan 2027</option>
                    <option value="May 2027">May 2027</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-primary block mb-1">Target Program (Optional)</label>
                  <Input
                    value={targetProgram}
                    onChange={(e) => setTargetProgram(e.target.value)}
                    placeholder="e.g. MSc Data Science"
                    className="rounded-xl h-10"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-primary block mb-1">Referred Agent ID (Optional)</label>
                  <Input
                    value={agencyCode}
                    onChange={(e) => setAgencyCode(e.target.value.toUpperCase())}
                    placeholder="e.g. NAW-AGN-001"
                    className="rounded-xl h-10 font-mono"
                  />
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-primary block mb-1">City / Region</label>
                  <Input
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g. Tiruchengode / Namakkal"
                    className="rounded-xl h-10"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-primary block mb-1">Agreed Commission Rate (%)</label>
                  <Input
                    value={commissionRate}
                    onChange={(e) => setCommissionRate(e.target.value)}
                    placeholder="15.00"
                    className="rounded-xl h-10"
                  />
                </div>
              </div>
            )}

            <Button
              type="submit"
              disabled={isPending}
              className="w-full sm:w-auto px-8 h-11 bg-accent hover:bg-[#0C6B6E] text-white font-semibold rounded-xl transition-all shadow-sm"
            >
              {isPending
                ? "Generating ID..."
                : creatorType === "student"
                ? "⚡ Generate Student ID & Send WhatsApp"
                : "⚡ Register Partner Agency & Send WhatsApp"}
            </Button>
          </form>
        )}
      </Card>

      {/* Directory Management Table */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex gap-2 border-b pb-2">
            <button
              onClick={() => setSubTab("students")}
              className={`text-sm font-bold pb-1 transition-all ${
                subTab === "students" ? "text-accent border-b-2 border-accent" : "text-muted-foreground hover:text-primary"
              }`}
            >
              🎓 All Students ({studentsQuery.data?.length ?? 0})
            </button>
            <button
              onClick={() => setSubTab("agencies")}
              className={`text-sm font-bold pb-1 transition-all ml-4 ${
                subTab === "agencies" ? "text-accent border-b-2 border-accent" : "text-muted-foreground hover:text-primary"
              }`}
            >
              🏢 Partner Agencies ({agenciesQuery.data?.length ?? 0})
            </button>
          </div>
          <button
            onClick={() => { studentsQuery.refetch(); agenciesQuery.refetch(); }}
            className="text-xs text-accent hover:underline flex items-center gap-1"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Refresh List
          </button>
        </div>

        {subTab === "students" ? (
          <div className="bg-white rounded-2xl border border-brand-hairline overflow-x-auto shadow-sm">
            <table className="w-full text-left text-xs">
              <thead className="bg-brand-subtle border-b text-muted-foreground font-semibold uppercase tracking-wider">
                <tr>
                  <th className="p-3">Student ID</th>
                  <th className="p-3">Student Name</th>
                  <th className="p-3">Phone / Email</th>
                  <th className="p-3">Destination</th>
                  <th className="p-3">Agency</th>
                  <th className="p-3">Application Stage (Live)</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-hairline">
                {studentsQuery.data?.length === 0 && (
                  <tr>
                    <td colSpan={7} className="p-6 text-center text-muted-foreground">
                      No students created yet. Use the generator above to issue the first ID!
                    </td>
                  </tr>
                )}
                {studentsQuery.data?.map((stu: any) => (
                  <tr key={stu.id} className="hover:bg-brand-subtle/50 transition-colors">
                    <td className="p-3 font-mono font-bold text-accent">{stu.studentCode}</td>
                    <td className="p-3 font-semibold text-primary">{stu.fullName}</td>
                    <td className="p-3 text-muted-foreground">{stu.phone}<br />{stu.email}</td>
                    <td className="p-3">{stu.destinationCountry} ({stu.targetIntake})</td>
                    <td className="p-3">
                      {stu.agencyCode ? (
                        <span className="font-mono bg-brand-subtle text-accent px-2 py-0.5 rounded text-[11px]">
                          {stu.agencyCode}
                        </span>
                      ) : (
                        <span className="text-muted-foreground">Direct</span>
                      )}
                    </td>
                    <td className="p-3">
                      <select
                        value={stu.currentStage}
                        onChange={(e) =>
                          updateStageMutation.mutate({
                            password,
                            id: stu.id,
                            stage: e.target.value as any,
                          })
                        }
                        className="h-8 rounded-lg border border-brand-hairline text-xs font-semibold px-2 bg-white text-primary focus:ring-1 focus:ring-accent"
                      >
                        {CLIENT_STAGES.map((st) => (
                          <option key={st.value} value={st.value}>
                            {st.label}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="p-3 text-right">
                      <a
                        href={`/track?id=${stu.studentCode}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-accent hover:underline font-semibold"
                      >
                        <ExternalLink className="w-3.5 h-3.5" /> Track
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-brand-hairline overflow-x-auto shadow-sm">
            <table className="w-full text-left text-xs">
              <thead className="bg-brand-subtle border-b text-muted-foreground font-semibold uppercase tracking-wider">
                <tr>
                  <th className="p-3">Agency Code</th>
                  <th className="p-3">Agency Name</th>
                  <th className="p-3">Contact Person</th>
                  <th className="p-3">Contact Details</th>
                  <th className="p-3">Commission</th>
                  <th className="p-3 text-right">Dedicated Lead Link</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-hairline">
                {agenciesQuery.data?.length === 0 && (
                  <tr>
                    <td colSpan={6} className="p-6 text-center text-muted-foreground">
                      No partner agencies registered yet.
                    </td>
                  </tr>
                )}
                {agenciesQuery.data?.map((ag: any) => {
                  const leadUrl = `https://www.nawinseducation.com/partner/submit?agentId=${ag.agencyCode}`;
                  return (
                    <tr key={ag.id} className="hover:bg-brand-subtle/50 transition-colors">
                      <td className="p-3 font-mono font-bold text-accent">{ag.agencyCode}</td>
                      <td className="p-3 font-semibold text-primary">{ag.agencyName}</td>
                      <td className="p-3">{ag.contactPerson}</td>
                      <td className="p-3 text-muted-foreground">{ag.phone}<br />{ag.email}</td>
                      <td className="p-3 font-semibold text-emerald-600">{ag.commissionRate}%</td>
                      <td className="p-3 text-right space-x-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className="h-7 text-xs rounded-lg border-brand-hairline"
                          onClick={() => {
                            navigator.clipboard.writeText(leadUrl);
                            toast.success("Partner submission link copied!");
                          }}
                        >
                          <Copy className="w-3 h-3 mr-1" /> Copy Link
                        </Button>
                        <a href={`/partner/submit?agentId=${ag.agencyCode}`} target="_blank" rel="noreferrer">
                          <Button size="sm" variant="ghost" className="h-7 text-xs text-accent">
                            <ExternalLink className="w-3 h-3" />
                          </Button>
                        </a>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

