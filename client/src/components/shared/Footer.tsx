import { Facebook, Linkedin, Instagram, Mail, Phone, MapPin } from "lucide-react";
import { useLocation } from "wouter";
import { toast } from "sonner";
import Logo from "@/components/shared/Logo";

// X (formerly Twitter) official logo
function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L1.254 2.25H8.08l4.259 5.629 5.905-5.629Zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

const footerLinks: Record<string, { id: string; label: string; href: string }[]> = {
  Company: [
    { id: "about-us", label: "About Us", href: "/about" },
    { id: "services", label: "Services", href: "/services" },
    { id: "destinations", label: "Destinations", href: "/destinations" },
    { id: "universities", label: "Universities", href: "/universities" },
    { id: "contact", label: "Contact", href: "/contact" },
    { id: "careers", label: "Careers", href: "/careers" },
  ],
  Resources: [
    { id: "success-stories", label: "Success Stories", href: "/success-stories" },
    { id: "blogs", label: "Blogs", href: "/blogs" },
    { id: "gallery", label: "Gallery", href: "/gallery" },
    { id: "faq", label: "FAQ", href: "/faq" },
    { id: "consultation", label: "Book Consultation", href: "/book-consultation" },
    { id: "student-essentials", label: "Student Essentials", href: "/student-essentials" },
    { id: "refer-friend", label: "Refer a Friend", href: "/refer-a-friend" },
    { id: "visa-guidance", label: "Visa Guidance", href: "/visa-guidance" },
    { id: "scholarships", label: "Scholarships", href: "/scholarships" },
  ],
  Legal: [
    { id: "privacy", label: "Privacy Policy", href: "/privacy" },
    { id: "terms", label: "Terms of Service", href: "/terms" },
    { id: "cookies", label: "Cookie Policy", href: "/cookies" },
  ],
};

const socialLinks = [
  { id: "facebook", icon: Facebook, href: "https://www.facebook.com/profile.php?id=61590763943705", label: "Facebook" },
  { id: "linkedin", icon: Linkedin, href: "https://www.linkedin.com/company/nawins-education/", label: "LinkedIn" },
  { id: "instagram", icon: Instagram, href: "https://www.instagram.com/nawins_education/", label: "Instagram" },
  { id: "twitter", icon: XIcon, href: "https://www.x.com/nawinseducation/", label: "X (Twitter)" },
  { id: "google", icon: MapPin, href: "https://maps.app.goo.gl/6vQP9QaPtvaMpx1A8", label: "Google Business Profile" },
];

export default function Footer() {
  const [, setLocation] = useLocation();

  const handleFooterNavigation = (href: string, label: string) => {
    if (href.startsWith("/")) {
      setLocation(href);
      return;
    }
    toast.info(`${label} is coming soon.`);
  };

  return (
    <footer className="relative overflow-hidden bg-brand-ink text-blue-100">
      <div className="pointer-events-none absolute -top-32 left-0 h-72 w-72 rounded-full bg-blue-600/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-28 right-0 h-72 w-72 rounded-full bg-amber-300/20 blur-3xl" />

      <div className="container relative py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr] gap-x-10 gap-y-12 mb-12">
          {/* Brand */}
          <div className="max-w-sm">
            <div className="mb-5 flex items-center gap-3">
              <div className="relative flex-shrink-0">
                <div className="absolute inset-0 rounded-full bg-amber-300/30 blur-md" />
                <div className="relative h-12 w-12 rounded-full overflow-hidden bg-white/15">
                  <Logo className="absolute inset-0 w-full h-full object-contain" width={48} height={48} />
                </div>
              </div>
              <div className="min-w-0">
                <p className="font-bold text-white leading-tight">Nawins Education</p>
                <p className="text-[11px] uppercase tracking-[0.12em] text-blue-200/90 leading-snug whitespace-nowrap">
                  Global Education Consultants
                </p>
              </div>
            </div>
            <p className="text-sm text-blue-100/75 leading-relaxed">
              Empowering Minds. Building Futures.
            </p>
            <p className="text-sm text-blue-100/75 leading-relaxed mt-2">
              Trusted overseas education consultants helping students pursue higher education opportunities in the UK, Canada, Australia, Ireland, Germany and beyond.
            </p>

            {/* Social links live with the brand block for a tighter, less gappy layout */}
            <div className="flex gap-3 mt-6">
              {socialLinks.map((social) => (
                <a
                  key={`social-${social.id}`}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Follow us on ${social.label}`}
                  className="flex items-center justify-center w-9 h-9 rounded-full border border-white/15 bg-white/5 text-blue-100/80 transition-all hover:border-amber-300/50 hover:text-amber-300 hover:bg-white/10"
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={`footer-category-${category}`}>
              <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-white/90">{category}</h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={`footer-link-${link.id}`}>
                    <button
                      onClick={() => handleFooterNavigation(link.href, link.label)}
                      className="text-sm text-blue-100/75 transition-colors hover:text-amber-300"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 rounded-2xl bg-white/[0.04] border border-white/10 px-6 py-5 mb-10">
          <a href="mailto:info@nawinsedutech.com" className="flex items-center gap-2.5 group">
            <span className="flex-shrink-0 w-8 h-8 rounded-lg bg-amber-300/15 flex items-center justify-center group-hover:bg-amber-300/25 transition-colors">
              <Mail className="w-3.5 h-3.5 text-amber-300" />
            </span>
            <span className="text-sm text-blue-100/85 group-hover:text-amber-300 transition-colors truncate">info@nawinsedutech.com</span>
          </a>
          <a href="tel:+919943738177" className="flex items-center gap-2.5 group">
            <span className="flex-shrink-0 w-8 h-8 rounded-lg bg-amber-300/15 flex items-center justify-center group-hover:bg-amber-300/25 transition-colors">
              <Phone className="w-3.5 h-3.5 text-amber-300" />
            </span>
            <span className="text-sm text-blue-100/85 group-hover:text-amber-300 transition-colors">+91 99437 38177 (India)</span>
          </a>
          <a href="tel:+447778099414" className="flex items-center gap-2.5 group">
            <span className="flex-shrink-0 w-8 h-8 rounded-lg bg-amber-300/15 flex items-center justify-center group-hover:bg-amber-300/25 transition-colors">
              <Phone className="w-3.5 h-3.5 text-amber-300" />
            </span>
            <span className="text-sm text-blue-100/85 group-hover:text-amber-300 transition-colors">+44 77780 99414 (UK)</span>
          </a>
        </div>

        <div className="flex items-start gap-2.5 mb-10">
          <MapPin className="mt-0.5 h-4 w-4 text-amber-300 flex-shrink-0" />
          <p className="text-sm text-blue-100/70 leading-relaxed">
            No 59/3 - 13/4, 3rd Floor, HDFC Bank Upstairs, Marappa Gounder Plaza, West Car Street, Tiruchengode, Namakkal – 637211
          </p>
        </div>

        {/* Copyright bar */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-xs text-blue-100/60 text-center sm:text-left">
            © 2026 Nawins Edutech Private Limited. All Rights Reserved.
          </p>
          <a
            href="https://www.linkedin.com/in/shahul-hameed16/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-blue-100/40 hover:text-amber-300 transition-colors"
          >
            Designed &amp; Built by Shahul Hameed
          </a>
        </div>
      </div>
    </footer>
  );
}
