import { Facebook, Linkedin, Instagram, Mail, Phone, MapPin, Users } from "lucide-react";
import { useLocation } from "wouter";
import Logo from "@/components/shared/Logo";

function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L1.254 2.25H8.08l4.259 5.629 5.905-5.629Zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

const footerLinks: Record<string, { label: string; href: string }[]> = {
  Company: [
    { label: "About Us", href: "/about" },
    { label: "Student Services", href: "/services" },
    { label: "Study Destinations", href: "/destinations" },
    { label: "Universities & Courses", href: "/universities" },
    { label: "Partner With Us", href: "/partners" },
    { label: "College Connect 2027", href: "/college-connect" },
    { label: "Careers", href: "/careers" },
    { label: "Contact", href: "/contact" },
  ],
  Resources: [
    { label: "Eligibility Checker", href: "/eligibility-checker" },
    { label: "Budget Calculator", href: "/budget-calculator" },
    { label: "Country Comparison", href: "/country-comparison" },
    { label: "Intake Planner", href: "/intake-planner" },
    { label: "Book Consultation", href: "/book-consultation" },
    { label: "Visa Guidance", href: "/visa-guidance" },
    { label: "Scholarships", href: "/scholarships" },
    { label: "Tamil Nadu Guidance", href: "/study-abroad-consultants/tiruchengode" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Cookie Policy", href: "/cookies" },
    { label: "FAQ", href: "/faq" },
    { label: "தமிழ் / Tamil", href: "/ta" },
  ],
};

const socialLinks = [
  { id: "linkedin", icon: Linkedin, href: "https://www.linkedin.com/company/nawins-education/", label: "LinkedIn" },
  { id: "instagram", icon: Instagram, href: "https://www.instagram.com/nawins_education/", label: "Instagram" },
  { id: "facebook", icon: Facebook, href: "https://www.facebook.com/profile.php?id=61590763943705", label: "Facebook" },
  { id: "twitter", icon: XIcon, href: "https://www.x.com/nawinseducation/", label: "X (Twitter)" },
  { id: "google", icon: MapPin, href: "https://maps.app.goo.gl/6vQP9QaPtvaMpx1A8", label: "Google Business Profile" },
];

export default function Footer() {
  const [, setLocation] = useLocation();

  const go = (href: string) => {
    setLocation(href);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="brand-hero text-white border-t-2 border-t-accent">
      <div className="container py-10 lg:py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_0.9fr] gap-x-8 gap-y-8 mb-8">
          {/* Brand */}
          <div className="max-w-sm">
            <div className="mb-4 flex items-center gap-3.5">
              <div className="h-16 w-16 sm:h-[72px] sm:w-[72px] flex items-center justify-center flex-shrink-0">
                <Logo variant="inverse" className="h-16 w-16 sm:h-[72px] sm:w-[72px] object-contain scale-[1.12]" width={72} height={72} />
              </div>
              <div className="min-w-0 leading-none">
                <p className="font-extrabold text-white text-2xl sm:text-[26px] tracking-[-0.025em]">Nawins Education</p>
                <p className="text-[10.5px] sm:text-[11.5px] uppercase tracking-[0.14em] text-[#7EDAD6] font-bold mt-1">
                  Global Education Consultants
                </p>
              </div>
            </div>
            <p className="text-sm text-white/80 leading-relaxed mb-4">
              Trusted overseas education consultancy helping students secure admissions, scholarships, and visas across 21 global study destinations.
            </p>
            <div className="flex gap-2 mb-4">
              {socialLinks.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Follow us on ${social.label}`}
                  className="flex items-center justify-center w-8 h-8 rounded-full border border-white/15 bg-white/[0.05] text-[#FAF8F5]/80 transition-colors hover:border-accent hover:bg-accent hover:text-white"
                >
                  <social.icon className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
            <a
              href="https://chat.whatsapp.com/Bqy00y2F3qX1jNQLMJmi0P"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#7EDAD6]/35 bg-[#108184]/20 px-4 py-1.5 text-xs font-semibold text-[#7EDAD6] hover:bg-[#108184]/35 hover:text-white transition-colors"
            >
              <Users className="w-3.5 h-3.5" />
              Join Nawins WhatsApp Community
            </a>
          </div>

          {/* Compact 3 link columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7EDAD6] font-sans">
                {category}
              </h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.href}>
                    <button
                      type="button"
                      onClick={() => go(link.href)}
                      className="text-sm text-[#FAF8F5]/75 transition-colors hover:text-white cursor-pointer"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Single compact contact + office bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 rounded-xl brand-glass-dark px-5 py-3.5 mb-6 text-xs">
          <a href="mailto:info@nawinsedutech.com" className="flex items-center gap-2.5 group">
            <Mail className="w-4 h-4 text-[#7EDAD6] shrink-0" />
            <span className="text-[#FAF8F5]/85 group-hover:text-white transition-colors truncate">
              info@nawinsedutech.com
            </span>
          </a>
          <a href="tel:+919943738177" className="flex items-center gap-2.5 group">
            <Phone className="w-4 h-4 text-[#7EDAD6] shrink-0" />
            <span className="text-[#FAF8F5]/85 group-hover:text-white transition-colors">
              +91 99437 38177 (India)
            </span>
          </a>
          <a href="tel:+447778099414" className="flex items-center gap-2.5 group">
            <Phone className="w-4 h-4 text-[#7EDAD6] shrink-0" />
            <span className="text-[#FAF8F5]/85 group-hover:text-white transition-colors">
              +44 77780 99414 (UK)
            </span>
          </a>
          <div className="flex items-center gap-2.5">
            <MapPin className="w-4 h-4 text-[#7EDAD6] shrink-0" />
            <span className="text-[#FAF8F5]/75 truncate" title="No 59/3 - 13/4, 3rd Floor, Marappa Gounder Plaza, West Car Street, Tiruchengode, Namakkal – 637211">
              Tiruchengode, Tamil Nadu · London
            </span>
          </div>
        </div>

        {/* Copyright & Developer Attribution */}
        <div className="flex flex-col items-center justify-between gap-2 border-t border-white/12 pt-5 sm:flex-row text-xs">
          <p className="text-[#FAF8F5]/60 text-center sm:text-left">
            © {new Date().getFullYear()} Nawins EduTech Private Limited (Brand: Nawins Education). All rights reserved.
          </p>
          <a
            href="https://www.linkedin.com/in/shahul-hameed16/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#FAF8F5]/55 hover:text-white transition-colors"
          >
            Designed &amp; Built by Shahul Hameed
          </a>
        </div>
      </div>
    </footer>
  );
}
