import Navigation from "@/components/navigation/Navigation";
import Footer from "@/components/layout/Footer";
import StudentEnquiryForm from "@/components/shared/StudentEnquiryForm";
import { buildWhatsAppUrl } from "@shared/nawinsConfig";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { useLocation } from "wouter";

export default function TamilHomePage() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-brand-subtle pb-16 md:pb-0" lang="ta">
      <Navigation />

      <section className="brand-hero py-14 text-white">
        <div className="container max-w-4xl mx-auto text-center">
          <span className="inline-block rounded-full brand-glass-dark px-4 py-1 text-xs font-semibold text-[#7EDAD6] mb-4">
            தமிழ்நாடு மாணவர்கள் &amp; பெற்றோருக்கான வழிகாட்டல்
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold leading-tight mb-4">
            உங்கள் மதிப்பெண் மற்றும் பட்ஜெட்டுக்கு எந்த வெளிநாட்டுப் பல்கலைக்கழகம் பொருந்தும்?
          </h1>
          <p className="text-white/85 text-sm sm:text-base max-w-2xl mx-auto mb-6">
            இங்கிலாந்து (UK), ஜெர்மனி, அயர்லாந்து, ஆஸ்திரேலியா, பிரான்ஸ் மற்றும் கனடா ஆகிய நாடுகளில் உயர்கல்வி, கல்வி உதவித்தொகை (Scholarships) மற்றும் விசா வழிகாட்டுதலை தமிழ் மற்றும் ஆங்கிலத்தில் பெறுங்கள்.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={buildWhatsAppUrl({
                office: "india",
                customMessage: "வணக்கம் நவின்ஸ் எஜுகேஷன், வெளிநாட்டு உயர்கல்வி குறித்து தமிழில் ஆலோசனை பெற விரும்புகிறேன்.",
              })}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white hover:bg-[#1fb857]"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp-ல் தமிழில் பேச
            </a>
            <button
              type="button"
              onClick={() => setLocation("/")}
              className="rounded-full border border-white/30 px-5 py-3 text-xs font-semibold text-white hover:bg-white/10 cursor-pointer"
            >
              Switch to English
            </button>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="rounded-2xl border border-brand-hairline bg-white p-6 space-y-3">
              <h2 className="text-lg font-bold text-primary">நவின்ஸ் எஜுகேஷன் சேவைகள்</h2>
              {[
                "இலவச ஆரம்ப தகுதி மதிப்பீடு (Free Initial Assessment)",
                "மதிப்பெண் மற்றும் பட்ஜெட்டுக்கு ஏற்ப பல்கலைக்கழகத் தேர்வு",
                "கல்வி உதவித்தொகை மற்றும் கல்விக் கடன் (Education Loan) வழிகாட்டுதல்",
                "பெற்றோர்களுக்கான வெளிப்படையான செலவு மற்றும் பாதுகாப்பு விளக்கம்",
                "விசா ஆவண சரிபார்ப்பு மற்றும் பயணத்திற்கு முந்தைய வழிகாட்டுதல்",
              ].map((item) => (
                <div key={item} className="flex items-start gap-2 text-sm text-primary">
                  <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-1" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-brand-hairline bg-white p-6 sm:p-8 shadow-sm">
            <StudentEnquiryForm
              leadSource="Tamil Landing Page"
              whatsappContext="homepage"
              title="இலவச ஆலோசனைக்கு பதிவு செய்யுங்கள்"
              subtitle="உங்கள் பெயர், WhatsApp எண் மற்றும் கல்வித் தகுதியை உள்ளிடவும்."
            />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
