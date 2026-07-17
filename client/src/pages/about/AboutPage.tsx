import Navigation from "@/components/navigation/Navigation";
import Footer from "@/components/layout/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Award, Users, Globe, Zap, Target, BookOpen, Shield, MapPin, User, Calendar, GraduationCap, Heart, Linkedin } from "lucide-react";
import { useLocation } from "wouter";
import { useEffect, useState } from "react";
import vijayaImg from "@/assets/Vijaya.jpg";
import chandrakumarImg from "@/assets/Chandrakumar.jpg";

export default function About() {
  const [, setLocation] = useLocation();

  function useAnimatedNumber(target: number) {
    const [value, setValue] = useState(0);

    useEffect(() => {
      const durationMs = 1200;
      const start = performance.now();

      let raf = 0;
      const tick = (now: number) => {
        const elapsed = now - start;
        const progress = Math.min(1, elapsed / durationMs);
        const next = Math.round(target * progress);
        setValue(next);

        if (progress < 1) {
          raf = requestAnimationFrame(tick);
        }
      };

      raf = requestAnimationFrame(tick);
      return () => cancelAnimationFrame(raf);
    }, [target]);

    return value;
  }

  function ImpactCard(props: { target: number; icon: React.ComponentType<any>; label: string; suffix: string }) {
    const AnimatedValue = useAnimatedNumber(props.target);
    const Icon = props.icon;

    return (
      <Card className="p-6 text-center border border-white/10 bg-white/5">
        <Icon className="w-10 h-10 text-accent mx-auto mb-3" />
        <p className="text-3xl font-bold text-white mb-1">
          {AnimatedValue}
          {props.suffix}
        </p>
        <p className="text-sm text-blue-100/80">{props.label}</p>
      </Card>
    );
  }

  const teamMembers = [
    {
      name: "Vijaya Kanagaraj",
      role: "Founder & Managing Director",
      badge: "Founder",
      photo: vijayaImg,
      description:
        "Vijaya Kanagaraj is a visionary leader, accomplished educator, and global education strategist with a profound background in higher education and international student recruitment. As the Managing Director of Nawins Education, she holds an M.Ed., an M.Phil, and an M.Sc. in Computer Science, having graduated consistently with First Class and Distinction honors. Alongside her strong pedagogical and technical background in programming and database management, she brings rich experience in recruiting for overseas universities, expertly guiding students through international academic pathways. Adept at motivating diverse student populations and building strong global institutional relationships, she delivers a robust combination of technical proficiency, academic mentorship, and international enrollment expertise.",
      linkedin: "https://www.linkedin.com/in/vijayakanagaraj/",
    },
    {
      name: "Dr. Chandrakumar",
      role: "Chief Educational Advisor",
      badge: "Advisor",
      photo: chandrakumarImg,
      description:
        "**Dr. K. Chandrakumar** is a multidisciplinary academic leader, global education consultant, and former corporate finance professional with nearly two decades of experience across higher education, research, and international student recruitment. He holds a Ph.D. in Management from Periyar University, specializing in investment behavior, along with first-class master's degrees in Commerce and Business Administration. With over 16 years in academia, he served as Associate Professor and Head of the MBA Department at CMS College of Engineering, where he led academic operations, curriculum implementation, university compliance, and large-scale student recruitment initiatives. His contributions to education have earned him several prestigious recognitions, including the **Best Academician Leadership Award (2021)** and the **International Best Senior Faculty Award (2019)**. He has also secured government research grants, published a patent, and serves as an international journal reviewer and Ph.D. supervisor. Currently based in the United Kingdom, Dr. Chandrakumar is a **British Council Certified Education Counsellor**, **Chief Educational Advisor at Nawins Education**, and **Director of Business Development** at the Global Institute of Research & Skills Development, London. He specializes in international education, student mobility, academic collaborations, and global research initiatives, helping students pursue higher education opportunities across the UK, Canada, Australia, and Europe.",
      linkedin: "https://www.linkedin.com/in/drkchandrakumar/",
    },
  ];

  const journeySteps = [
    { icon: BookOpen, title: "Initial Consultation", desc: "Understanding your academic goals and preferences" },
    { icon: Globe, title: "Country Selection", desc: "Choosing the right destination for your studies" },
    { icon: GraduationCap, title: "University Application", desc: "Guiding through the complete application process" },
    { icon: Shield, title: "Visa Support", desc: "Comprehensive visa documentation and interview prep" },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-brand-blue-dark via-brand-blue-dark to-brand-blue-dark">
        <div className="container">
          <h1 className="text-5xl font-bold text-white mb-6">About Nawins Education</h1>
          <p className="text-xl text-blue-100 max-w-2xl">
            Your trusted partner in pursuing world-class education across the UK, Europe, and beyond
          </p>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-brand-ink mb-6">Our Story</h2>
              <p className="text-lg text-gray-700 mb-4">
                Founded in 2023, Nawins Edutech Private Limited was built on a single, unwavering belief: that every deserving student should have access to world-class education — regardless of where they come from.
              </p>
              <p className="text-lg text-gray-700 mb-4">
                Headquartered in Tiruchengode, Namakkal – 637211, Tamil Nadu, we have helped hundreds of students from across India secure admissions to leading universities across the United Kingdom and beyond.
              </p>
              <p className="text-lg text-gray-700 mb-4">
                Our team handles every step of your journey — from university shortlisting and SOP guidance to CAS processing and UK visa support — working directly with our network of partner institutions to ensure your application gets the attention it deserves.
              </p>
              <p className="text-lg text-gray-700">
                We don't just advise — we actively partner with you, chasing every deadline, every offer letter, and every visa stamp right alongside you.
              </p>
            </div>
            {/* Photo collage */}
            <div className="relative h-96 lg:h-auto">
              <div className="relative rounded-3xl overflow-hidden h-80 shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1531545514256-b1400bc00f31?w=800&q=85"
                  alt="Students in a university library discussing their studies"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="inline-block rounded-full bg-accent/90 text-primary text-xs font-bold px-3 py-1 mb-2">
                    Est. 2023 · Tamil Nadu
                  </span>
                  <p className="text-white text-sm font-semibold">Helping students since Day 1</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 mt-3">
                <div className="rounded-2xl overflow-hidden h-28 shadow-md">
                  <img
                    src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=400&q=80"
                    alt="Students collaborating in a modern university campus"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden h-28 shadow-md">
                  <img
                    src="https://images.unsplash.com/photo-1606761568499-6d2451b23c66?w=400&q=80"
                    alt="Student receiving university acceptance letter"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision & Values */}
      <section className="py-20 bg-brand-subtle">
        <div className="container">
          <div className="text-center mb-14">
            <span className="inline-block rounded-full bg-accent/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-accent mb-4">
              Who We Are
            </span>
            <h2 className="text-4xl font-bold text-brand-ink mb-3">Our Purpose</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {/* Vision */}
            <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary to-brand-blue-dark p-8 text-white shadow-md hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 border border-white/5 flex flex-col">
              <div className="pointer-events-none absolute -bottom-10 -right-10 w-40 h-40 rounded-full bg-accent/10 blur-2xl" />
              <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center mb-5 group-hover:bg-accent/30 transition-colors">
                <Target className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-lg font-bold mb-3 text-accent">Our Vision</h3>
              <p className="text-blue-100/90 text-sm leading-relaxed flex-1">
                To become the most trusted and respected global education consulting organization — empowering students with honest guidance, world-class opportunities, and seamless access to international education.
              </p>
              <div className="mt-6 pt-5 border-t border-white/10">
                <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-accent/80">Looking Ahead</p>
              </div>
            </div>

            {/* Mission */}
            <div className="group relative overflow-hidden rounded-2xl bg-white border border-blue-100/70 p-8 shadow-sm hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col">
              <div className="w-12 h-12 rounded-xl bg-brand-blue/10 flex items-center justify-center mb-5 group-hover:bg-brand-blue/20 transition-colors">
                <Zap className="w-6 h-6 text-brand-blue-dark" />
              </div>
              <h3 className="text-lg font-bold mb-3 text-brand-ink">Our Mission</h3>
              <p className="text-muted-foreground text-sm leading-relaxed flex-1">
                To guide students through every stage of their international education journey with integrity, expertise, and personalised support — from first consultation to enrollment and beyond.
              </p>
              <div className="mt-6 pt-5 border-t border-brand-hairline">
                <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-brand-blue-dark/70">Day To Day</p>
              </div>
            </div>

            {/* Values */}
            <div className="group relative overflow-hidden rounded-2xl bg-white border border-blue-100/70 p-8 shadow-sm hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-5 group-hover:bg-accent/20 transition-colors">
                <Heart className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-lg font-bold mb-4 text-brand-ink">Our Values</h3>
              <div className="grid grid-cols-2 gap-2 flex-1 content-start">
                {["Integrity", "Transparency", "Student Success", "Excellence", "Innovation", "Accountability"].map((v) => (
                  <span
                    key={v}
                    className="rounded-full bg-brand-subtle border border-brand-hairline px-3 py-1.5 text-xs font-medium text-brand-ink text-center"
                  >
                    {v}
                  </span>
                ))}
              </div>
              <div className="mt-6 pt-5 border-t border-brand-hairline">
                <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-accent/80">What Drives Us</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Impact */}
      <section className="py-20 bg-primary">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Our Impact</h2>
            <p className="text-blue-100/90 max-w-2xl mx-auto">
              Built on guidance that turns admissions into real outcomes—backed by measurable results.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { target: 200, icon: Users, label: "Students Guided", suffix: "+" },
              { target: 50, icon: GraduationCap, label: "University Partners", suffix: "+" },
              { target: 10, icon: Globe, label: "Study Destinations", suffix: "+" },
              { target: 98, icon: Shield, label: "Visa Success Rate", suffix: "%" },
            ].map((m) => (
              <ImpactCard key={m.label} {...m} />
            ))}
          </div>
        </div>
      </section>

      {/* Leadership & Team Section */}
      <section className="py-20 bg-gradient-to-b from-white to-brand-subtle">
        <div className="container">
          <div className="text-center mb-14">
            <span className="inline-block rounded-full bg-accent/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-accent mb-4">
              The People Behind Nawins
            </span>
            <h2 className="text-4xl font-bold text-brand-ink mb-4">Leadership & Team</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Led by founders who built Nawins on a promise of honest guidance, and a team dedicated to seeing every student through to success
            </p>
          </div>

          {/* Team super cards — equal layout for all */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {teamMembers.map((member, idx) => (
              <a
                key={idx}
                href={member.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="block group"
              >
                <Card className="relative overflow-hidden border-0 bg-gradient-to-br from-brand-blue-dark to-[#1c3354] shadow-xl hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 cursor-pointer h-full">
                  {/* Decorative elements */}
                  <div className="absolute top-0 right-0 w-44 h-44 bg-accent/10 rounded-full -translate-y-1/2 translate-x-1/3" />
                  <div className="absolute bottom-0 left-0 w-32 h-32 bg-accent/5 rounded-full translate-y-1/2 -translate-x-1/3" />

                  <div className="relative p-8 flex flex-col items-center text-center">
                    {/* Photo */}
                    <div className="relative mb-5">
                      <div className="w-32 h-32 rounded-full overflow-hidden border-[3px] border-accent/50 shadow-lg group-hover:border-accent group-hover:scale-105 transition-all duration-300">
                        <img
                          src={member.photo}
                          alt={member.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      {/* LinkedIn badge */}
                      <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-[#0A66C2] flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                        <Linkedin className="w-4 h-4 text-white" />
                      </div>
                    </div>

                    {/* Badge */}
                    <span className="inline-block rounded-full bg-accent/20 px-4 py-1 text-[11px] font-semibold uppercase tracking-wider text-accent mb-3">
                      {member.badge}
                    </span>

                    {/* Name & Role */}
                    <h3 className="text-2xl font-bold text-white mb-1">{member.name}</h3>
                    <p className="text-blue-200 font-semibold text-sm mb-4">{member.role}</p>

                    {/* Divider */}
                    <div className="w-12 h-0.5 bg-accent/40 rounded-full mb-4" />

                    {/* Description */}
                    <p className="text-blue-100/85 text-sm leading-relaxed">{member.description}</p>

                    {/* Hover CTA */}
                    <div className="mt-5 flex items-center gap-2 text-accent text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <Linkedin className="w-3.5 h-3.5" />
                      View LinkedIn Profile
                    </div>
                  </div>
                </Card>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Student Journey */}
      <section className="py-20 bg-white overflow-hidden">
        <div className="container">
          <div className="text-center mb-14">
            <span className="inline-block rounded-full bg-accent/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-accent mb-4">
              How It Works
            </span>
            <h2 className="text-4xl font-bold text-brand-ink mb-3">Your Journey With Nawins</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              A clear, step-by-step pathway — from your first conversation with us to landing at your new university.
            </p>
          </div>

          <div className="relative">
            <div className="hidden md:block absolute top-9 left-[calc(12.5%+12px)] right-[calc(12.5%+12px)] h-0.5 bg-gradient-to-r from-accent/20 via-accent/60 to-accent/20" />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {journeySteps.map((step, idx) => (
                <div key={idx} className="flex flex-col items-center text-center group">
                  <div className="relative z-10 w-[72px] h-[72px] rounded-2xl bg-gradient-to-br from-brand-blue-dark to-[#1c3354] flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 group-hover:shadow-xl transition-all duration-300">
                    <step.icon className="w-7 h-7 text-accent" />
                    <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-accent text-primary text-xs font-bold flex items-center justify-center shadow">
                      {idx + 1}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-brand-ink mb-1.5">{step.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Compliance */}
      <section className="py-16 bg-gradient-to-r from-brand-ink to-[#0d1e3e]">
        <div className="container">
          <div className="text-center mb-10">
            <span className="inline-block rounded-full bg-accent/15 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-accent mb-3">
              Why Trust Nawins
            </span>
            <h2 className="text-3xl font-bold text-white mb-2">Registered, Transparent &amp; Student-First</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                icon: Shield,
                title: "Registered Legal Entity",
                body: "Nawins Edutech Private Limited is a duly registered Indian company — giving you a real, accountable partner for your overseas education journey.",
                badge: "CIN Registered",
              },
              {
                icon: Award,
                title: "Zero Hidden Fees",
                body: "We charge no hidden fees and maintain full transparency at every step. Our only incentive is getting you the right offer at the right university.",
                badge: "Ethical Practices",
              },
              {
                icon: Target,
                title: "Student Success First",
                body: "Every decision we make — from shortlisting to visa prep — is guided by what gives you the highest chance of success, not what's easiest for us.",
                badge: "98% Visa Success",
              },
            ].map(({ icon: Icon, title, body, badge }) => (
              <div key={title} className="rounded-2xl bg-white/5 border border-white/10 p-7 hover:bg-white/10 transition-colors">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-accent/15 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-sm font-bold text-white">{title}</h3>
                    </div>
                    <span className="inline-block rounded-full bg-accent/20 text-accent text-[10px] font-semibold px-2 py-0.5 mb-2">{badge}</span>
                    <p className="text-blue-200/80 text-sm leading-relaxed">{body}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-brand-blue-dark to-brand-blue-dark">
        <div className="container text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Start Your Journey?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Get personalized counseling from our expert team and take the first step toward your dream education
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button
              size="lg"
              className="bg-gradient-to-r from-accent to-accent text-primary font-semibold"
              onClick={() => setLocation("/contact")}
            >
              Book Free Consultation
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white/10"
              onClick={() => setLocation("/services")}
            >
              View Our Services
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
