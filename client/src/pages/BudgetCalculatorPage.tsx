import { useMemo, useRef, useState } from "react";
import Navigation from "@/components/navigation/Navigation";
import Footer from "@/components/layout/Footer";
import StudentEnquiryForm from "@/components/shared/StudentEnquiryForm";
import { COUNTRY_COST_PROFILES, COST_DATA_LAST_UPDATED } from "@shared/costAndCountryData";
import { buildWhatsAppUrl } from "@shared/nawinsConfig";
import { trackEvent } from "@/lib/analytics";
import { Calculator, Info, MessageCircle } from "lucide-react";

function formatInr(lakhsOrRupees: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(lakhsOrRupees);
}

export default function BudgetCalculatorPage() {
  const [countryId, setCountryId] = useState("uk");
  const profile = useMemo(
    () => COUNTRY_COST_PROFILES.find((c) => c.id === countryId) ?? COUNTRY_COST_PROFILES[0],
    [countryId]
  );

  const [tuition, setTuition] = useState(profile.tuitionDefault);
  const [living, setLiving] = useState(profile.livingDefault);
  const [accommodation, setAccommodation] = useState(profile.accommodationDefault);
  const [visaFee, setVisaFee] = useState(profile.visaAndHealthFee);
  const [travel, setTravel] = useState(profile.travelDefault);
  const [insurance, setInsurance] = useState(profile.insuranceDefault);
  const [additional, setAdditional] = useState(profile.additionalDefault);
  const [scholarship, setScholarship] = useState(0);
  const startedRef = useRef(false);

  const handleCountryChange = (newId: string) => {
    const next = COUNTRY_COST_PROFILES.find((c) => c.id === newId);
    if (!next) return;
    setCountryId(newId);
    setTuition(next.tuitionDefault);
    setLiving(next.livingDefault);
    setAccommodation(next.accommodationDefault);
    setVisaFee(next.visaAndHealthFee);
    setTravel(next.travelDefault);
    setInsurance(next.insuranceDefault);
    setAdditional(next.additionalDefault);
    setScholarship(0);
    if (!startedRef.current) {
      startedRef.current = true;
      trackEvent("budget_calculator_started", { destination: next.name });
    }
    trackEvent("budget_calculator_completed", { destination: next.name });
  };

  const grossLocal =
    tuition + living + accommodation + visaFee + travel + insurance + additional;
  const netLocal = Math.max(0, grossLocal - scholarship);
  const netInr = netLocal * profile.inrRate;

  return (
    <div className="min-h-screen bg-brand-subtle pb-16 md:pb-0">
      <Navigation />

      <section className="brand-hero py-14 text-white">
        <div className="container text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 rounded-full brand-glass-dark px-4 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#7EDAD6] mb-4">
            <Calculator className="w-3.5 h-3.5" /> Financial Planning Tool
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-[-0.025em] mb-3">
            Study Abroad Budget Calculator
          </h1>
          <p className="text-white/85 text-sm sm:text-base">
            Estimate first-year tuition, living expenses, accommodation, visa fees, travel, insurance, and scholarship deductions in INR and destination currency.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="container max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-8">
          {/* Controls */}
          <div className="rounded-2xl border border-brand-hairline bg-white p-6 sm:p-8 shadow-sm space-y-6">
            <div>
              <label htmlFor="calc-country" className="block text-xs font-bold uppercase tracking-wider text-primary mb-2">
                Select Study Destination
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {COUNTRY_COST_PROFILES.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => handleCountryChange(c.id)}
                    className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition cursor-pointer ${
                      countryId === c.id
                        ? "border-accent bg-accent text-white"
                        : "border-brand-hairline bg-[#F7F9FB] text-primary hover:border-accent"
                    }`}
                  >
                    {c.name} ({c.currency})
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { label: `Annual Tuition (${profile.currency})`, val: tuition, set: setTuition, max: 60000, step: 500 },
                { label: `Living Expenses (${profile.currency})`, val: living, set: setLiving, max: 40000, step: 500 },
                { label: `Accommodation (${profile.currency})`, val: accommodation, set: setAccommodation, max: 25000, step: 250 },
                { label: `Visa & Health Surcharge (${profile.currency})`, val: visaFee, set: setVisaFee, max: 5000, step: 50 },
                { label: `Travel / Flights (${profile.currency})`, val: travel, set: setTravel, max: 5000, step: 50 },
                { label: `Health Insurance (${profile.currency})`, val: insurance, set: setInsurance, max: 3000, step: 50 },
                { label: `Additional / Books / Setup (${profile.currency})`, val: additional, set: setAdditional, max: 5000, step: 50 },
                { label: `Expected Scholarship Deduction (${profile.currency})`, val: scholarship, set: setScholarship, max: 25000, step: 250 },
              ].map((item) => (
                <div key={item.label} className="rounded-xl border border-brand-hairline bg-[#F7F9FB] p-3.5">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <label className="text-xs font-semibold text-primary">{item.label}</label>
                    <input
                      type="number"
                      min={0}
                      max={item.max}
                      step={item.step}
                      value={item.val}
                      onChange={(e) => {
                        item.set(Math.max(0, Number(e.target.value) || 0));
                        if (!startedRef.current) {
                          startedRef.current = true;
                          trackEvent("budget_calculator_started", { destination: profile.name });
                        }
                      }}
                      className="w-24 rounded-lg border border-brand-hairline bg-white px-2 py-1 text-right text-xs font-bold text-primary"
                    />
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={item.max}
                    step={item.step}
                    value={item.val}
                    onChange={(e) => item.set(Number(e.target.value))}
                    className="w-full accent-[#108184]"
                  />
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-brand-hairline bg-[#F7F9FB] p-4 flex items-start gap-2.5 text-xs text-muted-foreground">
              <Info className="w-4 h-4 text-accent shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-primary">Source &amp; Planning Assumptions</p>
                <p className="mt-0.5">{profile.sourceNote}. Indicative exchange rate used: 1 {profile.currency} ≈ ₹{profile.inrRate}. Actual costs vary by university, city, lifestyle, and bank exchange rates. Last updated: {COST_DATA_LAST_UPDATED}.</p>
              </div>
            </div>
          </div>

          {/* Summary + Enquiry */}
          <div className="space-y-6">
            <div className="rounded-2xl brand-hero p-6 sm:p-8 text-white shadow-lg">
              <p className="text-xs font-bold uppercase tracking-wider text-[#7EDAD6]">
                Estimated First-Year Total ({profile.name})
              </p>
              <p className="text-3xl sm:text-4xl font-extrabold mt-2">
                {profile.currency} {netLocal.toLocaleString("en-IN")}
              </p>
              <p className="text-lg font-bold text-[#7EDAD6] mt-1">
                ≈ {formatInr(netInr)}
              </p>

              <div className="mt-5 pt-4 border-t border-white/15 space-y-2 text-xs text-white/85">
                <div className="flex justify-between">
                  <span>Gross Estimate</span>
                  <span>{profile.currency} {grossLocal.toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between text-[#7EDAD6]">
                  <span>Scholarship Adjustment</span>
                  <span>- {profile.currency} {scholarship.toLocaleString("en-IN")}</span>
                </div>
              </div>

              <a
                href={buildWhatsAppUrl({
                  office: "india",
                  context: "budget_calculator",
                })}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("whatsapp_click", {
                    cta_location: "budget_calculator_whatsapp",
                    destination_interest: profile.name,
                  })
                }
                className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-xs font-bold text-white hover:bg-[#1fb857] transition-colors"
              >
                <MessageCircle className="w-4 h-4" /> Discuss Budget &amp; Loan Options on WhatsApp
              </a>
            </div>

            <div className="rounded-2xl border border-brand-hairline bg-white p-6 shadow-sm">
              <StudentEnquiryForm
                leadSource="Budget Calculator"
                defaultDestination={profile.name}
                whatsappContext="budget_calculator"
                title="Get a University Shortlist Within Your Budget"
                subtitle="Our counsellors will suggest universities and education loan options matching your financial plan."
              />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
