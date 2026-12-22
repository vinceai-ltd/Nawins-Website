import { useState } from "react";
import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { Card } from "@/components/ui/card";
import { ArrowRight, Globe, Star } from "lucide-react";

const PRIMARY = [
  {
    name: "United Kingdom",
    flag: "🇬🇧",
    tag: "Primary Study Destination",
    tagColor: "bg-accent text-white",
    programs: ["Business", "CS", "Engineering", "Law", "Medicine"],
    count: 120,
    href: "/study-in-uk",
    image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800&q=80",
  },
];

type Region = "All" | "Europe" | "North America & ANZ" | "Asia & Middle East";

const SECONDARY: {
  name: string;
  tag: string;
  flag: string;
  programs: string[];
  count: number;
  href: string;
  image: string;
  region: Exclude<Region, "All">;
}[] = [
  { name: "Australia", tag: "Post-study work", flag: "🇦🇺", programs: ["Nursing", "Engineering"], count: 65, href: "/study-in-australia", image: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=800&q=80", region: "North America & ANZ" },
  { name: "Canada", tag: "PR pathway", flag: "🇨🇦", programs: ["MBA", "Computer Science"], count: 80, href: "/study-in-canada", image: "https://images.unsplash.com/photo-1517935706615-2717063c2225?w=800&q=80", region: "North America & ANZ" },
  { name: "Cyprus", tag: "EU-recognised", flag: "🇨🇾", programs: ["Business", "Hospitality"], count: 12, href: "/study-in-cyprus", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80", region: "Europe" },
  { name: "France", tag: "Grandes Écoles", flag: "🇫🇷", programs: ["Fashion", "Business", "Arts"], count: 45, href: "/study-in-france", image: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=800&q=80", region: "Europe" },
  { name: "Finland", tag: "#1 Education", flag: "🇫🇮", programs: ["Technology", "Education"], count: 14, href: "/study-in-finland", image: "https://images.unsplash.com/photo-1538332576228-eb5b4c4de6f5?w=800&q=80", region: "Europe" },
  { name: "Germany", tag: "Low/no fees", flag: "🇩🇪", programs: ["Engineering", "Design"], count: 54, href: "/study-in-germany", image: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=800&q=80", region: "Europe" },
  { name: "Georgia", tag: "Affordable MBBS", flag: "🇬🇪", programs: ["Medicine", "Business"], count: 10, href: "/study-in-georgia", image: "https://images.unsplash.com/photo-1565008576549-57569a49371d?w=800&q=80", region: "Europe" },
  { name: "Ireland", tag: "EU gateway", flag: "🇮🇪", programs: ["Business", "Law"], count: 28, href: "/study-in-ireland", image: "https://images.unsplash.com/photo-1590089415225-401ed6f9db8e?w=800&q=80", region: "Europe" },
  { name: "Italy", tag: "Art & Design", flag: "🇮🇹", programs: ["Design", "Architecture"], count: 22, href: "/study-in-italy", image: "https://images.unsplash.com/photo-1529260830199-42c24126f198?w=800&q=80", region: "Europe" },
  { name: "Japan", tag: "Tech & robotics", flag: "🇯🇵", programs: ["Engineering", "Technology"], count: 18, href: "/study-in-japan", image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80", region: "Asia & Middle East" },
  { name: "Malta", tag: "English island", flag: "🇲🇹", programs: ["Business", "Tourism"], count: 8, href: "/study-in-malta", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80", region: "Europe" },
  { name: "Netherlands", tag: "English-taught", flag: "🇳🇱", programs: ["Business", "Technology"], count: 35, href: "/study-in-netherlands", image: "https://images.unsplash.com/photo-1512470876302-972faa2aa9a4?w=800&q=80", region: "Europe" },
  { name: "Spain", tag: "EU lifestyle", flag: "🇪🇸", programs: ["Business", "Tourism"], count: 30, href: "/study-in-spain", image: "https://images.unsplash.com/photo-1543783207-ec64e4d95325?w=800&q=80", region: "Europe" },
  { name: "South Korea", tag: "GKS Scholarship", flag: "🇰🇷", programs: ["Technology", "Business"], count: 20, href: "/study-in-south-korea", image: "https://images.unsplash.com/photo-1538669715315-155098f0fb1d?w=800&q=80", region: "Asia & Middle East" },
  { name: "Switzerland", tag: "Top salaries", flag: "🇨🇭", programs: ["Hospitality", "Finance"], count: 16, href: "/study-in-switzerland", image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=800&q=80", region: "Europe" },
  { name: "United States", tag: "OPT/CPT", flag: "🇺🇸", programs: ["Business", "Technology"], count: 200, href: "/study-in-usa", image: "https://images.unsplash.com/photo-1485738422979-f5c462d49f74?w=800&q=80", region: "North America & ANZ" },
  { name: "UAE", tag: "Tax-free income", flag: "🇦🇪", programs: ["Business", "Hospitality"], count: 25, href: "/study-in-uae", image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80", region: "Asia & Middle East" },
  { name: "New Zealand", tag: "Work rights", flag: "🇳🇿", programs: ["Agriculture", "Engineering"], count: 18, href: "/study-in-new-zealand", image: "https://images.unsplash.com/photo-1507699622108-4be3abd695ad?w=800&q=80", region: "North America & ANZ" },
  { name: "Sweden", tag: "Innovation hub", flag: "🇸🇪", programs: ["Engineering", "Design", "Sustainability"], count: 14, href: "/study-in-sweden", image: "https://images.unsplash.com/photo-1509356843151-3e7d96241e11?w=800&q=80", region: "Europe" },
  { name: "Singapore", tag: "Asia gateway", flag: "🇸🇬", programs: ["Business", "Computer Science", "Finance"], count: 6, href: "/study-in-singapore", image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=800&q=80", region: "Asia & Middle East" },
];

const REGIONS: Region[] = ["All", "Europe", "North America & ANZ", "Asia & Middle East"];

export default function Destinations() {
  const [, setLocation] = useLocation();
  const [selectedRegion, setSelectedRegion] = useState<Region>("All");

  const filteredSecondary =
    selectedRegion === "All"
      ? SECONDARY
      : SECONDARY.filter(d => d.region === selectedRegion);

  return (
    <section className="py-16 sm:py-20 bg-[#F7F9FB]">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 pb-6 border-b border-brand-hairline">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-accent mb-2">
              Global Reach
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-brand-ink">
              Study Destinations
            </h2>
          </div>
          <p className="text-sm sm:text-base text-muted-foreground max-w-md">
            Our flagship UK consultancy alongside 20 international study corridors across Europe, North America, Asia, and Oceania.
          </p>
        </div>

        {/* PRIMARY — Panoramic UK Editorial Showcase */}
        <div className="mb-12">
          {PRIMARY.map(d => (
            <Card
              key={d.name}
              onClick={() => setLocation(d.href)}
              className="relative rounded-2xl overflow-hidden border border-brand-hairline shadow-xl cursor-pointer group h-80 md:h-[360px]"
            >
              <img src={d.image} alt="Study in UK" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#040F23]/95 via-[#0C3752]/75 to-[#0C3752]/15" />
              <div className="absolute inset-0 flex flex-col justify-between p-7 md:p-11">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full bg-accent px-3.5 py-1 text-[11px] font-semibold tracking-wide text-white shadow-sm">
                    <Star className="w-3 h-3" /> {d.tag}
                  </span>
                  <div className="hidden sm:flex items-center gap-2">
                    {["UK Universities", "18-Mo Graduate Route (Jan 2027)", "CAS & Visa Support"].map(chip => (
                      <span key={chip} className="rounded-full brand-glass-dark px-3.5 py-1 text-[11px] font-medium text-[#FAF8F5]">
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="max-w-xl">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="rounded-md bg-white/15 backdrop-blur-sm border border-white/25 px-2.5 py-1 text-xs font-bold tracking-wider text-white">
                      UK
                    </span>
                    <h3 className="text-3xl md:text-4xl font-bold text-white">{d.name}</h3>
                  </div>
                  <p className="text-[#FAF8F5]/85 text-sm sm:text-base mb-4">{d.count}+ partner &amp; public universities · {d.programs.join(", ")}</p>
                  <span className="inline-flex items-center gap-2 text-white text-xs sm:text-sm font-semibold group-hover:text-[#7EDAD6] transition-colors">
                    Explore UK Admissions <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* SECONDARY — Clean Gallery Grid with Subtle Vignette */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-accent" />
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                International Destinations ({filteredSecondary.length})
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter destinations by region">
              {REGIONS.map(region => {
                const count = region === "All" ? SECONDARY.length : SECONDARY.filter(d => d.region === region).length;
                const active = selectedRegion === region;
                return (
                  <button
                    key={region}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedRegion(region)}
                    className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors duration-300 cursor-pointer ${
                      active
                        ? "text-white"
                        : "bg-brand-canvas text-primary border border-brand-hairline hover:border-accent hover:text-accent"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="region-filter-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-primary shadow-xs"
                      />
                    )}
                    <span className="relative z-10">{region} ({count})</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {filteredSecondary.map(d => (
              <Card
                key={d.name}
                onClick={() => setLocation(d.href)}
                className="relative rounded-xl overflow-hidden cursor-pointer group h-48 border border-brand-hairline shadow-xs hover:shadow-xl transition-all duration-300"
              >
                <img src={d.image} alt={d.name} loading="lazy" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#040F23]/95 via-[#040F23]/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <div className="flex items-center justify-between gap-1 mb-1">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="text-white font-bold text-sm sm:text-base leading-tight truncate">{d.name}</span>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-[#7EDAD6] opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                  </div>
                  <p className="text-[11px] text-[#FAF8F5]/80">{d.count}+ universities · {d.tag}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>

        <div className="text-center mt-10">
          <button
            onClick={() => setLocation("/destinations")}
            className="inline-flex items-center gap-2 rounded-full border border-accent px-8 py-3 text-sm font-semibold text-accent hover:bg-accent hover:text-white transition-all cursor-pointer"
          >
            View All Destinations <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
