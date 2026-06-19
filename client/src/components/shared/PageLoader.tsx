import { useEffect, useState } from "react";

const DESTINATIONS = ["London", "Toronto", "Sydney", "Dublin", "Berlin", "Dubai"];

export default function PageLoader() {
  const [dest, setDest] = useState(0);
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    // Cycle destination names
    const destTimer = setInterval(() => {
      setDest(d => (d + 1) % DESTINATIONS.length);
    }, 380);

    // Progress bar
    const start = Date.now();
    const duration = 2200;
    const progressTimer = setInterval(() => {
      const elapsed = Date.now() - start;
      const p = Math.min((elapsed / duration) * 100, 100);
      setProgress(p);
      if (p >= 100) {
        clearInterval(progressTimer);
        setTimeout(() => setDone(true), 300);
      }
    }, 16);

    return () => {
      clearInterval(destTimer);
      clearInterval(progressTimer);
    };
  }, []);

  if (done) return null;

  return (
    <div
      className={`fixed inset-0 z-[99999] bg-primary flex flex-col items-center justify-center transition-opacity duration-500 ${done ? "opacity-0 pointer-events-none" : "opacity-100"}`}
    >
      {/* Background grid pattern */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.04]" style={{
        backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 39px, #C59D50 39px, #C59D50 40px), repeating-linear-gradient(90deg, transparent, transparent 39px, #C59D50 39px, #C59D50 40px)"
      }} />

      {/* Animated globe rings */}
      <div className="relative mb-10">
        <div className="w-24 h-24 rounded-full border-2 border-accent/20 flex items-center justify-center">
          <div className="w-16 h-16 rounded-full border-2 border-accent/40 flex items-center justify-center animate-spin" style={{ animationDuration: "3s" }}>
            <div className="w-2 h-2 rounded-full bg-accent" />
          </div>
        </div>
        {/* Orbit dot */}
        <div className="absolute inset-0 animate-spin" style={{ animationDuration: "2s" }}>
          <div className="absolute top-1 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-accent shadow-lg shadow-accent/50" />
        </div>
      </div>

      {/* Brand */}
      <div className="text-center mb-8">
        <p className="text-accent text-xs font-semibold uppercase tracking-[0.3em] mb-3" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
          Nawins Education
        </p>
        <div className="h-8 overflow-hidden">
          <p className="text-white text-2xl font-serif font-medium transition-all duration-300">
            ✈ Boarding for{" "}
            <span className="text-accent font-bold">{DESTINATIONS[dest]}</span>
          </p>
        </div>
      </div>

      {/* Progress bar */}
      <div className="w-56 h-0.5 bg-white/10 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-accent/70 to-accent rounded-full transition-all duration-75"
          style={{ width: `${progress}%` }}
        />
      </div>

      <p className="text-white/30 text-[11px] mt-4 tracking-[0.2em]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
        GLOBAL EDUCATION CONSULTANTS
      </p>
    </div>
  );
}
