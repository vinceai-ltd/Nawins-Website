import React, { useState } from "react";
import { trpc } from "@/lib/trpc";

// `domain` is the university's real website domain. We resolve the actual
// logo/favicon for that domain through Google's favicon service, which
// fetches it live — unlike a hand-guessed CDN path, this can't silently
// point at a non-existent file. If a domain is missing or its icon ever
// fails to load, the card falls back to plain text with the institution's
// name only — never a coloured or "empty" box.
const PARTNERS: readonly { name: string; domain?: string }[] = [
  { name: "University of Greenwich",     domain: "gre.ac.uk" },
  { name: "University of East London",   domain: "uel.ac.uk" },
  { name: "University of Roehampton",    domain: "roehampton.ac.uk" },
  { name: "Ulster University",           domain: "ulster.ac.uk" },
  { name: "Univ. of West of Scotland",   domain: "uws.ac.uk" },
  { name: "The University of Law",       domain: "law.ac.uk" },
  { name: "University of Chester",       domain: "chester.ac.uk" },
  { name: "University of Wolverhampton", domain: "wlv.ac.uk" },
  { name: "University of Portsmouth",    domain: "port.ac.uk" },
  { name: "Regent College London",       domain: "rcl.ac.uk" },
  { name: "QA Higher Education",         domain: "qa.com" },
  { name: "University of Hertfordshire", domain: "herts.ac.uk" },
] as const;

function faviconUrl(domain: string) {
  return `https://www.google.com/s2/favicons?domain=${domain}&sz=128`;
}

function PartnerCard({ name, domain }: (typeof PARTNERS)[number]) {
  const [failed, setFailed] = useState(false);
  const showRealLogo = Boolean(domain) && !failed;

  return (
    <div className="flex shrink-0 flex-col items-center justify-center gap-2.5 h-[100px] w-[190px] rounded-xl bg-white border border-gray-100 shadow-sm px-4 hover:shadow-lg hover:border-accent/50 transition-all duration-300 hover:-translate-y-1 cursor-pointer group">
      {showRealLogo ? (
        <div className="h-11 w-11 rounded-xl bg-brand-subtle border border-brand-hairline flex items-center justify-center flex-shrink-0 overflow-hidden">
          <img
            src={faviconUrl(domain as string)}
            alt={`${name} logo`}
            loading="lazy"
            className="w-8 h-8 object-contain"
            onError={() => setFailed(true)}
          />
        </div>
      ) : null}
      <p className="text-[11px] font-semibold text-center text-primary leading-tight group-hover:text-accent transition-colors">{name}</p>
    </div>
  );
}

export default function PartnersWall() {
  const adminPartnersQuery = trpc.partnerUniversities.list.useQuery();
  const adminPartners = (adminPartnersQuery.data ?? []).map(p => ({ name: p.name, domain: p.domain || undefined }));
  const combined = adminPartners.length > 0 ? [...PARTNERS, ...adminPartners] : PARTNERS;
  const R1 = [...combined, ...combined, ...combined];
  const R2 = [...combined, ...combined, ...combined].slice().reverse();

  return (
    <section className="py-16 bg-brand-subtle overflow-hidden">
      <style>{`
        @keyframes scroll-left  { 0%{transform:translateX(0)} 100%{transform:translateX(-33.333%)} }
        @keyframes scroll-right { 0%{transform:translateX(-33.333%)} 100%{transform:translateX(0)} }
        .scroll-left  { animation: scroll-left  35s linear infinite; }
        .scroll-right { animation: scroll-right 35s linear infinite; }
        .scroll-left:hover, .scroll-right:hover { animation-play-state: paused; }
      `}</style>

      <div className="container text-center mb-10">
        <span className="inline-block rounded-full bg-accent/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-accent mb-3">Our Partners</span>
        <h2 className="text-3xl font-bold text-brand-ink">Our University Partners</h2>
        <p className="text-sm text-muted-foreground mt-2">Trusted by leading institutions worldwide</p>
      </div>

      <div className="relative">
        <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-24 bg-gradient-to-r from-brand-subtle to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-24 bg-gradient-to-l from-brand-subtle to-transparent" />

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
