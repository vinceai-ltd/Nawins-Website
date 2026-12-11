import { useEffect, useState } from "react";

const DESTINATIONS = ["London", "Toronto", "Sydney", "Dublin", "Berlin", "Dubai"];
const LOADER_SESSION_KEY = "nawins_intro_shown";

export default function PageLoader() {
  const [dest, setDest] = useState(0);
  const [progress, setProgress] = useState(0);
  const [fading, setFading] = useState(false);
  const [done, setDone] = useState(() => {
    try {
      return typeof window !== "undefined" && sessionStorage.getItem(LOADER_SESSION_KEY) === "1";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (done) return;

    try {
      sessionStorage.setItem(LOADER_SESSION_KEY, "1");
    } catch {}

    const destTimer = setInterval(() => {
      setDest((d) => (d + 1) % DESTINATIONS.length);
    }, 240);

    const start = Date.now();
    const duration = 850;
    const progressTimer = setInterval(() => {
      const elapsed = Date.now() - start;
      const p = Math.min((elapsed / duration) * 100, 100);
      setProgress(p);
      if (p >= 100) {
        clearInterval(progressTimer);
        setFading(true);
        setTimeout(() => setDone(true), 280);
      }
    }, 16);

    return () => {
      clearInterval(destTimer);
      clearInterval(progressTimer);
    };
  }, [done]);

  if (done) return null;

  return (
    <div
      onClick={() => setDone(true)}
      className={`fixed inset-0 z-[99999] brand-hero flex flex-col items-center justify-center transition-opacity duration-300 cursor-pointer ${
        fading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 39px, #FAF8F5 39px, #FAF8F5 40px), repeating-linear-gradient(90deg, transparent, transparent 39px, #FAF8F5 39px, #FAF8F5 40px)",
        }}
      />

      {/* Animated globe rings */}
      <div className="relative mb-8">
        <div className="w-20 h-20 rounded-full border-2 border-[#FAF8F5]/20 flex items-center justify-center">
          <div
            className="w-14 h-14 rounded-full border-2 border-accent/80 flex items-center justify-center animate-spin"
            style={{ animationDuration: "2.4s" }}
          >
            <div className="w-2 h-2 rounded-full bg-[#FAF8F5]" />
          </div>
        </div>
        <div className="absolute inset-0 animate-spin" style={{ animationDuration: "1.6s" }}>
          <div className="absolute top-0.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#7EDAD6] ring-2 ring-[#FAF8F5]/40 shadow-lg" />
        </div>
      </div>

      {/* Brand */}
      <div className="text-center mb-6">
        <p className="text-[#FAF8F5]/85 text-xs font-semibold uppercase tracking-[0.3em] mb-2">
          Nawins Education
        </p>
        <div className="h-8 overflow-hidden">
          <p className="text-white text-2xl font-serif font-medium transition-all duration-200">
            ✈ Boarding for{" "}
            <span className="text-[#7EDAD6] font-semibold">{DESTINATIONS[dest]}</span>
          </p>
        </div>
      </div>

      {/* Progress bar */}
      <div className="w-52 h-1 bg-white/10 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-accent to-[#7EDAD6] rounded-full transition-all duration-75"
          style={{ width: `${progress}%` }}
        />
      </div>

      <p className="text-[#FAF8F5]/45 text-[11px] mt-4 tracking-[0.2em]">
        GLOBAL EDUCATION CONSULTANTS
      </p>
    </div>
  );
}
