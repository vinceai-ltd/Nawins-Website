import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { Menu, X, ArrowRight, MapPin, Phone, Award, Compass, GraduationCap, Users } from "lucide-react";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Logo from "@/components/shared/Logo";

export default function Navigation() {
  const [location, setLocation] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Destinations", href: "/destinations" },
    { label: "Universities", href: "/universities" },
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Stories", href: "/success-stories" },
    { label: "Blogs", href: "/blogs" },
    { label: "Contact", href: "/contact" },
  ];

  const navigate = (href: string) => {
    setLocation(href);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-50">
      {/* IDP-style slim utility top strip */}
      <div className="hidden md:block bg-[#040F23] text-white/85 text-[11.5px] border-b border-white/10">
        <div className="container flex items-center justify-between py-1.5 gap-4">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 text-white/90">
              <MapPin className="w-3.5 h-3.5 text-[#7EDAD6]" />
              Offices: Tiruchengode (TN) · London (UK)
            </span>
            <span className="text-white/25">|</span>
            <span className="inline-flex items-center gap-1.5 text-[#7EDAD6] font-medium">
              <span className="h-1.5 w-1.5 rounded-full bg-[#7EDAD6]" />
              2027 International Intakes Open
            </span>
          </div>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => navigate("/eligibility-checker")}
              className="inline-flex items-center gap-1 hover:text-white transition-colors cursor-pointer"
            >
              <GraduationCap className="w-3.5 h-3.5 text-[#7EDAD6]" />
              Eligibility Check
            </button>
            <button
              type="button"
              onClick={() => navigate("/scholarships")}
              className="inline-flex items-center gap-1 hover:text-white transition-colors cursor-pointer"
            >
              <Award className="w-3.5 h-3.5 text-[#7EDAD6]" />
              Scholarships
            </button>
            <button
              type="button"
              onClick={() => navigate("/student-essentials")}
              className="inline-flex items-center gap-1 hover:text-white transition-colors cursor-pointer"
            >
              <Compass className="w-3.5 h-3.5 text-[#7EDAD6]" />
              Student Essentials
            </button>
            <a
              href="https://chat.whatsapp.com/Bqy00y2F3qX1jNQLMJmi0P"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#7EDAD6] hover:text-white font-semibold transition-colors"
            >
              <Users className="w-3.5 h-3.5" />
              WhatsApp Community
            </a>
            <a
              href="tel:+919943738177"
              className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-[#7EDAD6] transition-colors"
            >
              <Phone className="w-3 h-3 text-[#7EDAD6]" />
              +91 99437 38177
            </a>
          </div>
        </div>
      </div>

      {/* Main White IDP-style Navigation Bar */}
      <nav
        className={`border-b transition-all duration-300 ${
          scrolled
            ? "border-b-[#DCE5ED] bg-white/98 backdrop-blur-xl shadow-[0_12px_32px_-14px_rgba(12,55,82,0.14)]"
            : "border-b-[#DCE5ED] bg-white"
        }`}
      >
        <div className="container flex items-center justify-between py-2.5 sm:py-3 gap-4">
          {/* IDP-style prominent Brand Mark + Wordmark (always visible) */}
          <button
            type="button"
            className="flex items-center gap-3 sm:gap-4 text-left group focus-visible:outline-none rounded-xl shrink-0 py-0.5"
            onClick={() => navigate("/")}
            aria-label="Nawins Education — Home"
          >
            <div
              className="h-16 w-16 sm:h-[72px] sm:w-[72px] lg:h-[78px] lg:w-[78px] flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-105"
              title="Nawins Education"
            >
              <Logo
                variant="primary"
                className="h-16 w-16 sm:h-[72px] sm:w-[72px] lg:h-[78px] lg:w-[78px] object-contain scale-[1.12]"
                width={78}
                height={78}
              />
            </div>
            <div className="leading-none">
              <p className="font-extrabold text-[#0C3752] tracking-[-0.025em] text-[21px] sm:text-[25px] lg:text-[27px]">
                Nawins Education
              </p>
              <p className="text-[10px] sm:text-[11.5px] uppercase tracking-[0.12em] text-[#108184] font-bold mt-1">
                Global Education Consultants
              </p>
            </div>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-5 xl:gap-6">
            {navLinks.map((link) => {
              const active = location === link.href;
              return (
                <button
                  key={link.href}
                  onClick={() => navigate(link.href)}
                  aria-current={active ? "page" : undefined}
                  className={`relative py-2 text-[13.5px] transition-colors duration-200 whitespace-nowrap ${
                    active
                      ? "text-[#0C3752] font-bold"
                      : "text-[#3D5265] font-semibold hover:text-[#108184]"
                  }`}
                >
                  {link.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active-underline"
                      aria-hidden="true"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className="absolute bottom-0 left-0 right-0 h-[2.5px] rounded-full bg-[#108184]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Primary Actions & Mobile Menu */}
          <div className="flex items-center gap-2.5 shrink-0">
            <Button
              variant="outline"
              onClick={() => navigate("/free-assessment")}
              className="hidden xl:inline-flex rounded-full border-[#DCE5ED] bg-[#F7F9FB] hover:bg-[#EFF4F8] text-[#0C3752] px-4 py-2 text-[13px] font-semibold"
            >
              Free Assessment
            </Button>
            <Button
              onClick={() => navigate("/book-consultation")}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full brand-cta px-5 py-2.5 text-[13px] font-semibold group"
              aria-label="Book free consultation"
            >
              <span>Free Consultation</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Button>

            <button
              type="button"
              className="lg:hidden rounded-xl border border-[#DCE5ED] bg-[#F7F9FB] min-h-[44px] min-w-[44px] flex items-center justify-center hover:bg-[#EFF4F8] transition-colors cursor-pointer"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              {mobileOpen ? (
                <X className="w-5 h-5 text-primary" />
              ) : (
                <Menu className="w-5 h-5 text-primary" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-navigation"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="lg:hidden overflow-hidden border-t border-[#DCE5ED] bg-white/98 backdrop-blur-xl"
            >
              <div className="container space-y-1.5 py-4">
                {navLinks.map((link) => {
                  const active = location === link.href;
                  return (
                    <button
                      key={link.href}
                      onClick={() => navigate(link.href)}
                      className={`block w-full rounded-xl px-4 py-2.5 text-left text-sm font-semibold transition-colors ${
                        active
                          ? "bg-[#0C3752] text-white"
                          : "text-[#0C3752]/85 hover:bg-[#F7F9FB]"
                      }`}
                    >
                      {link.label}
                    </button>
                  );
                })}
                <div className="grid grid-cols-2 gap-2 pt-3">
                  <Button
                    variant="outline"
                    onClick={() => navigate("/eligibility-checker")}
                    className="rounded-full border-[#DCE5ED] py-3 font-semibold text-[#0C3752]"
                  >
                    Eligibility Check
                  </Button>
                  <Button
                    onClick={() => navigate("/book-consultation")}
                    className="rounded-full brand-cta py-3 font-semibold"
                  >
                    Free Counseling
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
