import Navigation from "@/components/navigation/Navigation";
import Footer from "@/components/layout/Footer";
import { Cookie, ShieldCheck, BarChart3, Megaphone, Settings2, Globe, Mail } from "lucide-react";

const SECTIONS = [
  { id: "what-are-cookies", title: "What Are Cookies", icon: Cookie },
  { id: "types", title: "Types of Cookies We Use", icon: Settings2 },
  { id: "managing", title: "Managing Your Preferences", icon: ShieldCheck },
  { id: "third-party", title: "Third-Party Cookies", icon: Globe },
  { id: "contact", title: "Contact Us", icon: Mail },
];

const COOKIE_TYPES = [
  {
    icon: ShieldCheck,
    title: "Strictly Necessary",
    badge: "Always On",
    color: "text-primary bg-brand-subtle border border-brand-hairline",
    desc: "Required for the website to function — page navigation, security, and remembering your cookie preferences. These cannot be disabled.",
  },
  {
    icon: BarChart3,
    title: "Analytics",
    badge: "Optional",
    color: "text-accent bg-brand-subtle border border-brand-hairline",
    desc: "Help us understand how visitors interact with our site — which pages are most useful and where students drop off in the enquiry process — so we can keep improving it.",
  },
  {
    icon: Megaphone,
    title: "Marketing",
    badge: "Optional",
    color: "text-primary bg-brand-subtle border border-brand-hairline",
    desc: "Used to show you relevant study-abroad content and remarketing, such as reminders about destinations or scholarships you've shown interest in.",
  },
];

export default function Cookies() {
  const lastUpdated = "December 11, 2026";

  const reopenPreferences = () => {
    try {
      localStorage.removeItem("nawins_cookie_consent");
    } catch {}
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-brand-subtle">
      <Navigation />

      <section className="relative overflow-hidden py-16 brand-hero">
        <div className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />
        <div className="container relative">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#FAF8F5] mb-4">
            <Cookie className="w-3.5 h-3.5" /> Legal
          </span>
          <h1 className="text-4xl sm:text-5xl font-normal tracking-[-0.025em] text-white mb-2">Cookie Policy</h1>
          <p className="text-[#FAF8F5]/85">Last updated: {lastUpdated} · Nawins Edutech Private Limited</p>
        </div>
      </section>

      <section className="py-16 bg-brand-subtle">
        <div className="container max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-10">
            <aside className="hidden lg:block">
              <div className="sticky top-24 rounded-2xl bg-white border border-brand-hairline p-5 shadow-sm">
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-muted-foreground mb-4">On This Page</p>
                <nav className="space-y-1">
                  {SECTIONS.map((s, i) => (
                    <a
                      key={s.id}
                      href={`#${s.id}`}
                      className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-muted-foreground hover:bg-brand-subtle hover:text-brand-ink transition-colors"
                    >
                      <span className="flex-shrink-0 w-5 h-5 rounded-full bg-brand-subtle text-accent text-[10px] font-bold flex items-center justify-center">{i + 1}</span>
                      {s.title}
                    </a>
                  ))}
                </nav>
                <button
                  onClick={reopenPreferences}
                  className="mt-5 w-full rounded-xl bg-accent hover:bg-[#0C6B6E] text-white text-xs font-semibold py-2.5 transition-colors"
                >
                  Manage Cookie Preferences
                </button>
              </div>
            </aside>

            <div className="space-y-6">
              <section id="what-are-cookies" className="rounded-2xl bg-white border border-brand-hairline p-8 shadow-sm scroll-mt-24">
                <SectionHeading num={1} icon={Cookie} title="What Are Cookies" />
                <p className="text-muted-foreground leading-relaxed">
                  Cookies are small text files placed on your device when you visit www.nawinseducation.com. They help us provide a better experience by remembering your preferences and understanding how visitors use our site. When you first visit, you'll see a cookie banner where you can accept, reject, or customise which categories you allow.
                </p>
              </section>

              <section id="types" className="rounded-2xl bg-white border border-brand-hairline p-8 shadow-sm scroll-mt-24">
                <SectionHeading num={2} icon={Settings2} title="Types of Cookies We Use" />
                <div className="grid sm:grid-cols-3 gap-4">
                  {COOKIE_TYPES.map(c => (
                    <div key={c.title} className="rounded-xl border border-brand-hairline p-5 bg-brand-subtle">
                      <div className={`inline-flex h-9 w-9 items-center justify-center rounded-lg mb-3 ${c.color}`}>
                        <c.icon className="w-4.5 h-4.5" />
                      </div>
                      <div className="flex items-center gap-2 mb-2">
                        <p className="font-bold text-sm text-brand-ink">{c.title}</p>
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white border border-brand-hairline text-muted-foreground">{c.badge}</span>
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed">{c.desc}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section id="managing" className="rounded-2xl bg-white border border-brand-hairline p-8 shadow-sm scroll-mt-24">
                <SectionHeading num={3} icon={ShieldCheck} title="Managing Your Preferences" />
                <p className="text-muted-foreground mb-4">
                  You're always in control of your cookie preferences on our site. You can:
                </p>
                <ul className="space-y-2 mb-5">
                  {["Reopen the cookie preference banner at any time using the button below", "Control and delete cookies directly through your browser settings", "Block cookies from specific websites in your browser's privacy settings", "Withdraw consent for analytics or marketing cookies at any time"].map(item => (
                    <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />{item}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={reopenPreferences}
                  className="rounded-xl bg-accent hover:bg-[#0C6B6E] text-white text-sm font-semibold px-6 py-3 transition-colors"
                >
                  Manage Cookie Preferences
                </button>
              </section>

              <section id="third-party" className="rounded-2xl bg-white border border-brand-hairline p-8 shadow-sm scroll-mt-24">
                <SectionHeading num={4} icon={Globe} title="Third-Party Cookies" />
                <p className="text-muted-foreground leading-relaxed">
                  Our website may use services from trusted third parties that set their own cookies — for example, website analytics providers and embedded maps or chat widgets. These third parties have their own privacy and cookie policies, which we encourage you to review.
                </p>
              </section>

              <section id="contact" className="rounded-2xl bg-gradient-to-br from-[#0C3752] to-[#040F23] p-8 shadow-sm scroll-mt-24">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-[#FAF8F5]" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-white mb-2">Questions About Cookies?</h2>
                    <p className="text-[#FAF8F5]/85 text-sm">Email: <a href="mailto:info@nawinseducation.com" className="text-white underline hover:text-[#FAF8F5]">info@nawinseducation.com</a></p>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

function SectionHeading({ num, icon: Icon, title }: { num: number; icon: any; title: string }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <span className="flex-shrink-0 w-9 h-9 rounded-xl bg-primary text-white text-sm font-bold flex items-center justify-center">{num}</span>
      <h2 className="text-xl font-bold text-brand-ink flex items-center gap-2">
        <Icon className="w-5 h-5 text-accent" /> {title}
      </h2>
    </div>
  );
}
