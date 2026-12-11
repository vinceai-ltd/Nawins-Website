import Navigation from "@/components/navigation/Navigation";
import Footer from "@/components/layout/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Images, Heart, ArrowRight } from "lucide-react";
import { useLocation } from "wouter";
import { useState } from "react";
import MotionWrapper from "@/components/animations/MotionWrapper";
import Reveal from "@/components/animations/Reveal";

export default function Gallery() {
  const [, setLocation] = useLocation();
  const [selectedCategory, setSelectedCategory] = useState("all");

  const galleryItems = [
    {
      id: 1,
      category: "Campus Visits",
      title: "Oxford University Tour",
      desc: "Prospective scholars touring the historic colleges of Oxford",
      photo: "https://images.unsplash.com/photo-1580537659466-0a9bfa916a54?w=800&q=80",
      date: "May 2026",
    },
    {
      id: 2,
      category: "Visa Success Meetups",
      title: "Cohort Offer & Visa Celebration",
      desc: "Students celebrating unconditional offers and UKVI visa grants",
      photo: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80",
      date: "April 2026",
    },
    {
      id: 3,
      category: "Student Farewell Events",
      title: "Pre-Departure Farewell Evening",
      desc: "Nawins consultants and departing scholars sharing a send-off dinner",
      photo: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&q=80",
      date: "March 2026",
    },
    {
      id: 4,
      category: "University Spotlight Series",
      title: "University of Manchester",
      desc: "Inside one of the Russell Group's flagship research campuses",
      photo: "https://images.unsplash.com/photo-1562774053-701939374585?w=800&q=80",
      date: "February 2026",
    },
    {
      id: 5,
      category: "Campus Visits",
      title: "Cambridge University Tour",
      desc: "Academic halls and riverfront grounds across Cambridge",
      photo: "https://images.unsplash.com/photo-1555992336-03a23c7b20ee?w=800&q=80",
      date: "January 2026",
    },
    {
      id: 6,
      category: "Student Achievements",
      title: "Merit Scholarship Awards",
      desc: "Scholars recognised for academic distinction at partner universities",
      photo: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&q=80",
      date: "December 2025",
    },
    {
      id: 7,
      category: "Visa Success Meetups",
      title: "Alumni Insights Session",
      desc: "Graduates sharing first-hand transition advice with incoming cohorts",
      photo: "https://images.unsplash.com/photo-1531545514256-b1400bc00f31?w=800&q=80",
      date: "November 2025",
    },
    {
      id: 8,
      category: "University Spotlight Series",
      title: "University of Toronto",
      desc: "Exploring North American academic excellence in downtown Toronto",
      photo: "https://images.unsplash.com/photo-1517935706615-2717063c2225?w=800&q=80",
      date: "October 2025",
    },
    {
      id: 9,
      category: "Campus Visits",
      title: "Imperial College London",
      desc: "South Kensington engineering and life-sciences innovation hub",
      photo: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800&q=80",
      date: "September 2025",
    },
    {
      id: 10,
      category: "Student Farewell Events",
      title: "Cultural Orientation Evening",
      desc: "Preparing outgoing UK & European intakes for international life",
      photo: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&q=80",
      date: "August 2025",
    },
    {
      id: 11,
      category: "University Spotlight Series",
      title: "University of Melbourne",
      desc: "Highlights from Australia's leading Group of Eight institution",
      photo: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=800&q=80",
      date: "July 2025",
    },
    {
      id: 12,
      category: "Visa Success Meetups",
      title: "UK Arrival & Pre-Departure Briefing",
      desc: "Essential arrival logistics, banking, and accommodation onboarding",
      photo: "https://images.unsplash.com/photo-1488085061387-422e29b40080?w=800&q=80",
      date: "June 2025",
    },
  ];

  const categories = ["all", ...Array.from(new Set(galleryItems.map(item => item.category)))];

  const filteredItems = galleryItems.filter(
    item => selectedCategory === "all" || item.category === selectedCategory
  );

  return (
    <div className="min-h-screen bg-brand-subtle">
      <Navigation />

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 brand-hero">
        <div className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#108184]/20 blur-3xl" />
        <MotionWrapper initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <div className="container relative z-10">
            <h1 className="text-4xl sm:text-5xl font-normal tracking-[-0.025em] text-white mb-6">Gallery</h1>
            <p className="text-xl text-[#FAF8F5]/85 max-w-2xl">
              Moments from our community and partner universities
            </p>
          </div>
        </MotionWrapper>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-white border-b border-brand-hairline">
        <div className="container">
          <p className="text-brand-ink font-semibold mb-4">Filter by Category</p>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full font-semibold transition-all capitalize ${
                  selectedCategory === category
                    ? "bg-primary text-white"
                    : "bg-brand-subtle text-brand-ink hover:bg-brand-hairline"
                }`}
              >
                {category === "all" ? "All Moments" : category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20 bg-brand-subtle">
        <div className="container">
          {filteredItems.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredItems.map((item, idx) => (
                <Reveal key={item.id} delay={idx * 0.1}>
                  <Card className="brand-card rounded-2xl overflow-hidden cursor-pointer group">
                    <div className="relative h-52 overflow-hidden bg-[#040F23]">
                      <img
                        src={item.photo}
                        alt={item.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#040F23]/75 via-transparent to-transparent" />
                      <span className="absolute bottom-3 left-3 rounded-full bg-[#040F23]/75 backdrop-blur-sm border border-white/15 px-3 py-1 text-[10px] font-medium tracking-wide text-[#FAF8F5]">
                        {item.date}
                      </span>
                    </div>
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-2.5">
                        <span className="inline-block px-3 py-1 bg-brand-canvas text-accent border border-brand-hairline text-[11px] font-semibold rounded-full">
                          {item.category}
                        </span>
                        <Heart className="w-4 h-4 text-muted-foreground/50 group-hover:text-accent transition-colors" />
                      </div>
                      <h3 className="font-serif text-lg font-medium text-brand-ink mb-1.5 group-hover:text-accent transition-colors">{item.title}</h3>
                      <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{item.desc}</p>
                      <button
                        type="button"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:text-primary transition-colors cursor-pointer"
                        onClick={() => setLocation("/contact")}
                      >
                        Speak with our team <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </Card>
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Images className="w-16 h-16 text-brand-hairline mx-auto mb-4" />
              <p className="text-xl text-brand-ink">No Nawins Education community moments found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Statistics */}
      <section className="py-20 bg-white">
        <div className="container">
          <Reveal>
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-normal tracking-[-0.02em] text-brand-ink mb-4">Our Community in Numbers</h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { number: "5,000+", label: "Happy Students" },
              { number: "750+", label: "Partner Universities" },
              { number: "50+", label: "Success Stories" },
              { number: "15+", label: "Years Experience" },
            ].map((stat, idx) => (
              <Reveal key={idx} delay={idx * 0.1}>
                <Card className="p-8 border border-brand-hairline text-center hover:shadow-lg transition-all">
                  <p className="text-4xl font-bold text-primary mb-2">{stat.number}</p>
                  <p className="text-accent font-semibold">{stat.label}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Share Your Story Section */}
      <section className="py-20 bg-primary">
        <MotionWrapper initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }}>
          <div className="container text-center">
            <h2 className="text-4xl sm:text-5xl font-normal tracking-[-0.025em] text-white mb-4">Share Your Moment</h2>
            <p className="text-xl text-[#FAF8F5]/85 mb-8 max-w-2xl mx-auto">
              Have an amazing story or photo to share? We'd love to feature your journey!
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button
                onClick={() => setLocation("/contact")}
                className="rounded-full bg-accent hover:bg-[#0C6B6E] text-white px-8 py-3 font-semibold"
              >
                Submit Your Story
              </Button>
              <Button
                variant="outline"
                className="rounded-full border border-white/30 text-white hover:bg-white/10 px-8 py-3"
                onClick={() => setLocation("/success-stories")}
              >
                View Success Stories
              </Button>
            </div>
          </div>
        </MotionWrapper>
      </section>

      <Footer />
    </div>
  );
}
