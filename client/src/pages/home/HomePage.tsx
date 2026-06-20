import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import Navigation from "@/components/navigation/Navigation";
import Footer from "@/components/layout/Footer";
import MotionWrapper from "@/components/animations/MotionWrapper";
import Reveal from "@/components/animations/Reveal";
import ServicesGrid from "@/components/premium/ServicesGrid";
import Destinations from "@/components/premium/Destinations";
import PartnersWall from "@/components/premium/PartnersWall";
import JourneyTimeline from "@/components/premium/JourneyTimeline";
import TestimonialsPremium from "@/components/premium/TestimonialsPremium";
import ContactFormPremium from "@/components/premium/ContactFormPremium";
import CTASection from "@/components/CTASection";
import { trpc } from "@/lib/trpc";

export default function Home() {
  const [, setLocation] = useLocation();
  const settingsQuery = trpc.siteSettings.list.useQuery();
  const setting = (key: string, fallback: string) =>
    settingsQuery.data?.find(s => s.settingKey === key)?.settingValue || fallback;

  return (
    <MotionWrapper className="min-h-screen bg-brand-subtle">
      <Navigation />

      {/* Hero Section — students about to board a flight to a new life */}
      <section className="relative overflow-hidden bg-primary pb-24 pt-20">
        <div className="pointer-events-none absolute inset-0 opacity-[0.04]" style={{
          backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 39px, #C59D50 39px, #C59D50 40px)"
        }} />

        <div className="container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-14 items-center">
            <div>
              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-8 bg-accent" />
                <span className="text-xs font-semibold uppercase tracking-[0.25em] text-accent" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                  NAWINS EDUCATION · GLOBAL EDUCATION CONSULTANTS
                </span>
              </div>

              <h1 className="mb-6 font-serif text-5xl font-medium leading-[1.05] text-white lg:text-6xl">
                Your boarding pass<br />to a global education.
              </h1>
              <p className="mb-9 max-w-lg text-lg leading-relaxed text-white/70">
                We've guided {setting("stat_students_guided", "500+")} students from Tamil Nadu and beyond onto flights to the UK, Canada, Australia and 18 other countries — with a {setting("stat_visa_success", "98%")} visa success rate.
              </p>

              <div className="mb-10 flex flex-wrap gap-3">
                <Button
                  onClick={() => setLocation("/free-assessment")}
                  className="rounded-sm bg-accent px-7 py-3 font-semibold text-primary hover:bg-accent transition-colors"
                >
                  Start your application
                </Button>
                <Button
                  onClick={() => setLocation("/book-consultation")}
                  variant="outline"
                  className="rounded-sm border-white/25 bg-transparent px-7 py-3 text-white hover:border-accent hover:text-accent transition-colors"
                >
                  Book a consultation
                </Button>
              </div>

              <div className="flex items-center gap-6 text-sm text-white/50" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                <span>EST. 2023</span>
                <span className="h-1 w-1 rounded-full bg-white/30" />
                <span>21 DESTINATIONS</span>
                <span className="h-1 w-1 rounded-full bg-white/30" />
                <span>10+ UK PARTNERS</span>
              </div>
            </div>

            {/* Hero visual — single clean photo, no overlapping clutter */}
            <div className="relative hidden lg:block">
              <div className="relative mx-auto max-w-[420px]">
                <div className="relative overflow-hidden rounded-3xl shadow-2xl h-[380px]">
                  <img
                    src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=900&q=85"
                    alt="International students on university campus"
                    className="h-full w-full object-cover"
                    onError={(e) => {
                      e.currentTarget.src = "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=900&q=80";
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/85 via-primary/5 to-transparent" />

                  {/* Bottom caption — clear of any overlapping elements */}
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <p className="font-serif text-xl font-semibold text-white mb-1">Your global future starts here</p>
                    <p className="text-sm text-white/70">21 destinations · 500+ students placed</p>
                  </div>
                </div>

                {/* Stats bar — sits cleanly below the photo, no overlap */}
                <div className="mt-4 rounded-2xl bg-[#fbf8f1] shadow-lg px-6 py-4 border border-accent/15">
                  <div className="grid grid-cols-3 gap-4 text-center">
                    {[
                      { label: "Success", value: setting("stat_visa_success", "98%") },
                      { label: "Partners", value: setting("stat_university_partners", "100+") },
                      { label: "Guided", value: setting("stat_students_guided", "500+") },
                    ].map(s => (
                      <div key={s.label}>
                        <p className="text-[10px] uppercase tracking-[0.15em] text-primary/40" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{s.label}</p>
                        <p className="font-serif text-xl font-semibold text-primary">{s.value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Premium Sections (scaffolded components) */}
      <Reveal><ServicesGrid /></Reveal>
      <Reveal delay={0.08}><Destinations /></Reveal>
      <Reveal delay={0.16}><PartnersWall /></Reveal>
      <Reveal delay={0.24}><JourneyTimeline /></Reveal>
      <Reveal delay={0.32}><TestimonialsPremium /></Reveal>
      <Reveal delay={0.36}><ContactFormPremium /></Reveal>

      {/* CTA Section */}
      <section className="py-20 bg-brand-subtle">
        <div className="container">
          <CTASection
            title="Ready to Start Your Study Abroad Journey?"
            subtitle="Get expert guidance from our counselors and turn your dreams into reality"
          />
        </div>
      </section>
      <Footer />
    </MotionWrapper>
  );
}
