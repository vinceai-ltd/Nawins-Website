import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { ADMISSIONS_CONFIG } from "@shared/config/admissions";
import { buildWhatsAppUrl } from "@shared/nawinsConfig";
import { trackEvent } from "@/lib/analytics";
import { ArrowRight, CheckCircle2, MessageCircle, Pause, Play } from "lucide-react";

const DESKTOP_VIDEO_SRC = "/media/videos/hero-campus-desktop.mp4";
const MOBILE_VIDEO_SRC = "/media/videos/hero-campus-mobile.mp4";
const POSTER_SRC = "/media/posters/hero-campus-poster.webp";

export default function CinematicVideoHero() {
  const [, setLocation] = useLocation();
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );
  const [saveData, setSaveData] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const conn = (navigator as any)?.connection;
    if (conn?.saveData) setSaveData(true);
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const shouldDisableVideo = Boolean(prefersReducedMotion || saveData || videoFailed);
  const videoSrc = isMobile ? MOBILE_VIDEO_SRC : DESKTOP_VIDEO_SRC;

  // Pause when outside viewport or when tab is inactive
  useEffect(() => {
    const video = videoRef.current;
    const section = sectionRef.current;
    if (!video || !section || shouldDisableVideo) return;

    const syncPlayback = (inView: boolean) => {
      if (document.hidden || !inView || userPaused) {
        video.pause();
        setIsPlaying(false);
      } else {
        video
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      }
    };

    let currentlyInView = true;
    const observer = new IntersectionObserver(
      (entries) => {
        currentlyInView = Boolean(entries[0]?.isIntersecting);
        syncPlayback(currentlyInView);
      },
      { threshold: 0.15 }
    );
    observer.observe(section);

    const onVisibility = () => syncPlayback(currentlyInView);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [shouldDisableVideo, userPaused, videoSrc]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      setUserPaused(false);
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    } else {
      setUserPaused(true);
      video.pause();
      setIsPlaying(false);
    }
  };

  const scrollToAssessment = (ctaLocation: string) => {
    trackEvent("homepage_cta_click", { cta_location: ctaLocation });
    document.getElementById("quick-eligibility")?.scrollIntoView({ behavior: "smooth" });
  };

  const whatsappUrl = buildWhatsAppUrl({ office: "india", context: "homepage" });

  return (
    <section
      ref={sectionRef}
      aria-label="Study Abroad 2027 Cinematic Hero"
      className="relative w-full min-h-[85vh] flex items-center overflow-hidden bg-[#040F23] text-white"
    >
      {/* Background Poster (always present immediately; video layers cleanly on top) */}
      <img
        src={POSTER_SRC}
        alt="International university campus and students"
        className="absolute inset-0 h-full w-full object-cover"
        loading="eager"
        decoding="async"
      />

      {!shouldDisableVideo && (
        <video
          ref={videoRef}
          key={videoSrc}
          src={videoSrc}
          poster={POSTER_SRC}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          onError={() => setVideoFailed(true)}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}

      {/* Premium Dark Navy Gradient Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#040F23]/92 via-[#040F23]/78 to-[#0C3752]/55"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#040F23]/85 via-transparent to-[#040F23]/40"
      />

      {/* Decorative Large "2027" Background Watermark (~7% opacity) */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute right-6 bottom-6 lg:right-12 lg:bottom-10 font-extrabold text-[8rem] sm:text-[12rem] lg:text-[16rem] leading-none tracking-tighter text-white/[0.07]"
      >
        {ADMISSIONS_CONFIG.watermarkYear}
      </div>

      {/* Main Content Container */}
      <div className="container relative z-10 py-14 sm:py-16 lg:py-20">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8">
          {/* Upper-Right on Desktop / Above Main Heading on Mobile: Admissions Open 2027 Watermark */}
          {ADMISSIONS_CONFIG.isOpen && (
            <div className="order-first lg:order-last lg:ml-auto shrink-0">
              <button
                type="button"
                onClick={() => scrollToAssessment("admissions_2027_watermark")}
                aria-label={`${ADMISSIONS_CONFIG.badgeTitle} ${ADMISSIONS_CONFIG.badgeSubtitle} — Open free assessment form`}
                className="group text-left rounded-2xl border border-[#7EDAD6]/45 bg-[#040F23]/55 backdrop-blur-md px-5 py-3.5 shadow-[0_12px_36px_rgba(0,0,0,0.35)] hover:border-[#7EDAD6] hover:bg-[#0C3752]/70 transition-all cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <span className="relative flex h-2.5 w-2.5">
                    {!prefersReducedMotion && (
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#7EDAD6] opacity-75" />
                    )}
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#7EDAD6]" />
                  </span>
                  <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#7EDAD6]">
                    {ADMISSIONS_CONFIG.badgeTitle}
                  </span>
                </div>
                <p className="mt-1 text-base sm:text-lg font-extrabold tracking-tight text-white">
                  {ADMISSIONS_CONFIG.badgeSubtitle}
                </p>
                <p className="text-[11px] text-white/80 group-hover:text-white mt-0.5">
                  Click for Free Assessment →
                </p>
              </button>
            </div>
          )}

          {/* Primary Stable Hero Copy */}
          <div className="max-w-2xl">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#7EDAD6]">
              {ADMISSIONS_CONFIG.eyebrow}
            </p>

            <h1 className="mb-4 text-4xl sm:text-5xl lg:text-[3.75rem] font-extrabold leading-[1.06] tracking-[-0.03em] text-white">
              Your Study Abroad
              <br />
              Journey Starts Here.
            </h1>

            <p className="mb-4 text-lg sm:text-2xl font-semibold text-[#7EDAD6] leading-snug">
              Find the Right University for Your Marks, Budget and Career Goals.
            </p>

            <p className="mb-8 max-w-xl text-sm sm:text-base leading-relaxed text-white/90">
              Explore 50+ university partners across 11 study destinations with personalised guidance from Nawins Education.
            </p>

            {/* Primary, Secondary & Text Link CTAs */}
            <div className="mb-8 flex flex-wrap items-center gap-3.5">
              <Button
                onClick={() => scrollToAssessment("hero_primary_assessment")}
                className="brand-cta rounded-full px-7 py-6 text-sm font-bold text-white cursor-pointer shadow-xl"
              >
                Get My Free Assessment <ArrowRight className="ml-2 h-4 w-4" />
              </Button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("whatsapp_click", {
                    cta_location: "hero_secondary_whatsapp",
                    office: "india",
                  })
                }
                className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/10 backdrop-blur-sm px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/20 transition-all"
              >
                <MessageCircle className="h-4 w-4 text-[#25D366]" />
                Chat on WhatsApp
              </a>

              <button
                type="button"
                onClick={() => {
                  trackEvent("homepage_cta_click", { cta_location: "hero_explore_universities" });
                  setLocation("/universities");
                }}
                className="text-sm font-semibold text-[#7EDAD6] underline underline-offset-4 hover:text-white px-2 py-2 cursor-pointer"
              >
                Explore Universities →
              </button>
            </div>

            {/* Verified Service Benefits */}
            <div className="pt-5 border-t border-white/15 grid grid-cols-2 sm:grid-cols-3 gap-y-2.5 gap-x-4 text-xs font-medium text-white/90">
              {[
                "Free Initial Assessment",
                "Personalised University Shortlisting",
                "Scholarship Guidance",
                "Application Support",
                "Parent Counselling",
                "Tamil & English Support",
              ].map((benefit) => (
                <span key={benefit} className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#7EDAD6] shrink-0" />
                  <span>{benefit}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Accessible Pause / Play Control */}
      {!shouldDisableVideo && (
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? "Pause background video" : "Play background video"}
          className="absolute bottom-5 right-5 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#040F23]/70 backdrop-blur-sm px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#040F23] transition-colors cursor-pointer"
        >
          {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          <span>{isPlaying ? "Pause Video" : "Play Video"}</span>
        </button>
      )}
    </section>
  );
}
