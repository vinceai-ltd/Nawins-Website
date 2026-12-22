import { Facebook, Linkedin, Instagram, Mail, Phone, MapPin, Globe, Users } from "lucide-react";
import { useLocation } from "wouter";
import Logo from "@/components/shared/Logo";
import {
  COMPANY_CONFIG,
  CONTACTS_CONFIG,
  EMAIL_CONFIG,
} from "@shared/nawinsConfig";

function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L1.254 2.25H8.08l4.259 5.629 5.905-5.629Zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

const FOOTER_NAV_LEFT = [
  { label: "Study Destinations", href: "/destinations" },
  { label: "Universities", href: "/universities" },
  { label: "Scholarships", href: "/scholarships" },
  { label: "Eligibility Checker", href: "/eligibility-checker" },
  { label: "Student Services", href: "/services" },
  { label: "Success Stories", href: "/success-stories" },
  { label: "About Us", href: "/about" },
];

const FOOTER_NAV_RIGHT = [
  { label: "College Connect", href: "/college-connect" },
  { label: "Partner With Us", href: "/partners" },
  { label: "Careers", href: "/careers" },
  { label: "Contact Us", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms and Conditions", href: "/terms" },
  { label: "Cookie Policy", href: "/cookies" },
];

const socialLinks = [
  { id: "linkedin", icon: Linkedin, href: CONTACTS_CONFIG.social.linkedin, label: "LinkedIn" },
  { id: "instagram", icon: Instagram, href: CONTACTS_CONFIG.social.instagram, label: "Instagram" },
  { id: "facebook", icon: Facebook, href: CONTACTS_CONFIG.social.facebook, label: "Facebook" },
  { id: "twitter", icon: XIcon, href: CONTACTS_CONFIG.social.x, label: "X (Twitter)" },
  { id: "google", icon: MapPin, href: CONTACTS_CONFIG.offices.india.mapUrl, label: "Google Business Profile" },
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.3fr_1.1fr_0.8fr_0.8fr] gap-x-8 gap-y-8 mb-8">
          {/* Brand */}
          <div className="max-w-sm">
            <div className="mb-4 flex items-center gap-3.5">
              <div className="h-14 w-14 flex items-center justify-center flex-shrink-0">
                <Logo variant="inverse" className="h-14 w-14 object-contain scale-[1.1]" width={56} height={56} />
              </div>
              <div className="min-w-0 leading-none">
                <p className="font-extrabold text-white text-xl sm:text-2xl tracking-[-0.025em] uppercase">
                  {COMPANY_CONFIG.brandName}
                </p>
                <p className="text-[10px] uppercase tracking-[0.14em] text-[#7EDAD6] font-bold mt-1">
                  {COMPANY_CONFIG.tagline}
                </p>
              </div>
            </div>
            <p className="text-sm text-white/80 leading-relaxed mb-4">
              {COMPANY_CONFIG.shortDescription}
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
              href={CONTACTS_CONFIG.social.whatsappCommunity}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#7EDAD6]/35 bg-[#108184]/20 px-4 py-1.5 text-xs font-semibold text-[#7EDAD6] hover:bg-[#108184]/35 hover:text-white transition-colors"
            >
              <Users className="w-3.5 h-3.5" />
              Join Nawins WhatsApp Community
            </a>
          </div>

          {/* Offices & Contact */}
          <div className="space-y-4 text-xs">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#7EDAD6] mb-1">
                INDIA OFFICE
              </p>
              <p className="text-white/85">{CONTACTS_CONFIG.offices.india.city}</p>
              <a href={CONTACTS_CONFIG.phones.india.telHref} className="inline-flex items-center gap-1.5 text-white font-semibold hover:text-[#7EDAD6] mt-0.5">
                <Phone className="w-3.5 h-3.5 text-[#7EDAD6]" /> {CONTACTS_CONFIG.phones.india.display}
              </a>
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#7EDAD6] mb-1">
                UNITED KINGDOM OFFICE
              </p>
              <p className="text-white/85">{CONTACTS_CONFIG.offices.uk.city}</p>
              <a href={CONTACTS_CONFIG.phones.uk.telHref} className="inline-flex items-center gap-1.5 text-white font-semibold hover:text-[#7EDAD6] mt-0.5">
                <Phone className="w-3.5 h-3.5 text-[#7EDAD6]" /> {CONTACTS_CONFIG.phones.uk.display}
              </a>
            </div>
            <div className="pt-1 space-y-1.5">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#7EDAD6] block">EMAIL</span>
                <a href={`mailto:${EMAIL_CONFIG.general}`} className="inline-flex items-center gap-1.5 text-white/90 hover:text-white">
                  <Mail className="w-3.5 h-3.5 text-[#7EDAD6]" /> {EMAIL_CONFIG.general}
                </a>
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#7EDAD6] block">WEBSITE</span>
                <a href={COMPANY_CONFIG.primaryUrl} className="inline-flex items-center gap-1.5 text-white/90 hover:text-white">
                  <Globe className="w-3.5 h-3.5 text-[#7EDAD6]" /> {COMPANY_CONFIG.primaryDomain}
                </a>
              </div>
            </div>
          </div>

          {/* Footer Navigation Col 1 */}
          <div>
            <h3 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7EDAD6] font-sans">
              Explore
            </h3>
            <ul className="space-y-2">
              {FOOTER_NAV_LEFT.map((link) => (
                <li key={link.href}>
                  <button
                    type="button"
                    onClick={() => go(link.href)}
                    className="text-sm text-[#FAF8F5]/80 transition-colors hover:text-white cursor-pointer text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Footer Navigation Col 2 */}
          <div>
            <h3 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7EDAD6] font-sans">
              Connect &amp; Legal
            </h3>
            <ul className="space-y-2">
              {FOOTER_NAV_RIGHT.map((link) => (
                <li key={link.href}>
                  <button
                    type="button"
                    onClick={() => go(link.href)}
                    className="text-sm text-[#FAF8F5]/80 transition-colors hover:text-white cursor-pointer text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Copyright, Credit & Legal Entity Disclosure */}
        <div className="flex flex-col items-center justify-between gap-2 border-t border-white/12 pt-5 md:flex-row text-xs">
          <p className="text-[#FAF8F5]/75 text-center md:text-left">
            © {new Date().getFullYear()} {COMPANY_CONFIG.brandName}. All rights reserved.
          </p>
          <p className="text-[#FAF8F5]/70 text-center">
            Designed &amp; Built by{" "}
            <a
              href="https://www.linkedin.com/in/shahulhameed16/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#7EDAD6] hover:text-white underline underline-offset-2 transition-colors"
            >
              Shahul Hameed
            </a>
          </p>
          <p className="text-[#FAF8F5]/60 text-center md:text-right">
            Registered Legal Entity: {COMPANY_CONFIG.legalEntity}
          </p>
        </div>
      </div>
    </footer>
  );
}
