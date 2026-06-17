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

export default function Home() {
  const [, setLocation] = useLocation();

  return (
    <MotionWrapper className="min-h-screen bg-[#f7f9ff]">
      <Navigation />

      {/* Hero Section — Boarding Pass signature: students are about to board a flight to a new life */}
      <section className="relative overflow-hidden bg-[#040F23] pb-24 pt-20">
        <div className="pointer-events-none absolute inset-0 opacity-[0.04]" style={{
          backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 39px, #C59D50 39px, #C59D50 40px)"
        }} />

        <div className="container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-14 items-center">
            <div>
              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-8 bg-[#C59D50]" />
                <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C59D50]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                  NAWINS EDUCATION · TIRUCHENGODE
                </span>
              </div>

              <h1 className="mb-6 font-serif text-5xl font-medium leading-[1.05] text-white lg:text-6xl">
                Your boarding pass<br />to a global education.
              </h1>
              <p className="mb-9 max-w-lg text-lg leading-relaxed text-white/70">
                We've guided 500+ students from Tiruchengode and beyond onto flights to the UK, Canada, Australia and 16 other countries — with a 95% visa success rate.
              </p>

              <div className="mb-10 flex flex-wrap gap-3">
                <Button
                  onClick={() => setLocation("/free-assessment")}
                  className="rounded-sm bg-[#C59D50] px-7 py-3 font-semibold text-[#040F23] hover:bg-[#d4af63] transition-colors"
                >
                  Start your application
                </Button>
                <Button
                  onClick={() => setLocation("/book-consultation")}
                  variant="outline"
                  className="rounded-sm border-white/25 bg-transparent px-7 py-3 text-white hover:border-[#C59D50] hover:text-[#C59D50] transition-colors"
                >
                  Book a consultation
                </Button>
              </div>

              <div className="flex items-center gap-6 text-sm text-white/50" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                <span>EST. 2023</span>
                <span className="h-1 w-1 rounded-full bg-white/30" />
                <span>19 DESTINATIONS</span>
                <span className="h-1 w-1 rounded-full bg-white/30" />
                <span>10+ UK PARTNERS</span>
              </div>
            </div>

            {/* The Boarding Pass card — signature element */}
            <div className="relative hidden lg:block">
              <div className="relative mx-auto max-w-sm rotate-1 rounded-2xl bg-[#fbf8f1] p-0 shadow-2xl">
                <div className="flex items-center justify-between border-b border-dashed border-[#040F23]/15 px-6 py-4">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#040F23]/50" style={{ fontFamily: "'JetBrains Mono', monospace" }}>Boarding pass</p>
                    <p className="font-serif text-lg font-semibold text-[#040F23]">Nawins Education</p>
                  </div>
                  <span className="rounded-full bg-[#C59D50]/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-[#a87f33]">Confirmed</span>
                </div>

                <div className="grid grid-cols-2 gap-6 px-6 py-6">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.15em] text-[#040F23]/40" style={{ fontFamily: "'JetBrains Mono', monospace" }}>From</p>
                    <p className="font-serif text-2xl font-semibold text-[#040F23]">TRY</p>
                    <p className="text-xs text-[#040F23]/50">Tiruchengode</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] uppercase tracking-[0.15em] text-[#040F23]/40" style={{ fontFamily: "'JetBrains Mono', monospace" }}>To</p>
                    <p className="font-serif text-2xl font-semibold text-[#040F23]">Your future</p>
                    <p className="text-xs text-[#040F23]/50">19 destinations</p>
                  </div>
                </div>

                <div className="relative flex items-center px-6">
                  <span className="h-2 w-2 rounded-full bg-[#f7f9ff]" />
                  <span className="mx-1 h-px flex-1 border-t border-dashed border-[#040F23]/20" />
                  <span className="h-2 w-2 rounded-full bg-[#f7f9ff]" />
                </div>

                <div className="grid grid-cols-3 gap-3 px-6 py-6">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.15em] text-[#040F23]/40" style={{ fontFamily: "'JetBrains Mono', monospace" }}>Success</p>
                    <p className="font-serif text-xl font-semibold text-[#040F23]">95%</p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.15em] text-[#040F23]/40" style={{ fontFamily: "'JetBrains Mono', monospace" }}>Partners</p>
                    <p className="font-serif text-xl font-semibold text-[#040F23]">100+</p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.15em] text-[#040F23]/40" style={{ fontFamily: "'JetBrains Mono', monospace" }}>Guided</p>
                    <p className="font-serif text-xl font-semibold text-[#040F23]">500+</p>
                  </div>
                </div>

                <div className="border-t border-dashed border-[#040F23]/15 px-6 py-3">
                  <p className="text-[10px] tracking-[0.3em] text-[#040F23]/30" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                    ✈ NWNS-2026-EDU ✈ GATE: COUNSELLING ✈
                  </p>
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
      <section className="py-20 bg-[#f7f9ff]">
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
