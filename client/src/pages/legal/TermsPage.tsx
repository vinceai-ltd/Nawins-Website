import Navigation from "@/components/navigation/Navigation";
import Footer from "@/components/layout/Footer";
import { Scale, FileText, Users, CreditCard, AlertTriangle, Copyright, XCircle, Mail } from "lucide-react";

const SECTIONS = [
  { id: "acceptance", title: "Acceptance of Terms", icon: FileText },
  { id: "services", title: "Description of Services", icon: Scale },
  { id: "responsibilities", title: "User Responsibilities", icon: Users },
  { id: "fees", title: "Fees and Payments", icon: CreditCard },
  { id: "liability", title: "Limitation of Liability", icon: AlertTriangle },
  { id: "ip", title: "Intellectual Property", icon: Copyright },
  { id: "termination", title: "Termination", icon: XCircle },
  { id: "contact", title: "Contact Information", icon: Mail },
];

export default function Terms() {
  const lastUpdated = "December 11, 2026";

  return (
    <div className="min-h-screen bg-brand-subtle">
      <Navigation />

      <section className="relative overflow-hidden py-16 brand-hero">
        <div className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />
        <div className="container relative">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#FAF8F5] mb-4">
            <Scale className="w-3.5 h-3.5" /> Legal
          </span>
          <h1 className="text-4xl sm:text-5xl font-normal tracking-[-0.025em] text-white mb-2">Terms of Service</h1>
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
              </div>
            </aside>

            <div className="space-y-6">
              <section id="acceptance" className="rounded-2xl bg-white border border-brand-hairline p-8 shadow-sm scroll-mt-24">
                <SectionHeading num={1} icon={FileText} title="Acceptance of Terms" />
                <p className="text-muted-foreground leading-relaxed">
                  By accessing and using the Nawins Edutech website and the services provided by Nawins Edutech Private Limited, you accept and agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our website or services.
                </p>
              </section>

              <section id="services" className="rounded-2xl bg-white border border-brand-hairline p-8 shadow-sm scroll-mt-24">
                <SectionHeading num={2} icon={Scale} title="Description of Services" />
                <p className="text-muted-foreground mb-3">Nawins Edutech provides overseas education consulting services, including:</p>
                <ul className="grid sm:grid-cols-2 gap-2">
                  {["University admission counseling", "Course and destination selection guidance", "Application document preparation and submission", "Visa consultation and CAS coordination", "Test preparation guidance (IELTS, TOEFL, Duolingo)", "Pre-departure orientation and student essentials"].map(item => (
                    <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />{item}
                    </li>
                  ))}
                </ul>
              </section>

              <section id="responsibilities" className="rounded-2xl bg-white border border-brand-hairline p-8 shadow-sm scroll-mt-24">
                <SectionHeading num={3} icon={Users} title="User Responsibilities" />
                <p className="text-muted-foreground mb-3">As a user of our services, you agree to:</p>
                <ul className="grid sm:grid-cols-2 gap-2">
                  {["Provide accurate and complete information", "Submit authentic academic and identity documents", "Meet university and visa application deadlines", "Comply with university and immigration requirements", "Use our services for lawful purposes only", "Inform us promptly of any change in your circumstances"].map(item => (
                    <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />{item}
                    </li>
                  ))}
                </ul>
              </section>

              <section id="fees" className="rounded-2xl bg-white border border-brand-hairline p-8 shadow-sm scroll-mt-24">
                <SectionHeading num={4} icon={CreditCard} title="Fees and Payments" />
                <p className="text-muted-foreground mb-3">Our service fees are outlined in the service agreement provided during consultation:</p>
                <ul className="space-y-2">
                  {["Fees are non-refundable once services have been rendered", "University and visa application fees are charged separately by the relevant institution or authority", "Payment schedules and milestones are outlined in your individual service agreement", "All Nawins service fees are quoted in INR unless otherwise specified in writing"].map(item => (
                    <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />{item}
                    </li>
                  ))}
                </ul>
              </section>

              <section id="liability" className="rounded-2xl bg-amber-50 border border-amber-200 p-8 shadow-sm scroll-mt-24">
                <SectionHeading num={5} icon={AlertTriangle} title="Limitation of Liability" />
                <p className="text-amber-900/80 mb-3">Nawins Education:</p>
                <ul className="space-y-2">
                  {["Does not guarantee university admission outcomes", "Does not guarantee visa approval — final decisions rest with the relevant immigration authority", "Is not responsible for individual university admission decisions", "Is not liable for delays caused by universities, visa offices, or other third parties", "Provides expert guidance, but final application and visa decisions rest with the student and the relevant authorities"].map(item => (
                    <li key={item} className="flex items-start gap-2 text-sm text-amber-900/80">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-600 flex-shrink-0" />{item}
                    </li>
                  ))}
                </ul>
              </section>

              <section id="ip" className="rounded-2xl bg-white border border-brand-hairline p-8 shadow-sm scroll-mt-24">
                <SectionHeading num={6} icon={Copyright} title="Intellectual Property" />
                <p className="text-muted-foreground leading-relaxed">
                  All content on this website — including text, graphics, logos, and software — is the property of Nawins Edutech Private Limited and is protected by applicable copyright and trademark laws. You may not reproduce, distribute, or create derivative works from this content without our prior written consent.
                </p>
              </section>

              <section id="termination" className="rounded-2xl bg-white border border-brand-hairline p-8 shadow-sm scroll-mt-24">
                <SectionHeading num={7} icon={XCircle} title="Termination" />
                <p className="text-muted-foreground leading-relaxed">
                  We reserve the right to terminate or suspend your access to our services if you violate these Terms of Service. Upon termination, you will no longer have access to our consulting services, though any obligations incurred prior to termination (including outstanding fees) will remain in effect.
                </p>
              </section>

              <section id="contact" className="rounded-2xl bg-gradient-to-br from-[#0C3752] to-[#040F23] p-8 shadow-sm scroll-mt-24">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-[#FAF8F5]" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-white mb-2">Questions About These Terms?</h2>
                    <p className="text-[#FAF8F5]/85 text-sm mb-1">Email: <a href="mailto:info@nawinseducation.com" className="text-white underline hover:text-[#FAF8F5]">info@nawinseducation.com</a></p>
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
