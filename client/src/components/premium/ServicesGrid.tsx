import React from 'react';
import { useLocation } from 'wouter';
import {
  Users, BookOpen, Award, Globe, FileText, MapPin, ArrowRight
} from 'lucide-react';

const services = [
  {
    id: 'counseling',
    title: 'Free Student Counseling',
    desc: 'Personalised one-on-one guidance to help you choose the right course, country, and university based on your academic profile and career goals.',
    icon: Users,
    color: 'bg-brand-subtle text-accent border-brand-hairline',
  },
  {
    id: 'course',
    title: 'Course & University Selection',
    desc: 'We match your qualifications and ambitions with the best-fit universities and programs across the UK, Ireland, Germany, and beyond.',
    icon: BookOpen,
    color: 'bg-primary text-white border-primary',
  },
  {
    id: 'application',
    title: 'Application & SOP Support',
    desc: 'End-to-end application management — from crafting your Statement of Purpose to submitting verified documents to partner universities.',
    icon: FileText,
    color: 'bg-brand-subtle text-accent border-brand-hairline',
  },
  {
    id: 'visa',
    title: 'Visa Guidance & CAS',
    desc: 'Expert support for UK Student Visa applications, CAS Shield processing, financial document preparation, and UKVI compliance.',
    icon: Globe,
    color: 'bg-primary text-white border-primary',
  },
  {
    id: 'scholar',
    title: 'Scholarship Assistance',
    desc: 'We identify and help you apply for scholarships, bursaries, and tuition waivers available at partner universities.',
    icon: Award,
    color: 'bg-brand-subtle text-accent border-brand-hairline',
  },
  {
    id: 'predep',
    title: 'Pre-Departure Orientation',
    desc: 'Comprehensive briefings on accommodation, travel, banking, student life, and what to expect on arrival in your chosen country.',
    icon: MapPin,
    color: 'bg-primary text-white border-primary',
  },
];

export default function ServicesGrid() {
  const [, setLocation] = useLocation();
  const [featured, ...otherServices] = services;
  const FeaturedIcon = featured.icon;

  return (
    <section className="py-16 sm:py-20 bg-[#F7F9FB] border-b border-brand-hairline">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12 pb-6 border-b border-brand-hairline">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-accent mb-2">
              Education Consultancy
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-brand-ink">
              How Nawins Helps You
            </h2>
          </div>
          <p className="text-sm sm:text-base text-muted-foreground max-w-md">
            Personalised admissions support — from initial profile counseling to pre-departure arrival guidance.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-6 items-stretch">
          {/* Flagship Advisory Anchor */}
          <div
            onClick={() => setLocation('/book-consultation')}
            className="group brand-hero rounded-2xl p-8 sm:p-10 text-white cursor-pointer flex flex-col justify-between border border-white/10 shadow-xl"
          >
            <div>
              <div className="flex items-center justify-between mb-8">
                <div className="h-12 w-12 rounded-xl border border-white/15 bg-white/[0.06] flex items-center justify-center text-[#7EDAD6]">
                  <FeaturedIcon className="w-5 h-5" />
                </div>
                <span className="rounded-full border border-white/20 px-3 py-1 text-[11px] font-semibold tracking-wide text-white">
                  Complimentary Session
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                {featured.title}
              </h3>
              <p className="text-sm sm:text-base text-white/80 leading-relaxed mb-8">
                {featured.desc}
              </p>
            </div>

            <div className="pt-6 border-t border-white/15 flex items-center justify-between text-xs sm:text-sm font-semibold text-[#7EDAD6]">
              <span>Book a free consultation</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </div>
          </div>

          {/* 5 Advisory Disciplines */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {otherServices.map((s, idx) => {
              const Icon = s.icon;
              const isLast = idx === otherServices.length - 1;
              return (
                <div
                  key={s.id}
                  className={`group brand-card rounded-2xl p-6 cursor-pointer flex flex-col justify-between ${
                    isLast ? 'sm:col-span-2' : ''
                  }`}
                  onClick={() => setLocation('/services')}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="h-10 w-10 rounded-xl border border-brand-hairline bg-brand-canvas flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white group-hover:border-accent transition-colors">
                        <Icon className="w-4 h-4" />
                      </div>
                      <ArrowRight className="w-4 h-4 text-muted-foreground/60 group-hover:text-accent group-hover:translate-x-0.5 transition-all" />
                    </div>
                    <h3 className="text-lg font-bold text-brand-ink mb-2 group-hover:text-accent transition-colors">
                      {s.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-10 flex justify-end">
          <button
            onClick={() => setLocation('/services')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-accent transition-colors cursor-pointer"
          >
            View all consultancy services <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
