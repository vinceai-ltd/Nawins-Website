import Navigation from "@/components/navigation/Navigation";
import Footer from "@/components/layout/Footer";
import StudentEnquiryForm from "@/components/shared/StudentEnquiryForm";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { ArrowRight, Star } from "lucide-react";
import {
  APPROVED_DESTINATIONS,
  type DestinationGroup,
} from "@shared/config/destinations";
import { STATS_BY_ID } from "@shared/config/statistics";
import { trackEvent } from "@/lib/analytics";

const GROUP_ORDER: DestinationGroup[] = [
  "English-Speaking Destinations",
  "European Destinations",
  "Middle East",
];

export default function DestinationsPage() {
  const [, setLocation] = useLocation();
  const flagship = APPROVED_DESTINATIONS.find((d) => d.isFlagship) ?? APPROVED_DESTINATIONS[0];

  const openDestination = (href: string, name: string) => {
    trackEvent("destination_view", { destination: name, source: "destinations_directory" });
    setLocation(href);
  };

  return (
    <div className="min-h-screen bg-brand-subtle pb-16 md:pb-0">
      <Navigation />

      {/* Header */}
      <section className="brand-hero py-14 sm:py-18 text-white">
        <div className="container text-center max-w-3xl mx-auto">
          <span className="inline-block rounded-full brand-glass-dark px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#7EDAD6] mb-4">
            {STATS_BY_ID.study_destinations?.value || "11"} Approved Study Destinations
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-[-0.025em] mb-4">
            Study Abroad Destinations
          </h1>
          <p className="text-white/85 text-sm sm:text-base">
            Explore our {STATS_BY_ID.study_destinations?.value || "11"} approved study destinations with{" "}
            {STATS_BY_ID.university_partners?.value || "50+"} university partners — led by the United Kingdom ({STATS_BY_ID.uk_universities?.value || "40+"} UK universities).
          </p>
        </div>
      </section>

      {/* Flagship UK Spotlight */}
      <section className="py-12 bg-white border-b border-brand-hairline">
        <div className="container max-w-6xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent mb-3">
            Flagship Destination
          </p>
          <Card className="overflow-hidden border border-brand-hairline shadow-md grid grid-cols-1 lg:grid-cols-2">
            <div className="relative min-h-[260px]">
              <img
                src={flagship.imageUrl}
                alt={`Study in ${flagship.name}`}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-accent px-3.5 py-1 text-xs font-bold text-white">
                <Star className="w-3.5 h-3.5" /> Flagship
              </span>
            </div>
            <div className="p-7 sm:p-9 flex flex-col justify-between">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-primary mb-2">
                  {flagship.flag} {flagship.name}
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  {flagship.intro}
                </p>
                <div className="space-y-1.5 text-xs text-primary mb-6">
                  <p><strong>Intakes:</strong> {flagship.intakes}</p>
                  <p><strong>Estimated Tuition:</strong> {flagship.estimatedTuition}</p>
                  <p><strong>Scholarships:</strong> {flagship.scholarshipSummary}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button
                  onClick={() => openDestination(flagship.href, flagship.name)}
                  className="brand-cta rounded-full px-6 text-xs font-bold text-white cursor-pointer"
                >
                  Explore United Kingdom <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setLocation("/free-assessment")}
                  className="rounded-full text-xs font-bold cursor-pointer"
                >
                  Free Assessment
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Organised Destination Groups */}
      <section className="py-12">
        <div className="container max-w-6xl mx-auto space-y-12">
          {GROUP_ORDER.map((group) => {
            const items = APPROVED_DESTINATIONS.filter(
              (d) => !d.isFlagship && d.group === group
            );
            return (
              <div key={group}>
                <h2 className="text-xl sm:text-2xl font-bold text-primary mb-5">{group}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {items.map((dest) => (
                    <Card
                      key={dest.id}
                      className="overflow-hidden border border-brand-hairline bg-white flex flex-col hover:border-accent hover:shadow-md transition-all"
                    >
                      <div className="relative h-44 overflow-hidden">
                        <img
                          src={dest.imageUrl}
                          alt={`Study in ${dest.name}`}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#040F23]/80 via-transparent to-transparent" />
                        <div className="absolute bottom-3 left-4 text-white">
                          <p className="text-lg font-bold">
                            {dest.flag} {dest.name}
                          </p>
                          <p className="text-[11px] text-[#7EDAD6] font-semibold">{dest.tag}</p>
                        </div>
                      </div>
                      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                        <div className="space-y-2">
                          <p className="text-xs text-muted-foreground leading-relaxed">{dest.intro}</p>
                          <div className="text-[11px] text-primary space-y-1 pt-2 border-t border-brand-hairline">
                            <p><strong>Intakes:</strong> {dest.intakes}</p>
                            <p><strong>Indicative Tuition:</strong> {dest.estimatedTuition}</p>
                            <p><strong>Scholarships:</strong> {dest.scholarshipSummary}</p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button
                            onClick={() => openDestination(dest.href, dest.name)}
                            className="flex-1 rounded-full brand-cta text-white text-xs font-bold h-9 cursor-pointer"
                          >
                            Explore <ArrowRight className="w-3.5 h-3.5 ml-1" />
                          </Button>
                          <Button
                            variant="outline"
                            onClick={() => setLocation("/free-assessment")}
                            className="rounded-full text-xs font-semibold h-9 cursor-pointer"
                          >
                            Free Assessment
                          </Button>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            );
          })}

          {/* Bottom Assessment */}
          <div className="max-w-2xl mx-auto rounded-2xl border border-brand-hairline bg-white p-6 sm:p-8 shadow-sm">
            <StudentEnquiryForm
              leadSource="Destinations Directory"
              whatsappContext="destination"
              title="Not Sure Which Country Fits Your Profile?"
              subtitle="Select 'Not decided yet' and our counsellors will compare your options."
              compact
            />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
