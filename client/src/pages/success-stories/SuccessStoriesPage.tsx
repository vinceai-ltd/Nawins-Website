import Navigation from "@/components/navigation/Navigation";
import Footer from "@/components/layout/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { Award, Target, Briefcase, GraduationCap, CheckCircle2, MapPin } from "lucide-react";
import MotionWrapper from "@/components/animations/MotionWrapper";
import Reveal from "@/components/animations/Reveal";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import CTASection from "@/components/CTASection";

export default function SuccessStories() {
  const [, setLocation] = useLocation();

  const successStories = [
    {
      id: 1,
      name: "Eshanth V.",
      background: "Higher Secondary, Tamil Nadu",
      university: "University of the West of Scotland, London",
      program: "Undergraduate Programme",
      location: "🇬🇧 UK",
      achievement: "Offer letter secured and CAS processed",
      visa: "✓ UK Student Visa in Progress",
      quote: "Nawins Education guided me through every document and deadline. The team was always available to answer my questions.",
      currentStatus: "Preparing for departure to London",
      avatar: "EV",
      color: "from-[#0C3752] to-[#108184]",
    },
    {
      id: 2,
      name: "Praveen K.",
      background: "Graduate, Tamil Nadu",
      university: "Ulster University London",
      program: "MSc International Business",
      location: "🇬🇧 UK",
      achievement: "CAS issued, UK Student Visa approved",
      visa: "✓ UK Student Visa Approved",
      quote: "My visa was handled with precision. I am now studying in London thanks to the dedicated support from Nawins.",
      currentStatus: "Currently studying in London",
      avatar: "PK",
      color: "from-[#108184] to-[#0C3752]",
    },
    {
      id: 3,
      name: "Deepan K.",
      background: "Graduate, Tamil Nadu",
      university: "The University of Law, Business School",
      program: "Business Programme",
      location: "🇬🇧 UK",
      achievement: "Conditional offer received within weeks",
      visa: "✓ CAS Shield Processed",
      quote: "The counseling team knew exactly which universities matched my profile. The process was fast and stress-free.",
      currentStatus: "Offer accepted, preparing for enrollment",
      avatar: "DK",
      color: "from-[#0C3752] to-[#11435E]",
    },
    {
      id: 4,
      name: "Hanish J.",
      background: "Engineering Graduate, Tamil Nadu",
      university: "Ulster University London",
      program: "MSc Civil Engineering",
      location: "🇬🇧 UK",
      achievement: "Multiple offers from top UK institutions",
      visa: "✓ Application Active",
      quote: "Nawins helped me apply to three universities at the same time. I received offers from all of them and could choose the best.",
      currentStatus: "Offer accepted, HDFC Credila loan in progress",
      avatar: "HJ",
      color: "from-[#108184] to-[#0C6B6E]",
    },
    {
      id: 5,
      name: "Karthick S.",
      background: "Graduate, Tamil Nadu",
      university: "University of Chester",
      program: "Postgraduate Programme",
      location: "🇬🇧 UK",
      achievement: "CAS issued, enrollment completed",
      visa: "✓ UK Student Visa Approved",
      quote: "The application support was exceptional. I couldn't have done it without NAWINS Edutech.",
      currentStatus: "Software Engineer at Goldman Sachs, London",
      avatar: "RP",
      color: "from-[#0C3752] to-[#108184]",
    },
    {
      id: 6,
      name: "Divya Krishnan",
      background: "MBBS from CMC Vellore",
      university: "University of British Columbia",
      program: "MSc Public Health",
      location: "🇨🇦 Canada",
      achievement: "Medical professional pursuing specialization",
      visa: "✓ Study Permit Approved - Healthcare pathway",
      quote: "Professional and thorough counseling. They understood my unique healthcare background.",
      currentStatus: "Working in Canadian Healthcare System",
      avatar: "DK",
      color: "from-[#108184] to-[#0C3752]",
    },
  ];

  const statistics = [
    {
      icon: GraduationCap,
      number: "1200+",
      label: "Students Placed",
      description: "Successfully admitted to leading universities",
    },
    {
      icon: Target,
      number: "98%", 
      label: "Visa Success Rate",
      description: "Outstanding visa approval statistics",
    },
    {
      icon: Award,
      number: "750+",
      label: "Partner Universities",
      description: "Network across UK, Canada, Australia, Ireland & Europe",
    },
    {
      icon: Briefcase,
      number: "₹50+ Crore",
      label: "Scholarships Secured",
      description: "Total value of scholarships for our students",
    },
  ];

  const journeySteps = [
    {
      step: 1,
      title: "Initial Consultation",
      desc: "Free counseling to understand your goals, profile, and aspirations",
      icon: Target,
    },
    {
      step: 2,
      title: "Profile Assessment",
      desc: "Comprehensive evaluation of your academic and professional background",
      icon: Award,
    },
    {
      step: 3,
      title: "University Shortlisting",
      desc: "Personalized list of universities matching your profile and goals",
      icon: CheckCircle2,
    },
    {
      step: 4,
      title: "Application Support",
      desc: "Expert help with application forms, essays, and document preparation",
      icon: Briefcase,
    },
    {
      step: 5,
      title: "Interview Prep",
      desc: "Mock interviews and preparation for university admission interviews",
      icon: GraduationCap,
    },
    {
      step: 6,
      title: "Visa & Beyond",
      desc: "Complete visa support and pre-departure orientation",
      icon: MapPin,
    },
  ];

  const getInitials = (name: string) => name.split(" ").map(n => n[0]).join("");

  return (
    <div className="min-h-screen bg-brand-subtle">
      <Navigation />

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 brand-hero">
        <div className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#108184]/20 blur-3xl" />
        <MotionWrapper initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <div className="container relative z-10">
            <h1 className="text-4xl sm:text-5xl font-normal tracking-[-0.025em] text-white mb-6">Success Stories</h1>
            <p className="text-xl text-[#FAF8F5]/85 max-w-2xl">
              Real students, real achievements. Read how our counseling helped transform dreams into reality.
            </p>
          </div>
        </MotionWrapper>
      </section>

      {/* Statistics Section */}
      <section className="py-20 bg-white">
        <div className="container">
          <Reveal>
            <div className="text-center mb-12">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent mb-2 text-center">Track Record</p>
              <h2 className="text-3xl sm:text-4xl font-normal tracking-[-0.02em] text-brand-ink mb-3">By The Numbers</h2>
              <p className="text-base text-muted-foreground text-center">Verified outcomes across UK and global student placements</p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {statistics.map((stat, idx) => (
              <Reveal key={idx} delay={idx * 0.1}>
                <Card className="brand-card p-8 text-center">
                  <stat.icon className="w-12 h-12 text-accent mx-auto mb-4" />
                  <p className="text-4xl font-bold text-brand-ink mb-2">{stat.number}</p>
                  <p className="font-semibold text-accent mb-2">{stat.label}</p>
                  <p className="text-sm text-muted-foreground">{stat.description}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories Grid */}
      <section className="py-20 bg-brand-subtle">
        <div className="container">
          <Reveal>
            <div className="text-center mb-12">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent mb-2 text-center">Verified Scholars</p>
              <h2 className="text-3xl sm:text-4xl font-normal tracking-[-0.02em] text-brand-ink mb-3">Student Testimonials</h2>
              <p className="text-base text-muted-foreground text-center">First-hand stories from applicants guided into international universities</p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {successStories.map((story, idx) => (
              <Reveal key={story.id} delay={idx * 0.1}>
                <Card className="overflow-hidden border border-brand-hairline hover:shadow-xl transition-all">
                  <div className={`bg-gradient-to-r ${story.color} h-32 flex items-end justify-center pb-6`}>
                    <Avatar className="h-20 w-20 border-4 border-white">
                      <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=${story.name}`} />
                      <AvatarFallback className={`bg-gradient-to-r ${story.color} text-white`}>{getInitials(story.name)}</AvatarFallback>
                    </Avatar>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold text-brand-ink mb-1">{story.name}</h3>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-lg">{story.location}</span>
                      <span className="text-sm font-semibold text-accent">{story.university}</span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-1">
                      <span className="font-semibold">Program:</span> {story.program}
                    </p>
                    <p className="text-sm text-muted-foreground mb-4">
                      <span className="font-semibold">Background:</span> {story.background}
                    </p>

                    {/* Badges */}
                    <div className="space-y-2 mb-4">
                      <div className="bg-brand-subtle border border-brand-hairline p-2 rounded-lg flex items-center gap-2">
                        <span className="text-accent">⭐</span>
                        <span className="text-sm text-primary font-semibold">{story.achievement}</span>
                      </div>
                      <div className="bg-green-50 p-2 rounded-lg flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-green-600" />
                        <span className="text-sm text-green-900 font-semibold">{story.visa}</span>
                      </div>
                    </div>

                    {/* Quote */}
                    <p className="text-sm italic text-muted-foreground mb-3 border-l-4 border-accent pl-3">
                      "{story.quote}"
                    </p>

                    {/* Current Status */}
                    <div className="bg-brand-subtle p-3 rounded-lg">
                      <p className="text-xs font-semibold text-accent mb-1">Current Status</p>
                      <p className="text-sm text-brand-ink font-semibold">{story.currentStatus}</p>
                    </div>
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* The Nawins Journey — premium redesign */}
      <section className="py-24 bg-gradient-to-b from-white to-brand-subtle overflow-hidden">
        <div className="container">
          <Reveal>
            <div className="text-center mb-16">
              <span className="inline-block rounded-full bg-white border border-brand-hairline px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-accent mb-4">
                Our Process
              </span>
              <h2 className="text-3xl sm:text-4xl font-normal tracking-[-0.02em] text-brand-ink mb-3">The Nawins Education Journey</h2>
              <p className="text-muted-foreground max-w-xl mx-auto text-center">
                Six thoughtfully designed stages that take you from your first conversation with us all the way to landing at your dream university.
              </p>
            </div>
          </Reveal>

          <div className="relative max-w-4xl mx-auto">
            {/* Vertical connector line */}
            <div className="hidden md:block absolute left-1/2 top-8 bottom-8 w-0.5 bg-gradient-to-b from-transparent via-accent/30 to-transparent -translate-x-1/2" />

            <div className="space-y-10">
              {journeySteps.map((item, idx) => {
                const isLeft = idx % 2 === 0;
                return (
                  <Reveal key={item.step} delay={idx * 0.08}>
                    <div className={`flex flex-col md:flex-row items-center gap-6 ${isLeft ? "" : "md:flex-row-reverse"}`}>
                      {/* Content card */}
                      <div className="flex-1 max-w-sm w-full">
                        <div className="group rounded-2xl bg-white border border-brand-hairline p-7 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                          <div className="flex items-start gap-4">
                            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#0C3752] to-[#040F23] flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform shadow-md">
                              <item.icon className="w-5 h-5 text-[#FAF8F5]" />
                            </div>
                            <div>
                              <p className="text-[11px] font-semibold text-accent mb-0.5 uppercase tracking-widest">Step {item.step}</p>
                              <h3 className="text-lg font-bold text-brand-ink mb-2">{item.title}</h3>
                              <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Centre node */}
                      <div className="flex-shrink-0 relative z-10">
                        <div className="w-14 h-14 rounded-full bg-accent flex items-center justify-center shadow-lg shadow-accent/25">
                          <span className="text-white font-bold text-lg">{item.step}</span>
                        </div>
                      </div>

                      {/* Spacer on the other side */}
                      <div className="flex-1 max-w-sm w-full hidden md:block" />
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-brand-subtle">
        <div className="container">
          <CTASection
            title="Ready to Write Your Success Story?"
            subtitle="Join thousands of successful students who have transformed their dreams into reality with Nawins Education counseling"
          />
        </div>
      </section>

      <Footer />
    </div>
  );
}
