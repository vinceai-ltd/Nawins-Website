import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import AmbientSparks from '@/components/shared/AmbientSparks';
import {
  MessageSquare, Search, FileText, Mail,
  Users, CreditCard, ShieldCheck, Plane, GraduationCap, ArrowRight, CheckCircle2, Clock
} from 'lucide-react';

const steps = [
  { num: 1, title: 'Free Consultation',   duration: 'Day 1 · 30 mins', desc: 'Discuss your goals with our senior counselor', detail: 'We evaluate your academic background, budget, preferred intakes, and career plans in a dedicated 1-on-1 session.', deliverable: 'Personalised roadmap & intake plan', icon: MessageSquare },
  { num: 2, title: 'Profile Assessment',  duration: 'Days 2–3', desc: 'Academic profile review and country matching', detail: 'Compare UK, EU, North American, and APAC entry criteria, English test waivers, and post-study work rights.', deliverable: 'Eligibility report & test plan', icon: Search },
  { num: 3, title: 'University Selection',duration: 'Week 1', desc: 'Shortlist best-fit universities and courses', detail: 'Curate balanced ambitious, target, and safe university choices tailored to scholarships and tuition budgets.', deliverable: 'Finalised 4–6 university shortlist', icon: GraduationCap },
  { num: 4, title: 'Application & SOP',   duration: 'Weeks 2–3', desc: 'Submit documents and Statement of Purpose', detail: 'Our editors refine your SOP, LORs, and academic transcripts before submitting direct or UCAS applications.', deliverable: 'Submitted applications & portal access', icon: FileText },
  { num: 5, title: 'Offer Letter',        duration: 'Weeks 4–7', desc: 'Receive conditional or unconditional offer', detail: 'Track university responses, clear academic or English conditions, and secure early-bird scholarship discounts.', deliverable: 'Official offer letter secured', icon: Mail },
  { num: 6, title: 'Interview Prep',      duration: 'Week 8', desc: 'Visa interview coaching and mock sessions', detail: 'Practice credibility and UKVI/embassy interviews with realistic mock Q&A sessions and feedback.', deliverable: 'Credibility interview readiness', icon: Users },
  { num: 7, title: 'Payment & CAS',       duration: 'Weeks 9–10', desc: 'Tuition deposit and CAS Shield processing', detail: 'Guidance on international fee transfers, education loan disbursements, TB testing, and CAS verification.', deliverable: 'Verified CAS / CoE / I-20 issued', icon: CreditCard },
  { num: 8, title: 'Visa Application',    duration: 'Weeks 11–13', desc: 'UKVI student visa submission and tracking', detail: 'Complete visa file review, IHS/VFS biometric booking, and live status tracking until passport return.', deliverable: 'Approved student visa vignette', icon: ShieldCheck },
  { num: 9, title: 'Pre-Departure',       duration: 'Week 14', desc: 'Travel, accommodation and arrival briefing', detail: 'Help booking student halls, forex cards, flight deals, packing checklists, and airport pickup coordination.', deliverable: 'Pre-departure & housing checklist', icon: Plane },
  { num: 10,title: 'Enrollment',          duration: 'Arrival Week', desc: 'Arrive, enroll, and begin your new journey', detail: 'Post-arrival check-in for UKVI eVisa verification, university registration, NHS/healthcare, and part-time job tips.', deliverable: 'Active university enrollment', icon: GraduationCap },
];

export default function JourneyTimeline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = steps[activeIndex];
  const ActiveIcon = activeStep.icon;

  return (
    <section className="relative overflow-hidden py-24 brand-hero">
      <AmbientSparks density="subtle" />
      <div className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#108184]/18 blur-3xl glow-aura" />
      <div className="container relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 pb-6 border-b border-white/15">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7EDAD6] mb-2">
              Admissions Pathway
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal tracking-[-0.02em] text-white">
              Student Journey
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#FAF8F5]/75 max-w-md">
            Select any milestone below to review deliverables, timelines, and dedicated consultant support.
          </p>
        </div>

        <div className="relative">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {steps.map((s, idx) => {
              const Icon = s.icon;
              const isActive = idx === activeIndex;
              return (
                <button
                  key={s.num}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className={`relative flex flex-col items-start text-left group rounded-xl p-4 transition-all duration-200 active:scale-[0.98] cursor-pointer border ${
                    isActive
                      ? 'bg-white/12 border-[#7EDAD6] shadow-lg'
                      : 'bg-white/[0.03] border-white/10 hover:bg-white/[0.07] hover:border-white/25'
                  }`}
                >
                  <div className="w-full flex items-center justify-between mb-3">
                    <span className={`text-[11px] font-mono tracking-wider ${isActive ? 'text-[#7EDAD6] font-semibold' : 'text-[#FAF8F5]/55'}`}>
                      {String(s.num).padStart(2, '0')}
                    </span>
                    <Icon className={`w-4 h-4 ${isActive ? 'text-[#7EDAD6]' : 'text-[#FAF8F5]/60'}`} />
                  </div>
                  <h3 className="text-sm font-semibold text-white mb-1 leading-tight font-sans">{s.title}</h3>
                  <p className="text-[11px] text-[#FAF8F5]/70 leading-snug">{s.desc}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Architectural Dossier Drawer */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStep.num}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 rounded-2xl brand-glass-dark border-l-2 border-l-accent p-6 md:p-8"
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="flex items-start gap-4">
                <div className="h-14 w-14 shrink-0 rounded-2xl bg-accent flex items-center justify-center text-white shadow-lg">
                  <ActiveIcon className="w-7 h-7" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2.5 mb-2">
                    <span className="rounded-full bg-[#7EDAD6]/20 border border-[#7EDAD6]/40 px-3 py-0.5 text-xs font-semibold text-[#7EDAD6]">
                      Step {activeStep.num} of 10
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-[#FAF8F5]/80">
                      <Clock className="w-3.5 h-3.5 text-[#7EDAD6]" /> {activeStep.duration}
                    </span>
                  </div>
                  <h3 className="text-2xl font-normal text-white mb-1">{activeStep.title}</h3>
                  <p className="text-sm text-[#FAF8F5]/85 max-w-2xl leading-relaxed mb-3">{activeStep.detail}</p>
                  <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#7EDAD6]">
                    <CheckCircle2 className="w-4 h-4" />
                    Key outcome: <span className="text-white">{activeStep.deliverable}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => setActiveIndex((prev) => (prev + 1) % steps.length)}
                  className="rounded-full border border-white/25 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white hover:bg-white/20 transition-colors cursor-pointer"
                >
                  Next step →
                </button>
                <a
                  href="/book-consultation"
                  className="brand-cta inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white"
                >
                  Book a free consultation <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
