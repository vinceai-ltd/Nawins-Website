import { MessageCircle, Phone, ArrowRight } from "lucide-react";
import { useLocation } from "wouter";
import { CONTACT_CONFIG, buildWhatsAppUrl, type WhatsAppContext } from "@shared/nawinsConfig";
import { trackEvent } from "@/lib/analytics";

function resolveContextForPath(path: string): WhatsAppContext {
  if (path.includes("study-in-uk") || path === "/uk") return "uk";
  if (path.includes("scholarship")) return "scholarship";
  if (path.includes("budget-calculator")) return "budget_calculator";
  if (path.includes("eligibility")) return "eligibility";
  if (path.includes("college-connect")) return "roadshow";
  if (path === "/") return "homepage";
  return "general";
}

export default function MobileStickyBar() {
  const [location, setLocation] = useLocation();

  // Hide on admin routes
  if (location.startsWith("/admin")) return null;

  const waContext = resolveContextForPath(location);
  const waUrl = buildWhatsAppUrl({ office: "india", context: waContext });

  return (
    <div
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-[#DCE5ED] bg-white/95 backdrop-blur-md px-3 py-2 shadow-[0_-8px_24px_rgba(4,15,35,0.08)]"
      style={{ paddingBottom: "max(0.5rem, env(safe-area-inset-bottom))" }}
      role="region"
      aria-label="Quick student enquiry actions"
    >
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => {
            trackEvent("homepage_cta_click", { cta_location: "mobile_sticky_assessment" });
            setLocation("/free-assessment");
          }}
          className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full brand-cta px-4 py-2.5 text-xs font-bold text-white cursor-pointer"
        >
          <span>Free Assessment</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>

        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackEvent("whatsapp_click", {
              cta_location: "mobile_sticky_whatsapp",
              office: "india",
            })
          }
          aria-label="Chat with Nawins Education on WhatsApp"
          className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#25D366] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#1fb857] transition-colors"
        >
          <MessageCircle className="w-4 h-4" />
          <span>WhatsApp</span>
        </a>

        <a
          href={`tel:${CONTACT_CONFIG.phones.india.e164}`}
          onClick={() =>
            trackEvent("phone_click", {
              cta_location: "mobile_sticky_call",
              office: "india",
            })
          }
          aria-label={`Call ${CONTACT_CONFIG.phones.india.display}`}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DCE5ED] bg-[#F7F9FB] text-[#0C3752]"
        >
          <Phone className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
}
