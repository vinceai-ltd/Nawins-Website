import { useState } from "react";
import { useLocation } from "wouter";
import { Card } from "@/components/ui/card";
import { ArrowRight, Star } from "lucide-react";
import { APPROVED_DESTINATIONS, type DestinationGroup } from "@shared/config/destinations";
import { STATS_BY_ID } from "@shared/config/statistics";
import { trackEvent } from "@/lib/analytics";

type FilterTab = "All" | DestinationGroup;

const FILTER_TABS: FilterTab[] = [
  "All",
  "English-Speaking Destinations",
  "European Destinations",
  "Middle East",
];

export default function Destinations() {
  const [, setLocation] = useLocation();
  const [selectedGroup, setSelectedGroup] = useState<FilterTab>("All");

  const flagship = APPROVED_DESTINATIONS.find((d) => d.isFlagship) ?? APPROVED_DESTINATIONS[0];
  const secondary = APPROVED_DESTINATIONS.filter((d) => !d.isFlagship);
  const filteredSecondary =
    selectedGroup === "All"
      ? secondary
      : secondary.filter((d) => d.group === selectedGroup);

  const navigateDest = (href: string, name: string) => {
    trackEvent("destination_view", { destination: name, source: "homepage_destinations" });
    setLocation(href);
  };

  return (
    <section className="py-16 sm:py-20 bg-brand-subtle">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 pb-6 border-b border-brand-hairline">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-accent mb-2">
              {STATS_BY_ID.study_destinations?.value || "11"} Study Destinations
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-primary">
              Explore Approved Study Destinations
            </h2>
          </div>
          <p className="text-sm text-muted-foreground max-w-md">
            Personalised university shortlisting across the United Kingdom and 10 leading international study destinations.
          </p>
        </div>

        {/* Flagship UK Card */}
        <div className="mb-10">
          <div className="group rounded-2xl overflow-hidden shadow-[0_24px_56px_-20px_rgba(4,15,35,0.22)] border border-brand-hairline bg-white">
            <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1fr]">
              <div className="relative h-64 lg:h-auto min-h-[280px] overflow-hidden bg-primary">
                <img
                  src={flagship.imageUrl}
                  alt={`Study in ${flagship.name}`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#040F23]/60 via-transparent to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3.5 py-1 text-xs font-semibold text-white shadow-md">
                    <Star className="w-3.5 h-3.5" /> Flagship Destination
                  </span>
                </div>
              </div>

              <div className="p-7 md:p-10 flex flex-col justify-between bg-white">
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-3xl">{flagship.flag}</span>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-accent">
                        01 · Flagship Destination
                      </p>
                      <h3 className="text-2xl sm:text-3xl font-bold text-primary">
                        {flagship.name}
                      </h3>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                    {flagship.intro}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {[
                      `${STATS_BY_ID.uk_universities?.value || "40+"} UK Universities`,
                      "18-Mo Graduate Visa (from Jan 2027)",
                      "CAS & Visa Support",
                    ].map((chip) => (
                      <span
                        key={chip}
                        className="rounded-full border border-brand-hairline bg-[#F7F9FB] px-3 py-1 text-xs font-semibold text-primary"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => navigateDest(flagship.href, flagship.name)}
                    className="inline-flex items-center gap-2 rounded-full brand-cta px-6 py-3 text-xs font-bold text-white cursor-pointer"
                  >
                    Explore {flagship.name} <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLocation("/free-assessment")}
                    className="inline-flex items-center gap-2 rounded-full border border-brand-hairline px-5 py-3 text-xs font-bold text-primary hover:border-accent cursor-pointer"
                  >
                    Free Assessment
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Region Filter Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <h3 className="text-lg font-bold text-primary">All International Destinations</h3>
          <div className="flex flex-wrap gap-2">
            {FILTER_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setSelectedGroup(tab)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  selectedGroup === tab
                    ? "bg-primary text-white"
                    : "bg-white text-primary border border-brand-hairline hover:border-accent"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* 10 Remaining Approved Destination Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {filteredSecondary.map((d) => (
            <Card
              key={d.id}
              onClick={() => navigateDest(d.href, d.name)}
              className="group overflow-hidden border border-brand-hairline bg-white hover:border-accent hover:shadow-lg transition-all cursor-pointer flex flex-col"
            >
              <div className="relative h-32 overflow-hidden bg-primary/10">
                <img
                  src={d.imageUrl}
                  alt={`Study in ${d.name}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#040F23]/75 via-transparent to-transparent" />
                <span className="absolute bottom-2.5 left-3 text-white font-bold text-sm flex items-center gap-1.5">
                  <span>{d.flag}</span>
                  <span>{d.shortName}</span>
                </span>
              </div>
              <div className="p-3.5 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-[11px] font-semibold text-accent mb-1">{d.tag}</p>
                  <p className="text-xs text-muted-foreground line-clamp-2">{d.intakes} Intakes</p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-primary group-hover:text-accent">
                  Explore <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
