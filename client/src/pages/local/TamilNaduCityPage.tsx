import Navigation from "@/components/navigation/Navigation";
import Footer from "@/components/layout/Footer";
import StudentEnquiryForm from "@/components/shared/StudentEnquiryForm";
import { CONTACT_CONFIG, buildWhatsAppUrl } from "@shared/nawinsConfig";
import { CheckCircle2, MapPin, MessageCircle } from "lucide-react";
import { useRoute } from "wouter";

interface CityProfile {
  slug: string;
  city: string;
  district: string;
  hasPhysicalOffice: boolean;
  officeNote: string;
  regionalHighlights: string;
  popularPathways: string[];
  faqs: { q: string; a: string }[];
}

const CITY_PROFILES: Record<string, CityProfile> = {
  tiruchengode: {
    slug: "tiruchengode",
    city: "Tiruchengode",
    district: "Namakkal District, Tamil Nadu",
    hasPhysicalOffice: true,
    officeNote: `Head Office: ${CONTACT_CONFIG.offices.tiruchengode.address}`,
    regionalHighlights:
      "Students from Tiruchengode's engineering, arts, and science colleges can walk into our Marappa Gounder Plaza head office for in-person profile evaluations, parent counselling in Tamil and English, and document reviews.",
    popularPathways: [
      "MSc Computer Science, Data Science & AI in the UK & Ireland",
      "Engineering & Automotive Master's in Germany & UK",
      "MBA & Management programmes with education loan guidance",
    ],
    faqs: [
      {
        q: "Where is the Nawins Education office in Tiruchengode?",
        a: `Our head office is at ${CONTACT_CONFIG.offices.tiruchengode.shortAddress}, open Monday to Saturday.`,
      },
      {
        q: "Can parents attend counselling in Tamil?",
        a: "Yes. Both in-person and online parent counselling sessions are available in Tamil and English.",
      },
    ],
  },
  namakkal: {
    slug: "namakkal",
    city: "Namakkal",
    district: "Namakkal District, Tamil Nadu",
    hasPhysicalOffice: false,
    officeNote:
      "Served in-person from our nearby Tiruchengode Head Office (~20 km) and via online video/WhatsApp counselling.",
    regionalHighlights:
      "Students across Namakkal district — including Rasipuram, Paramathi Velur, and Tiruchengode — regularly meet our counsellors in-person at Tiruchengode or online for UK, Germany, and Ireland admissions.",
    popularPathways: [
      "Postgraduate Engineering & IT programmes in UK & Germany",
      "Healthcare, Nursing & Life Sciences pathways",
      "Education loan & scholarship planning for Namakkal families",
    ],
    faqs: [
      {
        q: "Do you have a branch in Namakkal town?",
        a: "Our head office is located in Tiruchengode (Namakkal district). Students from Namakkal town can visit our Tiruchengode office or book an online session.",
      },
    ],
  },
  erode: {
    slug: "erode",
    city: "Erode",
    district: "Erode District, Tamil Nadu",
    hasPhysicalOffice: false,
    officeNote:
      "Served via online video counselling and nearby in-person appointments at our Tiruchengode Head Office.",
    regionalHighlights:
      "Erode's textile, engineering, and business graduates receive tailored university shortlists, IELTS/PTE preparation guidance, and transparent INR budget planning.",
    popularPathways: [
      "Supply Chain, International Business & MBA in UK & Europe",
      "B.E./B.Tech to MSc Data Science & Cyber Security",
      "German public university pathways with APS guidance",
    ],
    faqs: [
      {
        q: "How do Erode students connect with Nawins Education?",
        a: "You can book an online video consultation, chat on WhatsApp, or visit our nearby Tiruchengode office.",
      },
    ],
  },
  salem: {
    slug: "salem",
    city: "Salem",
    district: "Salem District, Tamil Nadu",
    hasPhysicalOffice: false,
    officeNote:
      "Served via online video/WhatsApp counselling and scheduled in-person sessions at our Tiruchengode Head Office.",
    regionalHighlights:
      "Supporting engineering, BCom, BSc, and MBA students from Salem with university shortlisting, scholarship applications, and UK/European visa documentation.",
    popularPathways: [
      "MSc Engineering Management & Software Engineering",
      "Postgraduate Accounting, Finance & Business Analytics",
      "Pre-sessional English & MOI-eligible UK options",
    ],
    faqs: [
      {
        q: "Do you help Salem students with education loans?",
        a: "Yes. We guide students and parents on required university offer letters and fee breakdowns for Indian bank education loans.",
      },
    ],
  },
  karur: {
    slug: "karur",
    city: "Karur",
    district: "Karur District, Tamil Nadu",
    hasPhysicalOffice: false,
    officeNote:
      "Served via dedicated online video counselling and WhatsApp support from our Tamil Nadu desk.",
    regionalHighlights:
      "Helping Karur students and families compare total INR study costs across the UK, Germany, Ireland, Australia, and France without hidden charges.",
    popularPathways: [
      "International Business & Supply Chain Management",
      "Computer Science & Cloud Computing Master's",
      "Affordable European public university options",
    ],
    faqs: [
      {
        q: "Can Karur students complete the entire process online?",
        a: "Yes. Profile assessment, shortlisting, SOP review, application filing, and visa document checks are all available online.",
      },
    ],
  },
  coimbatore: {
    slug: "coimbatore",
    city: "Coimbatore",
    district: "Coimbatore District, Tamil Nadu",
    hasPhysicalOffice: false,
    officeNote:
      "Served via online video counselling, campus workshops, and WhatsApp admissions support.",
    regionalHighlights:
      "Supporting Coimbatore's engineering, technology, and management graduates targeting September 2027 and January 2028 intakes in the UK, Germany, Ireland, and Australia.",
    popularPathways: [
      "MSc Artificial Intelligence, Robotics & Data Analytics",
      "MBA & Finance programmes in the UK & France",
      "APS & blocked-account planning for Germany",
    ],
    faqs: [
      {
        q: "Do you conduct college seminars in Coimbatore?",
        a: "Yes. Colleges in Coimbatore can request awareness and scholarship workshops through our College Connect 2027 programme.",
      },
    ],
  },
  tiruppur: {
    slug: "tiruppur",
    city: "Tiruppur",
    district: "Tiruppur District, Tamil Nadu",
    hasPhysicalOffice: false,
    officeNote:
      "Served via online video counselling and WhatsApp support in Tamil and English.",
    regionalHighlights:
      "Guiding Tiruppur students from commerce, fashion/textile management, and engineering backgrounds to accredited international universities.",
    popularPathways: [
      "Fashion Management, Luxury & International Business",
      "BCom / BBA to MSc Finance & Management",
      "UK & Ireland 1-year taught Master's programmes",
    ],
    faqs: [
      {
        q: "Do you guide BCom and BBA students from Tiruppur?",
        a: "Yes. We help commerce and management graduates shortlist 1-year and 2-year Master's programmes matching their marks and budget.",
      },
    ],
  },
  chennai: {
    slug: "chennai",
    city: "Chennai",
    district: "Chennai District, Tamil Nadu",
    hasPhysicalOffice: false,
    officeNote:
      "Served via online video/WhatsApp counselling and scheduled admissions drives.",
    regionalHighlights:
      "Providing Chennai students and working professionals with structured university shortlists, scholarship deadline tracking, and UK/EU/Australia visa preparation.",
    popularPathways: [
      "Working professionals pursuing Executive MBA or MSc Data Science",
      "Engineering graduates targeting UK, Germany, and Ireland",
      "Scholarship & 2027 intake timeline planning",
    ],
    faqs: [
      {
        q: "Can working professionals in Chennai book evening or Saturday slots?",
        a: "Yes. Our counsellors are available Monday to Saturday, 9:00 AM to 6:00 PM IST.",
      },
    ],
  },
};

