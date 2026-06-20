import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { useLocation } from "wouter";
import { toast } from "sonner";
import {
  LayoutDashboard, LogOut, Eye, Settings2, MessageSquareQuote, HelpCircle,
  Building2, Globe2, Newspaper, PlusCircle, Trash2, Save, RefreshCw,
} from "lucide-react";
import { trpc } from "@/lib/trpc";

// NOTE: shares the same password as the blog admin (BLOG_ADMIN_PASSWORD on
// the server). Change both before client handover.
const ADMIN_PASSWORD = "Nawins@Admin2026";

const TABS = [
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
  const [activeTab, setActiveTab] = useState<TabId>("settings");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pw === ADMIN_PASSWORD) { setAuthed(true); toast.success("Logged in successfully."); }
    else toast.error("Incorrect password. Please try again.");
  };

  if (!authed) return (
    <div className="min-h-screen bg-brand-subtle flex items-center justify-center p-4">
      <Card className="p-8 w-full max-w-sm border border-blue-100 shadow-lg">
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
          <Button type="submit" className="w-full h-11 rounded-xl bg-gradient-to-r from-brand-blue-dark to-brand-blue text-white font-semibold">
            Login to Dashboard
          </Button>
        </form>
        <button onClick={() => setLocation("/admin/blog")} className="w-full text-center text-xs text-muted-foreground hover:text-brand-blue mt-4 transition-colors">
          Go to Blog Admin instead →
        </button>
      </Card>
    </div>
  );

  return (
    <div className="min-h-screen bg-brand-subtle">
      <div className="bg-primary text-white px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center">
            <LayoutDashboard className="w-4 h-4 text-accent" />
          </div>
          <span className="font-semibold text-sm">Nawins Admin Dashboard</span>
        </div>
        <div className="flex items-center gap-4">
          <button onClick={() => setLocation("/admin/blog")} className="text-xs text-blue-200 hover:text-white transition-colors">
            Blog Admin →
          </button>
          <button onClick={() => setLocation("/")} className="text-xs text-blue-200 hover:text-white flex items-center gap-1.5 transition-colors">
            <Eye className="w-3.5 h-3.5" /> View Live Site
          </button>
          <button onClick={() => { setAuthed(false); setPw(""); }} className="text-xs text-blue-200 hover:text-red-300 flex items-center gap-1.5 transition-colors">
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
                activeTab === tab.id ? "bg-primary text-white" : "bg-white text-muted-foreground border border-blue-100 hover:bg-brand-subtle"
              }`}
            >
              <tab.icon className="w-4 h-4" /> {tab.label}
            </button>
          ))}
        </div>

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
    <Card className="p-10 text-center border border-blue-100">
      <p className="text-muted-foreground">{label}</p>
    </Card>
  );
}

// ────────────────────────────────────────────────────────────────────────
// Stats & Contact (key/value settings)
// ────────────────────────────────────────────────────────────────────────

const SETTING_FIELDS = [
  { key: "stat_visa_success", label: "Visa Success Rate", placeholder: "98%", category: "stats" },
  { key: "stat_students_guided", label: "Students Guided", placeholder: "500+", category: "stats" },
  { key: "stat_university_partners", label: "University Partners", placeholder: "100+", category: "stats" },
  { key: "stat_destinations", label: "Total Destinations", placeholder: "21", category: "stats" },
  { key: "contact_email", label: "Email", placeholder: "info@nawinsedutech.com", category: "contact" },
  { key: "contact_phone_india", label: "Phone (India)", placeholder: "+91 99437 38177", category: "contact" },
  { key: "contact_phone_uk", label: "Phone (UK)", placeholder: "+44 77780 99414", category: "contact" },
  { key: "contact_phone_uae", label: "Phone (UAE)", placeholder: "+971 58 992 2059", category: "contact" },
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
            <Card key={field.key} className="p-4 border border-blue-100">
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
            <Card key={field.key} className="p-4 border border-blue-100">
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
      <Card className="p-5 border border-blue-100">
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
          <Card key={t.id} className="p-4 border border-blue-100 flex items-start justify-between gap-4">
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
      <Card className="p-5 border border-blue-100">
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
          <Card key={f.id} className="p-4 border border-blue-100 flex items-start justify-between gap-4">
            <div>
              <span className="text-[10px] font-semibold text-accent bg-amber-50 px-2 py-0.5 rounded-full">{f.category}</span>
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
      <Card className="p-5 border border-blue-100">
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
          <Card key={p.id} className="p-4 border border-blue-100 flex items-center justify-between gap-3">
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
      <Card className="p-5 border border-blue-100">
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
          <Card key={d.id} className="p-4 border border-blue-100 flex items-center justify-between gap-3">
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
      <Card className="p-5 border border-blue-100 flex items-center justify-between">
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
          <Card key={n.id} className="p-4 border border-blue-100">
            <p className="font-bold text-sm text-brand-ink">{n.title}</p>
            <p className="text-sm text-muted-foreground mt-1">{n.excerpt}</p>
            <a href={n.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-xs text-brand-blue hover:underline mt-2 inline-block">
              {n.sourceUrl}
            </a>
          </Card>
        ))}
      </div>
    </div>
  );
}
