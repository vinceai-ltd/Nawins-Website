import { useEffect, useRef, useState } from "react";
import { useLocation } from "wouter";
import { ArrowRight, Camera, Play, X } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

interface ShowcaseItem {
  id: string;
  country: string;
  flag: string;
  title: string;
  subtitle: string;
  thumbnail: string;
  videoUrl?: string;
  duration?: string;
  href: string;
}

const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: "uk",
    country: "United Kingdom",
    flag: "🇬🇧",
    title: "London & Historic UK Campuses",
    subtitle: "40+ UK universities, 1-year Master's degrees, and structured CAS support.",
    thumbnail: "/media/posters/dest-uk.webp",
    videoUrl: "/media/videos/dest-uk.mp4",
    duration: "0:10",
    href: "/destinations/united-kingdom",
  },
  {
    id: "canada",
    country: "Canada",
    flag: "🇨🇦",
    title: "Toronto & Canadian Student Hubs",
    subtitle: "Co-op programmes, applied degrees, and study permit guidance.",
    thumbnail: "/media/posters/dest-canada.webp",
    videoUrl: "/media/videos/dest-canada.mp4",
    duration: "0:10",
    href: "/destinations/canada",
  },
  {
    id: "australia",
    country: "Australia",
    flag: "🇦🇺",
    title: "Brisbane & Australian Cities",
    subtitle: "Group of Eight & applied technology universities across Australia.",
    thumbnail: "/media/posters/dest-australia.webp",
    videoUrl: "/media/videos/dest-australia.mp4",
    duration: "0:10",
    href: "/destinations/australia",
  },
  {
    id: "new-zealand",
    country: "New Zealand",
    flag: "🇳🇿",
    title: "Safe, Research-Led Campuses",
    subtitle: "Quality-assured public universities in a welcoming environment.",
    thumbnail: "https://images.unsplash.com/photo-1507699622108-4be3abd695ad?w=900&q=80",
    href: "/destinations/new-zealand",
  },
  {
    id: "usa",
    country: "United States of America",
    flag: "🇺🇸",
    title: "US Research Universities & STEM",
    subtitle: "Flexible curricula, assistantships, and F-1 visa preparation.",
    thumbnail: "https://images.unsplash.com/photo-1485738422979-f5c462d49f74?w=900&q=80",
    href: "/destinations/usa",
  },
  {
    id: "germany",
    country: "Germany",
    flag: "🇩🇪",
    title: "Berlin & German Engineering Hubs",
    subtitle: "Tuition-free public universities, APS guidance, and AI/engineering tracks.",
    thumbnail: "/media/posters/dest-germany.webp",
    videoUrl: "/media/videos/dest-germany.mp4",
    duration: "0:10",
    href: "/destinations/germany",
  },
];

export default function UniversityVideoShowcase() {
  const [, setLocation] = useLocation();
  const [activeVideo, setActiveVideo] = useState<ShowcaseItem | null>(null);
  const modalVideoRef = useRef<HTMLVideoElement>(null);

  const closeModal = () => {
    if (modalVideoRef.current) {
      modalVideoRef.current.pause();
    }
    setActiveVideo(null);
  };

  useEffect(() => {
    if (!activeVideo) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeVideo]);

  return (
    <section className="py-16 sm:py-20 bg-white border-b border-brand-hairline">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 pb-6 border-b border-brand-hairline">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-accent mb-2">
              Global Campus Experience
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-primary">
              Experience University Life Around the World
            </h2>
          </div>
          <p className="text-sm text-muted-foreground max-w-md">
            Discover international campuses, academic environments and student life across your favourite study destinations.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SHOWCASE_ITEMS.map((item) => (
            <div
              key={item.id}
              className="group rounded-2xl overflow-hidden border border-brand-hairline bg-[#F7F9FB] shadow-xs hover:shadow-lg hover:border-accent transition-all flex flex-col"
            >
              <div className="relative h-52 overflow-hidden bg-[#040F23]">
                <img
                  src={item.thumbnail}
                  alt={`${item.country} campus and city environment`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#040F23]/85 via-[#040F23]/20 to-transparent" />

                {/* Top-right duration or photo badge */}
                <span className="absolute top-3 right-3 rounded-full bg-[#040F23]/75 backdrop-blur-sm px-2.5 py-1 text-[11px] font-bold text-white border border-white/15">
                  {item.videoUrl ? item.duration : "Campus Photo"}
                </span>

                {/* Play button for video cards */}
                {item.videoUrl ? (
                  <button
                    type="button"
                    onClick={() => {
                      trackEvent("destination_view", {
                        destination: item.country,
                        source: "video_showcase_modal",
                      });
                      setActiveVideo(item);
                    }}
                    aria-label={`Play ${item.country} video`}
                    className="absolute inset-0 flex items-center justify-center cursor-pointer"
                  >
                    <span className="h-14 w-14 rounded-full bg-white/95 text-[#0C3752] flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                      <Play className="w-6 h-6 fill-current ml-0.5" />
                    </span>
                  </button>
                ) : (
                  <div className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold text-[#0C3752]">
                    <Camera className="w-3 h-3" /> Verified Photo
                  </div>
                )}

                <div className="absolute bottom-3 left-4 right-4 pointer-events-none">
                  <p className="text-lg font-bold text-white flex items-center gap-2">
                    <span>{item.flag}</span>
                    <span>{item.country}</span>
                  </p>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between bg-white">
                <div>
                  <h3 className="text-base font-bold text-primary mb-1">{item.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{item.subtitle}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-brand-hairline flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => {
                      trackEvent("destination_view", {
                        destination: item.country,
                        source: "video_showcase_cta",
                      });
                      setLocation(item.href);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-accent hover:text-primary cursor-pointer"
                  >
                    Explore Destination <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  {item.videoUrl && (
                    <button
                      type="button"
                      onClick={() => setActiveVideo(item)}
                      className="text-xs font-semibold text-primary hover:text-accent cursor-pointer"
                    >
                      Watch ({item.duration})
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Accessible Modal Video Player */}
      {activeVideo && activeVideo.videoUrl && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeVideo.country} video player`}
          onClick={closeModal}
        >
          <div
            className="relative w-full max-w-3xl rounded-2xl overflow-hidden bg-[#040F23] border border-white/15 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10">
              <p className="text-sm font-bold text-white">
                {activeVideo.flag} {activeVideo.country} — {activeVideo.title}
              </p>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close video player"
                className="rounded-lg p-1.5 text-white/80 hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="aspect-video bg-black">
              <video
                ref={modalVideoRef}
                src={activeVideo.videoUrl}
                poster={activeVideo.thumbnail}
                controls
                autoPlay
                playsInline
                preload="none"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="px-5 py-3.5 bg-[#0C3752] flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-white/85">{activeVideo.subtitle}</p>
              <button
                type="button"
                onClick={() => {
                  const destHref = activeVideo.href;
                  closeModal();
                  setLocation(destHref);
                }}
                className="inline-flex items-center gap-1.5 rounded-full brand-cta px-4 py-2 text-xs font-bold text-white cursor-pointer"
              >
                Explore {activeVideo.country} <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
