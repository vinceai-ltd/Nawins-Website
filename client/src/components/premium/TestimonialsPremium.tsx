import React from 'react';
import { Card } from '@/components/ui/card';
import { Quote, Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Eshanth V.',
    uni: 'University of the West of Scotland, London',
    country: 'United Kingdom',
    text: 'Nawins guided me through every step — from shortlisting universities to getting my offer letter. The team made a complex process feel simple.',
  },
  {
    name: 'Praveen K.',
    uni: 'Ulster University London (MSc International Business)',
    country: 'United Kingdom',
    text: 'My CAS and visa were handled with precision. I am now studying in London thanks to the dedicated support from Nawins Education.',
  },
  {
    name: 'Deepan K.',
    uni: 'The University of Law, Business School',
    country: 'United Kingdom',
    text: 'Received my conditional offer within weeks of applying. The counseling team knew exactly which universities matched my profile.',
  },
];

export default function TestimonialsPremium() {
  const [featured, ...others] = testimonials;

  return (
    <section className="py-16 sm:py-20 bg-[#F7F9FB] border-b border-brand-hairline">
      <div className="container">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 pb-6 border-b border-brand-hairline">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-accent mb-2">
              Student Reviews
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-primary">
              Success Stories
            </h2>
          </div>
          <p className="text-sm sm:text-base text-muted-foreground max-w-md">
            Verified graduates and offer-holders placed across UK and international universities.
          </p>
        </div>

        {/* Featured spotlight + stacked cards */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-6 items-stretch">
          <Card className="brand-hero rounded-2xl p-8 sm:p-11 text-white border border-white/10 shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-8">
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#7EDAD6]">
                  Verified UK Placement
                </span>
                <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-[#7EDAD6] text-[#7EDAD6]" />
                  ))}
                </div>
              </div>
              <p className="text-xl sm:text-2xl font-semibold text-white leading-[1.45] mb-10">
                "{featured.text}"
              </p>
            </div>
            <div className="pt-5 border-t border-white/15 flex items-center justify-between gap-3">
              <div>
                <p className="font-bold text-white">{featured.name}</p>
                <p className="text-xs text-white/75">{featured.uni}</p>
              </div>
              <span className="shrink-0 rounded-full border border-white/20 px-3 py-1 text-xs font-semibold text-white">
                {featured.country}
              </span>
            </div>
          </Card>

          <div className="flex flex-col gap-5">
            {others.map(t => (
              <Card key={t.name} className="brand-card rounded-2xl p-7 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-0.5" aria-label="5 out of 5 stars">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-accent text-accent" />
                      ))}
                    </div>
                    <Quote className="w-4 h-4 text-accent/40" />
                  </div>
                  <p className="text-primary leading-relaxed mb-5 text-sm sm:text-base">"{t.text}"</p>
                </div>
                <div className="pt-4 border-t border-brand-hairline flex items-center justify-between gap-2">
                  <div>
                    <p className="font-semibold text-primary text-sm">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.uni}</p>
                  </div>
                  <span className="shrink-0 text-[11px] font-medium text-accent">
                    {t.country}
                  </span>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Google Form CTA */}
        <div className="text-center mt-12">
          <p className="text-sm text-muted-foreground mb-4 text-center">
            Are you a Nawins Education student? Share your experience!
          </p>
          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLScJ30ZR12bCsU05PnTbyB6nZc0KW3W5EpY6oUzTcsMXpkEeDw/viewform?usp=dialog"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-accent px-6 py-2.5 text-sm font-semibold text-accent hover:bg-accent hover:text-white transition-all"
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
              <path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm-1 7V3.5L18.5 9H13zm-5 8h8v-2H8v2zm0-4h8v-2H8v2zm0-4h5V7H8v2z"/>
            </svg>
            Submit Your Testimonial
          </a>
        </div>

      </div>
    </section>
  );
}
