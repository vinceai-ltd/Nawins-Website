import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import {
  Menu,
  X,
  ArrowRight,
  MapPin,
  Phone,
  ChevronDown,
  MessageCircle,
  Globe,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Logo from "@/components/shared/Logo";
import { CONTACT_CONFIG, buildWhatsAppUrl } from "@shared/nawinsConfig";
import { trackEvent } from "@/lib/analytics";

const STUDENT_SERVICES_MENU = [
  { label: "University Shortlisting", href: "/services#shortlisting" },
  { label: "Admission Guidance", href: "/services#admissions" },
  { label: "Visa Guidance", href: "/visa-guidance" },
  { label: "Education Loan Guidance", href: "/student-essentials#loans" },
  { label: "Accommodation", href: "/student-essentials#accommodation" },
  { label: "Pre-departure Support", href: "/student-essentials#pre-departure" },
  { label: "Parent Counselling", href: "/#parent-guidance" },
];

const RESOURCES_MENU = [
  { label: "Eligibility Checker", href: "/eligibility-checker" },
  { label: "Budget Calculator", href: "/budget-calculator" },
  { label: "Country Comparison", href: "/country-comparison" },
  { label: "Intake Planner", href: "/intake-planner" },
  { label: "Student Success Stories", href: "/success-stories" },
  { label: "Blogs & Guides", href: "/blogs" },
  { label: "Events & Webinars", href: "/college-connect" },
  { label: "FAQs", href: "/faq" },
];

export default function Navigation() {
  const [location, setLocation] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<"services" | "resources" | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const navigate = (href: string) => {
    setOpenDropdown(null);
    setMobileOpen(false);
    if (href.startsWith("/#")) {
      const id = href.slice(2);
      if (location === "/") {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    setLocation(href);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const whatsappUrl = buildWhatsAppUrl({ office: "india", context: "homepage" });

  return (
    <header ref={navRef} className="sticky top-0 z-50">
      {/* Slim utility top strip */}
      <div className="hidden md:block bg-[#040F23] text-white/85 text-[11.5px] border-b border-white/10">
        <div className="container flex items-center justify-between py-1.5 gap-4">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 text-white/90">
              <MapPin className="w-3.5 h-3.5 text-[#7EDAD6]" />
              Head Office: Tiruchengode, Tamil Nadu
            </span>
            <span className="text-white/25">|</span>
            <span className="inline-flex items-center gap-1.5 text-[#7EDAD6] font-medium">
              <span className="h-1.5 w-1.5 rounded-full bg-[#7EDAD6]" />
              2027 International Intakes Open
            </span>
          </div>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => navigate("/college-connect")}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Roadshow 2027
            </button>
            <button
              type="button"
              onClick={() => navigate("/ta")}
              className="inline-flex items-center gap-1 text-[#7EDAD6] hover:text-white font-semibold transition-colors cursor-pointer"
            >
              <Globe className="w-3 h-3" /> தமிழ் / Tamil
            </button>
            <a
              href={`tel:${CONTACT_CONFIG.phones.india.e164}`}
              onClick={() =>
                trackEvent("phone_click", { cta_location: "header_utility_bar", office: "india" })
              }
              className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-[#7EDAD6] transition-colors"
            >
              <Phone className="w-3 h-3 text-[#7EDAD6]" />
              {CONTACT_CONFIG.phones.india.display}
            </a>
          </div>
        </div>
      </div>

      {/* Main White Navigation Bar */}
      <nav
        aria-label="Primary navigation"
        className={`border-b transition-all duration-300 ${
          scrolled
            ? "border-b-[#DCE5ED] bg-white/98 backdrop-blur-xl shadow-[0_12px_32px_-14px_rgba(12,55,82,0.14)]"
            : "border-b-[#DCE5ED] bg-white"
        }`}
      >
        <div className="container flex items-center justify-between py-2 gap-2">
          {/* Brand Logo */}
          <button
            type="button"
            className="flex items-center gap-2.5 text-left group focus-visible:outline-2 focus-visible:outline-[#108184] rounded-xl shrink-0 py-0.5 cursor-pointer"
            onClick={() => navigate("/")}
            aria-label="Nawins Education — Home"
          >
            <div className="h-11 w-11 sm:h-12 sm:w-12 flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-105">
              <Logo
                variant="primary"
                className="h-11 w-11 sm:h-12 sm:w-12 object-contain scale-[1.08]"
                width={48}
                height={48}
              />
            </div>
            <div className="leading-none">
              <p className="font-extrabold text-[#0C3752] tracking-[-0.025em] text-[16px] sm:text-[18px] xl:text-[20px]">
                Nawins Education
              </p>
              <p className="text-[9px] uppercase tracking-[0.11em] text-[#108184] font-bold mt-0.5 hidden sm:block">
                Global Education Consultants
              </p>
            </div>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-2.5 xl:gap-4 min-w-0">
            <button
              type="button"
              onClick={() => navigate("/destinations")}
              className={`py-2 text-[12px] xl:text-[13px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                location === "/destinations" ? "text-[#108184]" : "text-[#3D5265] hover:text-[#108184]"
              }`}
            >
              Destinations
            </button>

            <button
              type="button"
              onClick={() => navigate("/universities")}
              className={`py-2 text-[12px] xl:text-[13px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                location === "/universities" ? "text-[#108184]" : "text-[#3D5265] hover:text-[#108184]"
              }`}
            >
              Universities
            </button>

            <button
              type="button"
              onClick={() => navigate("/scholarships")}
              className={`py-2 text-[12px] xl:text-[13px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                location === "/scholarships" ? "text-[#108184]" : "text-[#3D5265] hover:text-[#108184]"
              }`}
            >
              Scholarships
            </button>

            {/* Student Services Dropdown */}
            <div className="relative">
              <button
                type="button"
                aria-expanded={openDropdown === "services"}
                aria-haspopup="true"
                onClick={() => setOpenDropdown(openDropdown === "services" ? null : "services")}
                className="inline-flex items-center gap-1 py-2 text-[12px] xl:text-[13px] font-semibold text-[#3D5265] hover:text-[#108184] transition-colors whitespace-nowrap cursor-pointer"
              >
                Services <ChevronDown className="w-3.5 h-3.5" />
              </button>
              {openDropdown === "services" && (
                <div className="absolute left-0 top-full mt-1 w-60 rounded-2xl border border-[#DCE5ED] bg-white p-2 shadow-xl z-50">
                  {STUDENT_SERVICES_MENU.map((item) => (
                    <button
                      key={item.href}
                      type="button"
                      onClick={() => navigate(item.href)}
                      className="w-full text-left rounded-xl px-3.5 py-2 text-[13px] font-medium text-[#0C3752] hover:bg-[#F7F9FB] hover:text-[#108184] transition-colors cursor-pointer"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Resources Dropdown */}
            <div className="relative">
              <button
                type="button"
                aria-expanded={openDropdown === "resources"}
                aria-haspopup="true"
                onClick={() => setOpenDropdown(openDropdown === "resources" ? null : "resources")}
                className="inline-flex items-center gap-1 py-2 text-[12px] xl:text-[13px] font-semibold text-[#3D5265] hover:text-[#108184] transition-colors whitespace-nowrap cursor-pointer"
              >
                Resources <ChevronDown className="w-3.5 h-3.5" />
              </button>
              {openDropdown === "resources" && (
                <div className="absolute left-0 top-full mt-1 w-60 rounded-2xl border border-[#DCE5ED] bg-white p-2 shadow-xl z-50">
                  {RESOURCES_MENU.map((item) => (
                    <button
                      key={item.href}
                      type="button"
                      onClick={() => navigate(item.href)}
                      className="w-full text-left rounded-xl px-3.5 py-2 text-[13px] font-medium text-[#0C3752] hover:bg-[#F7F9FB] hover:text-[#108184] transition-colors cursor-pointer"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => navigate("/about")}
              className={`py-2 text-[12px] xl:text-[13px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                location === "/about" ? "text-[#108184]" : "text-[#3D5265] hover:text-[#108184]"
              }`}
            >
              About Us
            </button>

            <button
              type="button"
              onClick={() => navigate("/contact")}
              className={`py-2 text-[12px] xl:text-[13px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                location === "/contact" ? "text-[#108184]" : "text-[#3D5265] hover:text-[#108184]"
              }`}
            >
              Contact
            </button>
          </div>

          {/* Primary Actions & Mobile Menu */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("whatsapp_click", { cta_location: "header_secondary", office: "india" })
              }
              aria-label="Chat with a counsellor on WhatsApp"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[#25D366]/40 bg-[#25D366]/10 px-3 py-2 text-[12px] font-bold text-[#147a3b] hover:bg-[#25D366]/20 transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
              <span className="hidden xl:inline">WhatsApp</span>
            </a>

            <Button
              onClick={() => {
                trackEvent("homepage_cta_click", { cta_location: "header_primary" });
                navigate("/free-assessment");
              }}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full brand-cta px-3.5 xl:px-4 py-2 text-[12px] font-semibold group cursor-pointer whitespace-nowrap"
            >
              <span>Free Assessment</span>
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
              className="lg:hidden border-t border-[#DCE5ED] bg-white overflow-hidden"
            >
              <div className="container py-4 space-y-3 max-h-[75vh] overflow-y-auto">
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { label: "Study Destinations", href: "/destinations" },
                    { label: "Universities & Courses", href: "/universities" },
                    { label: "Scholarships", href: "/scholarships" },
                    { label: "Eligibility Checker", href: "/eligibility-checker" },
                    { label: "Budget Calculator", href: "/budget-calculator" },
                    { label: "Country Comparison", href: "/country-comparison" },
                    { label: "Intake Planner", href: "/intake-planner" },
                    { label: "Visa Guidance", href: "/visa-guidance" },
                    { label: "About Us", href: "/about" },
                    { label: "Contact", href: "/contact" },
                    { label: "Roadshow 2027", href: "/college-connect" },
                    { label: "தமிழ் / Tamil", href: "/ta" },
                  ].map((item) => (
                    <button
                      key={item.href}
                      type="button"
                      onClick={() => navigate(item.href)}
                      className="rounded-xl border border-[#DCE5ED] bg-[#F7F9FB] px-3 py-2.5 text-left text-xs font-semibold text-[#0C3752] hover:border-[#108184]"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
                <div className="flex gap-2 pt-2">
                  <Button
                    onClick={() => navigate("/free-assessment")}
                    className="flex-1 rounded-full brand-cta text-white font-bold text-xs h-11"
                  >
                    Free Assessment
                  </Button>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#25D366] text-white font-bold text-xs h-11"
                  >
                    <MessageCircle className="w-4 h-4" /> WhatsApp
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
