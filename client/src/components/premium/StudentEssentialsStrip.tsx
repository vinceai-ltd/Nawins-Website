import { useLocation } from "wouter";
import { ArrowRight, Building2, Landmark, ShieldCheck, WalletCards } from "lucide-react";

const ESSENTIALS = [
  {
    title: "Education Loans",
    tag: "HDFC Credila & Banks",
    desc: "Fast-track collateral and non-collateral education loan guidance with dedicated bank coordination for offer holders.",
    cta: "Check Loan Options",
    href: "/scholarships",
    icon: Landmark,
  },
  {
    title: "Student Accommodation",
    tag: "Verified Campus Housing",
    desc: "Compare curated university halls and private student residences near UK, European, and global campuses before you fly.",
    cta: "Explore Housing",
    href: "/student-essentials",
    icon: Building2,
  },
  {
    title: "CAS & UKVI Visa Guidance",
    tag: "Structured Compliance Review",
    desc: "Document checklists, financial maintenance checks, and credibility interview preparation aligned with current UKVI guidance.",
    cta: "View Visa Support",
    href: "/visa-guidance",
    icon: ShieldCheck,
  },
  {
    title: "Health Cover, Forex & Arrival",
    tag: "Pre-Departure Ready",
    desc: "IHS health surcharge setup, zero-markup student forex cards, UK SIM activation, and post-arrival settlement check-ins.",
    cta: "See Arrival Checklist",
    href: "/student-essentials",
    icon: WalletCards,
  },
] as const;

/** IDP-inspired Student Essentials showcase tailored to Nawins Education services. */
export default function StudentEssentialsStrip() {
  const [, setLocation] = useLocation();

  return (
    <section className="py-16 sm:py-20 bg-white border-b border-brand-hairline">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-accent mb-2">
              Beyond Admissions
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-primary">
              Student Essentials for Every Step
            </h2>
          </div>
          <p className="text-sm text-muted-foreground max-w-md">
            Everything you need once your offer arrives — from loan disbursements and visa shields to safe accommodation abroad.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ESSENTIALS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                onClick={() => setLocation(item.href)}
                className="brand-card group rounded-2xl p-6 flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <div className="h-12 w-12 rounded-2xl bg-[#0C3752] text-white flex items-center justify-center group-hover:bg-[#108184] transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="rounded-full bg-[#EFF4F8] px-3 py-1 text-[11px] font-semibold text-accent">
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-primary mb-2 group-hover:text-accent transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-brand-hairline flex items-center justify-between text-xs font-bold text-accent">
                  <span>{item.cta}</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