export default function TamilNaduCityPage() {
  const [, params] = useRoute("/study-abroad-consultants/:city");
  const slug = (params?.city || "tiruchengode").toLowerCase();
  const profile = CITY_PROFILES[slug] ?? CITY_PROFILES.tiruchengode;

  return (
    <div className="min-h-screen bg-brand-subtle pb-16 md:pb-0">
      <Navigation />

      <section className="brand-hero py-14 text-white">
        <div className="container max-w-4xl mx-auto text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full brand-glass-dark px-4 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#7EDAD6] mb-4">
            <MapPin className="w-3.5 h-3.5" /> {profile.district}
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-[-0.025em] mb-4">
            Study Abroad Consultants for {profile.city} Students
          </h1>
          <p className="text-white/85 text-sm sm:text-base max-w-2xl mx-auto">
            {profile.regionalHighlights}
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="container max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-8">
          <div className="space-y-6">
            <div className="rounded-2xl border border-brand-hairline bg-white p-6 space-y-3">
              <h2 className="text-lg font-bold text-primary">Counselling Availability in {profile.city}</h2>
              <p className="text-xs font-semibold text-accent">{profile.officeNote}</p>
              <p className="text-xs text-muted-foreground">
                Tamil &amp; English counselling · Free initial profile assessment · Parent guidance included.
              </p>
              <a
                href={buildWhatsAppUrl({
                  office: "india",
                  customMessage: `Hi Nawins Education, I am a student from ${profile.city} looking for study abroad guidance for 2027.`,
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#1fb857]"
              >
                <MessageCircle className="w-4 h-4" /> WhatsApp {profile.city} Desk
              </a>
            </div>

            <div className="rounded-2xl border border-brand-hairline bg-white p-6 space-y-3">
              <h2 className="text-lg font-bold text-primary">Popular Pathways for {profile.city} Graduates</h2>
              <ul className="space-y-2.5">
                {profile.popularPathways.map((p) => (
                  <li key={p} className="flex items-start gap-2 text-xs sm:text-sm text-primary">
                    <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-brand-hairline bg-white p-6 space-y-4">
              <h2 className="text-lg font-bold text-primary">Questions from {profile.city} Students</h2>
              {profile.faqs.map((f) => (
                <div key={f.q} className="border-b border-brand-hairline last:border-0 pb-3 last:pb-0">
                  <p className="text-sm font-bold text-primary">{f.q}</p>
                  <p className="text-xs text-muted-foreground mt-1">{f.a}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-brand-hairline bg-white p-6 sm:p-8 shadow-sm h-fit">
            <StudentEnquiryForm
              leadSource={`Local SEO — ${profile.city}`}
              whatsappContext="homepage"
              title={`Free Assessment for ${profile.city} Students`}
              subtitle="Get university options matched to your marks and budget."
            />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
