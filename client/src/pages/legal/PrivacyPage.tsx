import Navigation from "@/components/navigation/Navigation";
import Footer from "@/components/layout/Footer";
import Logo from "@/components/shared/Logo";
import { Shield, User, Database, Lock, Mail, Share2, UserCheck, FileCheck } from "lucide-react";

const SECTIONS = [
  { id: "introduction", title: "Introduction", icon: FileCheck },
  { id: "information-we-collect", title: "Information We Collect", icon: User },
  { id: "how-we-use", title: "How We Use Your Information", icon: Database },
  { id: "information-sharing", title: "Information Sharing", icon: Share2 },
  { id: "data-security", title: "Data Security", icon: Lock },
  { id: "your-rights", title: "Your Rights", icon: UserCheck },
  { id: "contact", title: "Contact Us", icon: Mail },
];

export default function Privacy() {
  const lastUpdated = "December 11, 2026";

  return (
    <div className="min-h-screen bg-brand-subtle">
      <Navigation />

      {/* Hero — with a clear, larger brand mark */}
      <section className="relative overflow-hidden py-16 brand-hero">
        <div className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />
        <div className="container relative">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-6">
            <div className="relative flex-shrink-0">
              <div className="absolute inset-0 rounded-2xl bg-accent/25 blur-md" />
              <div className="relative h-20 w-20 rounded-2xl bg-white/95 p-2.5 shadow-lg">
                <Logo variant="primary" className="w-full h-full object-contain" width={80} height={80} />
              </div>
            </div>
            <div className="text-center sm:text-left">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#FAF8F5] mb-3">
                <Shield className="w-3.5 h-3.5" /> Legal
              </span>
              <h1 className="text-4xl sm:text-5xl font-normal tracking-[-0.025em] text-white mb-2">Privacy Policy</h1>
              <p className="text-[#FAF8F5]/85">Last updated: {lastUpdated} · Nawins Edutech Private Limited</p>
            </div>
          </div>
        </div>
      </section>

      {/* Content with sticky TOC */}
      <section className="py-16 bg-brand-subtle">
        <div className="container max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-10">
            {/* Sticky table of contents */}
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
              </div>
            </aside>

            {/* Sections */}
            <div className="space-y-6">
              <section id="introduction" className="rounded-2xl bg-white border border-brand-hairline p-8 shadow-sm scroll-mt-24">
                <SectionHeading num={1} icon={FileCheck} title="Introduction" />
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  Nawins Edutech Private Limited ("we," "our," or "us", operating as Nawins Education) is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit www.nawinseducation.com or use our overseas education consulting services.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  By accessing our website or providing your information to us, you agree to the collection and use of information in accordance with this policy. If you do not agree, please discontinue use of our website and services.
                </p>
              </section>

              <section id="information-we-collect" className="rounded-2xl bg-white border border-brand-hairline p-8 shadow-sm scroll-mt-24">
                <SectionHeading num={2} icon={User} title="Information We Collect" />

                <h3 className="text-base font-semibold text-brand-ink mb-3 mt-2">Personal Information</h3>
                <p className="text-muted-foreground mb-3">We may collect personal information that you voluntarily provide, including:</p>
                <ul className="grid sm:grid-cols-2 gap-2 mb-6">
                  {["Name and contact details (email, phone, address)", "Educational background and academic records", "Passport and identification details", "Financial information for payment processing", "Communication preferences", "CAS and visa application documents"].map(item => (
                    <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />{item}
                    </li>
                  ))}
                </ul>

                <h3 className="text-base font-semibold text-brand-ink mb-3">Automatically Collected Information</h3>
                <p className="text-muted-foreground mb-3">When you visit our website, we automatically collect:</p>
                <ul className="grid sm:grid-cols-2 gap-2">
                  {["Device and browser information", "IP address and approximate location", "Pages visited and time spent on site", "Referring website addresses", "Cookies and similar tracking technologies (see our Cookie Policy)"].map(item => (
                    <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />{item}
                    </li>
                  ))}
                </ul>
              </section>

              <section id="how-we-use" className="rounded-2xl bg-white border border-brand-hairline p-8 shadow-sm scroll-mt-24">
                <SectionHeading num={3} icon={Database} title="How We Use Your Information" />
                <p className="text-muted-foreground mb-3">We use the information we collect to:</p>
                <ul className="space-y-2">
                  {["Provide overseas education counseling and consulting services", "Process and track university applications and offers", "Coordinate visa documentation and CAS issuance", "Send application updates, deadline reminders, and important communications", "Improve our website, services, and student experience", "Send marketing communications, with your consent, about new destinations or scholarships", "Comply with applicable legal and regulatory obligations"].map(item => (
                    <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />{item}
                    </li>
                  ))}
                </ul>
              </section>

              <section id="information-sharing" className="rounded-2xl bg-white border border-brand-hairline p-8 shadow-sm scroll-mt-24">
                <SectionHeading num={4} icon={Share2} title="Information Sharing" />
                <p className="text-muted-foreground mb-3">We may share your information with:</p>
                <ul className="space-y-2">
                  {["Universities and educational institutions, strictly for application and admission purposes", "Service providers who support our operations (e.g. document verification, payment processing)", "Legal or regulatory authorities, where required by law", "Visa and immigration bodies, as necessary to process your application", "Business partners, only with your explicit consent"].map(item => (
                    <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />{item}
                    </li>
                  ))}
                </ul>
                <p className="text-muted-foreground mt-4 text-sm">
                  We do not sell your personal information to third parties.
                </p>
              </section>

              <section id="data-security" className="rounded-2xl bg-white border border-brand-hairline p-8 shadow-sm scroll-mt-24">
                <SectionHeading num={5} icon={Lock} title="Data Security" />
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-subtle flex items-center justify-center flex-shrink-0">
                    <Lock className="w-5 h-5 text-accent" />
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    We implement appropriate technical and organisational security measures — including encrypted storage and restricted internal access — to protect your personal information. However, no method of transmission over the Internet is 100% secure, and we cannot guarantee absolute security.
                  </p>
                </div>
              </section>

              <section id="your-rights" className="rounded-2xl bg-white border border-brand-hairline p-8 shadow-sm scroll-mt-24">
                <SectionHeading num={6} icon={UserCheck} title="Your Rights" />
                <p className="text-muted-foreground mb-3">You have the right to:</p>
                <ul className="grid sm:grid-cols-2 gap-2">
                  {["Access the personal information we hold about you", "Request correction of inaccurate or outdated data", "Request deletion of your data", "Object to or restrict certain processing", "Withdraw consent at any time", "Request a portable copy of your data"].map(item => (
                    <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />{item}
                    </li>
                  ))}
                </ul>
              </section>

              <section id="contact" className="rounded-2xl bg-gradient-to-br from-[#0C3752] to-[#040F23] p-8 shadow-sm scroll-mt-24">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-[#FAF8F5]" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-white mb-2">Questions About This Policy?</h2>
                    <p className="text-[#FAF8F5]/85 text-sm mb-1">Email: <a href="mailto:privacy@nawinseducation.com" className="text-white underline hover:text-[#FAF8F5]">privacy@nawinseducation.com</a></p>
                    <p className="text-[#FAF8F5]/85 text-sm">No 59/3 - 13/4, 3rd Floor, HDFC Bank Upstairs, Marappa Gounder Plaza, West Car Street, Tiruchengode, Namakkal – 637211</p>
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
