import { CheckCircle2, Clock, Phone, MessageCircle } from "lucide-react";
import StudentEnquiryForm from "@/components/shared/StudentEnquiryForm";
import { CONTACT_CONFIG, buildWhatsAppUrl } from "@shared/nawinsConfig";
import { trackEvent } from "@/lib/analytics";

export default function ContactFormPremium() {
  const indiaWaUrl = buildWhatsAppUrl({ office: "india", context: "homepage" });

  return (
    <section className="py-16 sm:py-20 bg-white" id="free-assessment">
      <div className="container">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 pb-6 border-b border-brand-hairline">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-accent mb-2">
                Student Admissions Desk
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-primary">
                Get Your Free University Shortlist
              </h2>
            </div>
            <p className="text-sm text-muted-foreground max-w-sm">
              Personalised study abroad guidance — no appointment or document upload required.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] rounded-2xl overflow-hidden shadow-[0_24px_56px_-20px_rgba(4,15,35,0.16)] border border-brand-hairline">
            {/* Advisor Promise Panel */}
            <div className="brand-hero p-8 md:p-10 text-white flex flex-col justify-between gap-8">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-[#7EDAD6] mb-5">
                  <Clock className="w-3.5 h-3.5 text-[#7EDAD6]" /> Dedicated Admissions Support
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 leading-snug">
                  Tailored admissions strategy for 2027 intakes.
                </h3>
                <p className="text-sm text-white/80 leading-relaxed mb-7">
                  Share your academic qualification and preferred destination. Our counsellors will prepare a focused university shortlist, scholarship options, and budget roadmap.
                </p>

                <ul className="space-y-3 text-sm text-white/90">
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#7EDAD6] shrink-0" /> Free Initial Profile Assessment
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#7EDAD6] shrink-0" /> Personalised University Shortlisting
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#7EDAD6] shrink-0" /> Scholarship, Loan &amp; Visa Guidance
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#7EDAD6] shrink-0" /> Parent Counselling &amp; Tamil/English Support
                  </li>
                </ul>
              </div>

              <div className="pt-6 border-t border-white/15 flex flex-wrap gap-3">
                <a
                  href={`tel:${CONTACT_CONFIG.phones.india.e164}`}
                  onClick={() =>
                    trackEvent("phone_click", {
                      cta_location: "home_enquiry_panel",
                      office: "india",
                    })
                  }
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs font-medium text-white hover:bg-white/10 transition"
                >
                  <Phone className="w-3.5 h-3.5 text-[#7EDAD6]" /> {CONTACT_CONFIG.phones.india.display}
                </a>
                <a
                  href={indiaWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("whatsapp_click", {
                      cta_location: "home_enquiry_panel",
                      office: "india",
                    })
                  }
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs font-medium text-white hover:bg-white/10 transition"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#7EDAD6]" /> WhatsApp Counsellor
                </a>
              </div>
            </div>

            {/* Reusable High-Conversion Form Panel */}
            <div className="bg-white p-7 md:p-10">
              <StudentEnquiryForm
                leadSource="Homepage Student Enquiry"
                whatsappContext="homepage"
                compact
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
