import { useState } from "react";
import Navigation from "@/components/navigation/Navigation";
import Footer from "@/components/layout/Footer";
import StudentEnquiryForm from "@/components/shared/StudentEnquiryForm";
import { COUNTRY_COST_PROFILES, COST_DATA_LAST_UPDATED } from "@shared/costAndCountryData";
import { VISA_POLICIES } from "@shared/visaGuidance";
import { CheckCircle2, ExternalLink, Scale } from "lucide-react";

export default function CountryComparisonPage() {
  const [selectedIds, setSelectedIds] = useState<string[]>(["uk", "germany", "ireland"]);

  const toggleCountry = (id: string) => {
    if (selectedIds.includes(id)) {
      if (selectedIds.length > 1) {
        setSelectedIds(selectedIds.filter((x) => x !== id));
      }
      return;
    }
    if (selectedIds.length < 3) {
      setSelectedIds([...selectedIds, id]);
    } else {
      setSelectedIds([...selectedIds.slice(1), id]);
    }
  };

  const compared = selectedIds
    .map((id) => COUNTRY_COST_PROFILES.find((c) => c.id === id))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  return (
    <div className="min-h-screen bg-brand-subtle pb-16 md:pb-0">
      <Navigation />

      <section className="brand-hero py-14 text-white">
        <div className="container text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 rounded-full brand-glass-dark px-4 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#7EDAD6] mb-4">
            <Scale className="w-3.5 h-3.5" /> Side-by-Side Comparison
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-[-0.025em] mb-3">
            Compare Study Abroad Countries
          </h1>
          <p className="text-white/85 text-sm sm:text-base">
            Select up to 3 countries to compare indicative tuition, living costs, course duration, entry criteria, scholarships, and official post-study work guidance.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="container max-w-6xl mx-auto space-y-8">
          {/* Selector */}
          <div className="rounded-2xl border border-brand-hairline bg-white p-5 flex flex-wrap items-center gap-2.5">
            <span className="text-xs font-bold uppercase tracking-wider text-primary mr-2">
              Compare up to 3:
            </span>
            {COUNTRY_COST_PROFILES.map((c) => {
              const active = selectedIds.includes(c.id);
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => toggleCountry(c.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition cursor-pointer ${
                    active
                      ? "bg-primary text-white"
                      : "bg-[#F7F9FB] text-primary border border-brand-hairline hover:border-accent"
                  }`}
                >
                  {active && <CheckCircle2 className="w-3.5 h-3.5 text-[#7EDAD6]" />}
                  {c.name}
                </button>
              );
            })}
          </div>

          {/* Comparison Table */}
          <div className="rounded-2xl border border-brand-hairline bg-white overflow-x-auto shadow-sm">
            <table className="w-full text-left border-collapse min-w-[640px]">
              <thead>
                <tr className="bg-[#0C3752] text-white">
                  <th className="p-4 text-xs font-bold uppercase tracking-wider w-48">Criteria</th>
                  {compared.map((c) => (
                    <th key={c.id} className="p-4 text-sm font-bold">
                      {c.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-hairline text-xs sm:text-sm">
                <tr>
                  <td className="p-4 font-semibold text-primary bg-[#F7F9FB]">Estimated Tuition / Year</td>
                  {compared.map((c) => (
                    <td key={c.id} className="p-4 text-muted-foreground">
                      {c.currency} {c.tuitionMin.toLocaleString()} – {c.tuitionMax.toLocaleString()}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-primary bg-[#F7F9FB]">Estimated Living / Year</td>
                  {compared.map((c) => (
                    <td key={c.id} className="p-4 text-muted-foreground">
                      {c.currency} {c.livingMin.toLocaleString()} – {c.livingMax.toLocaleString()}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-primary bg-[#F7F9FB]">Course Duration</td>
                  {compared.map((c) => (
                    <td key={c.id} className="p-4 text-muted-foreground">{c.courseDuration}</td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-primary bg-[#F7F9FB]">Entry Requirements</td>
                  {compared.map((c) => (
                    <td key={c.id} className="p-4 text-muted-foreground">{c.entryRequirements}</td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-primary bg-[#F7F9FB]">Scholarships</td>
                  {compared.map((c) => (
                    <td key={c.id} className="p-4 text-muted-foreground">{c.scholarshipAvailability}</td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-primary bg-[#F7F9FB]">Language Requirements</td>
                  {compared.map((c) => (
                    <td key={c.id} className="p-4 text-muted-foreground">{c.languageRequirements}</td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-primary bg-[#F7F9FB]">Official Post-Study Work</td>
                  {compared.map((c) => {
                    const visa = VISA_POLICIES[c.id];
                    return (
                      <td key={c.id} className="p-4 text-muted-foreground space-y-1.5">
                        <p className="font-semibold text-primary">{visa?.postStudyWorkBadge}</p>
                        <p className="text-xs">{visa?.postStudyWorkSummary}</p>
                        {visa && (
                          <a
                            href={visa.officialSourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-accent hover:underline"
                          >
                            {visa.officialSourceLabel} <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </td>
                    );
                  })}
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-primary bg-[#F7F9FB]">Application Timelines</td>
                  {compared.map((c) => (
                    <td key={c.id} className="p-4 text-muted-foreground">{c.applicationTimeline}</td>
                  ))}
                </tr>
              </tbody>
            </table>
            <p className="px-4 py-3 text-[11px] text-muted-foreground bg-[#F7F9FB] border-t border-brand-hairline">
              Last reviewed: {COST_DATA_LAST_UPDATED}. Visa and fee policies are subject to official government and university updates.
            </p>
          </div>

          {/* Contextual Enquiry */}
          <div className="max-w-2xl mx-auto rounded-2xl border border-brand-hairline bg-white p-6 sm:p-8 shadow-sm">
            <StudentEnquiryForm
              leadSource="Country Comparison"
              whatsappContext="destination"
              title="Need Help Choosing Between These Countries?"
              subtitle="Share your profile and a counsellor will compare your admission and budget options."
              compact
            />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
