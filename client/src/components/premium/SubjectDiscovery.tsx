import { useLocation } from "wouter";
import {
  ArrowRight,
  Briefcase,
  Cpu,
  BarChart3,
  Cog,
  Stethoscope,
  Scale,
  Landmark,
  Palette,
} from "lucide-react";

const SUBJECTS = [
  {
    id: "business",
    fieldId: "business",
    title: "Business & Management",
    degrees: "MBA · MSc Management · International Business",
    programs: "420+ programmes",
    icon: Briefcase,
  },
  {
    id: "computer-science",
    fieldId: "engineering",
    title: "Computer Science & AI",
    degrees: "MSc AI · Software Engineering · Cybersecurity",
    programs: "310+ programmes",
    icon: Cpu,
  },
  {
    id: "data-science",
    fieldId: "sciences",
    title: "Data Science & Analytics",
    degrees: "MSc Data Science · Business Analytics · FinTech",
    programs: "190+ programmes",
    icon: BarChart3,
  },
  {
    id: "engineering",
    fieldId: "engineering",
    title: "Engineering & Robotics",
    degrees: "Mechanical · Civil · Aerospace · Renewable Energy",
    programs: "280+ programmes",
    icon: Cog,
  },
  {
    id: "medicine",
    fieldId: "medicine",
    title: "Medicine & Healthcare",
    degrees: "MBBS · Public Health · Nursing · Pharmacy",
    programs: "150+ programmes",
    icon: Stethoscope,
  },
  {
    id: "law",
    fieldId: "law",
    title: "Law & Legal Studies",
    degrees: "LLB · LLM International Law · Corporate Law",
    programs: "140+ programmes",
    icon: Scale,
  },
  {
    id: "finance",
    fieldId: "business",
    title: "Accounting & Finance",
    degrees: "MSc Finance · Investment Banking · ACCA Track",
    programs: "210+ programmes",
    icon: Landmark,
  },
  {
    id: "design",
    fieldId: "arts",
    title: "Architecture & Design",
    degrees: "UI/UX · Urban Design · Luxury Brand Fashion",
    programs: "130+ programmes",
    icon: Palette,
  },
] as const;

/** IDP-inspired subject exploration grid routing directly to filtered university search. */
export default function SubjectDiscovery() {
  const [, setLocation] = useLocation();

  return (
    <section className="py-16 sm:py-20 bg-white border-b border-brand-hairline">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-accent mb-2">
              Find Your Field
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-primary">
              Explore Courses by Subject
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setLocation("/universities")}
            className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-primary transition-colors cursor-pointer self-start md:self-auto"
          >
            Browse all subjects <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SUBJECTS.map((subj) => {
            const Icon = subj.icon;
            return (
              <button
                key={subj.id}
                type="button"
                onClick={() => setLocation(`/universities?field=${subj.fieldId}`)}
                className="brand-card group rounded-2xl p-5 text-left flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="h-11 w-11 rounded-xl bg-[#EFF4F8] text-accent flex items-center justify-center group-hover:bg-accent group-hover:text-white transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="rounded-full bg-[#F7F9FB] border border-brand-hairline px-2.5 py-0.5 text-[11px] font-semibold text-muted-foreground">
                      {subj.programs}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-primary group-hover:text-accent transition-colors mb-1.5">
                    {subj.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                    {subj.degrees}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent">
                  View universities{" "}
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
