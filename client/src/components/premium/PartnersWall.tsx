import React from "react";

const PARTNERS = [
  { name: "University of Greenwich",     abbr: "UoG",  color: "#003B71" },
  { name: "University of East London",   abbr: "UEL",  color: "#CF0E25" },
  { name: "University of Roehampton",    abbr: "RHN",  color: "#00467F" },
  { name: "Ulster University London",    abbr: "UUL",  color: "#003865" },
  { name: "Univ. of West of Scotland",   abbr: "UWS",  color: "#005EB8" },
  { name: "The University of Law",       abbr: "ULaw", color: "#8B0000" },
  { name: "University of Chester",       abbr: "UoC",  color: "#003057" },
  { name: "University of Wolverhampton", abbr: "UoW",  color: "#5B2C8D" },
  { name: "University of Portsmouth",    abbr: "UoP",  color: "#003A70" },
  { name: "Regent College London",       abbr: "RCL",  color: "#1B3A6B" },
  { name: "QA Higher Education",         abbr: "QA",   color: "#E6007E" },
  { name: "University of Hertfordshire", abbr: "UoH",  color: "#009A44" },
] as const;

function PartnerCard({ name, abbr, color }: typeof PARTNERS[0]) {
  return (
    <div className="flex shrink-0 flex-col items-center justify-center gap-2.5 h-[100px] w-[190px] rounded-xl bg-white border border-gray-100 shadow-sm px-4 hover:shadow-lg hover:border-[#C59D50]/50 transition-all duration-300 hover:-translate-y-1 cursor-pointer group">
      <div
        className="h-10 w-[140px] rounded-lg flex items-center justify-center px-3"
        style={{ backgroundColor: color }}
      >
        <span className="text-white font-bold text-sm tracking-wide">{abbr}</span>
      </div>
      <p className="text-[10px] font-semibold text-center text-[#040F23] leading-tight group-hover:text-[#C59D50] transition-colors">{name}</p>
    </div>
  );
}

const R1 = [...PARTNERS, ...PARTNERS, ...PARTNERS];
const R2 = [...PARTNERS, ...PARTNERS, ...PARTNERS].slice().reverse();

export default function PartnersWall() {
  return (
    <section className="py-16 bg-[#f7f9ff] overflow-hidden">
      <style>{`
        @keyframes scroll-left  { 0%{transform:translateX(0)} 100%{transform:translateX(-33.333%)} }
        @keyframes scroll-right { 0%{transform:translateX(-33.333%)} 100%{transform:translateX(0)} }
        .scroll-left  { animation: scroll-left  35s linear infinite; }
        .scroll-right { animation: scroll-right 35s linear infinite; }
        .scroll-left:hover, .scroll-right:hover { animation-play-state: paused; }
      `}</style>

      <div className="container text-center mb-10">
        <span className="inline-block rounded-full bg-[#C59D50]/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#C59D50] mb-3">Our Partners</span>
        <h2 className="text-3xl font-bold text-[#07173d]">Our University Partners</h2>
        <p className="text-sm text-[#48608f] mt-2">Trusted by leading institutions worldwide</p>
      </div>

      <div className="relative">
        <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-24 bg-gradient-to-r from-[#f7f9ff] to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-24 bg-gradient-to-l from-[#f7f9ff] to-transparent" />

        <div className="flex gap-4 mb-4 w-max scroll-left">
          {R1.map((p, i) => <PartnerCard key={`l-${i}`} {...p} />)}
        </div>
        <div className="flex gap-4 w-max scroll-right">
          {R2.map((p, i) => <PartnerCard key={`r-${i}`} {...p} />)}
        </div>
      </div>
    </section>
  );
}
