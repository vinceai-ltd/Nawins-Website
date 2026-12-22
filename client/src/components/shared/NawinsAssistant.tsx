import { useState, useRef, useEffect } from "react";
import { X, Send, MessageCircle, Phone, MessageSquare } from "lucide-react";
import { useLocation } from "wouter";
import { CONTACT_CONFIG, buildWhatsAppUrl } from "@shared/nawinsConfig";
import { trackEvent } from "@/lib/analytics";

// ── Contact constants ─────────────────────────────────────────────
const INDIA_PHONE   = CONTACT_CONFIG.phones.india.display;
const UK_PHONE      = CONTACT_CONFIG.phones.uk.display;
const WA_INDIA      = buildWhatsAppUrl({ office: "india", context: "homepage" });
const WA_UK         = buildWhatsAppUrl({ office: "uk", context: "uk" });
const CALENDAR_LINK = CONTACT_CONFIG.calendarBookingUrl;

// ── Conversation flows ────────────────────────────────────────────
type Option = { label: string; next: string };
type Flow   = { message: string; options?: Option[]; action?: string };

const FLOWS: Record<string, Flow> = {
  start: {
    message: "Welcome to Nawins Education. How may our admissions consultants assist you today?",
    options: [
      { label: "Study in the UK",        next: "study_uk" },
      { label: "Other Destinations",     next: "destinations" },
      { label: "Visa Guidance",          next: "visa" },
      { label: "Fees & Scholarships",    next: "fees" },
      { label: "IELTS & English Tests",  next: "ielts" },
      { label: "Speak with a Counselor", next: "contact" },
    ],
  },

  study_uk: {
    message: "Great choice! 🇬🇧 The UK is our primary destination. We work with 10+ UK universities including Greenwich, UEL, Roehampton, Ulster, and more. What would you like to know?",
    options: [
      { label: "🏫 Which universities?",     next: "uk_unis" },
      { label: "📋 Visa requirements",       next: "uk_visa" },
      { label: "💷 Tuition fees & costs",    next: "uk_fees" },
      { label: "📅 When to apply (intakes)", next: "uk_intakes" },
      { label: "⬅️ Main menu",              next: "start" },
    ],
  },

  uk_unis: {
    message: "Our active UK partners include:\n\n🏛️ University of Greenwich\n🏛️ University of East London (UEL)\n🏛️ University of Roehampton\n🏛️ Ulster University London\n🏛️ Univ. of West of Scotland\n🏛️ The University of Law\n🏛️ University of Chester\n🏛️ University of Portsmouth\n🏛️ Regent College London\n🏛️ QA Higher Education\n\nCourses available in Business, Engineering, IT, Law, Health, and more. Want to book a free consultation?",
    options: [
      { label: "📅 Book free consultation",  next: "book" },
      { label: "💷 See fees",                next: "uk_fees" },
      { label: "⬅️ Back",                   next: "study_uk" },
    ],
  },

  uk_visa: {
    message: "🇬🇧 UK Student Visa key requirements:\n\n✅ Unconditional offer letter from UK university\n✅ CAS (Confirmation of Acceptance for Studies)\n✅ IELTS 6.0+ or equivalent\n✅ Financial proof (1 year tuition + £1,483/month London or £1,136/month outside London)\n✅ Valid passport (6+ months validity)\n✅ TB test (from India - required)\n\nWe guide you through every step of the visa process!",
    options: [
      { label: "📋 Full visa guidance page", next: "visa_page" },
      { label: "📅 Book visa consultation",  next: "book" },
      { label: "⬅️ Back",                   next: "study_uk" },
    ],
  },

  visa_page: {
    message: "Our Visa Guidance page has a complete step-by-step UK visa checklist, document requirements, and timeline. Let me take you there!",
    options: [
      { label: "📋 Open Visa Guidance page", next: "goto_visa" },
      { label: "📅 Book consultation",        next: "book" },
      { label: "⬅️ Main menu",              next: "start" },
    ],
    action: "goto_visa",
  },

  goto_visa: {
    message: "Opening our Visa Guidance page for you... 🔗",
    action: "navigate:/visa-guidance",
    options: [{ label: "⬅️ Main menu", next: "start" }],
  },

  uk_fees: {
    message: "💷 Typical UK university costs for international students:\n\n📚 Tuition fees: £10,000–£16,000/year\n🏠 Living costs: £12,000–£15,000/year\n✈️ One-way flight: ~₹55,000–₹80,000\n\nScholarships available! Many of our partner universities offer 10%–50% tuition discounts for eligible students.",
    options: [
      { label: "🎓 View scholarships",       next: "scholarships" },
      { label: "📅 Book free consultation",  next: "book" },
      { label: "⬅️ Back",                   next: "study_uk" },
    ],
  },

  uk_intakes: {
    message: "📅 UK universities have 3 main intakes:\n\n🍂 September (main) — Largest intake, most courses available\n❄️  January — Good availability at most partners\n🌸 May/June — Limited courses, selective universities\n\n⏰ Recommended: Apply 3–6 months before your target intake. We handle the full application process!",
    options: [
      { label: "📅 Start my application",    next: "book" },
      { label: "🏛️ See our universities",    next: "uk_unis" },
      { label: "⬅️ Back",                   next: "study_uk" },
    ],
  },

  destinations: {
    message: "🌍 We help students study in 21 countries! Choose a region:",
    options: [
      { label: "🇬🇧 United Kingdom",         next: "study_uk" },
      { label: "🇨🇦 Canada",                 next: "dest_canada" },
      { label: "🇦🇺 Australia",              next: "dest_australia" },
      { label: "🇮🇪 Ireland / Europe",       next: "dest_europe" },
      { label: "🇬🇪 Georgia / MBBS",         next: "dest_georgia" },
      { label: "⬅️ Main menu",              next: "start" },
    ],
  },

  dest_canada: {
    message: "🇨🇦 Canada is a top destination for post-study work rights (up to 3 years PGWP). Key info:\n\n📚 Average fees: CAD 15,000–30,000/year\n🏠 Living: CAD 12,000–18,000/year\n📋 Visa: Student Permit required\n🎓 Top courses: Business, IT, Engineering, Healthcare\n\nWant to explore your options?",
    options: [
      { label: "📅 Book free consultation",  next: "book" },
      { label: "🌍 Other countries",         next: "destinations" },
      { label: "⬅️ Main menu",              next: "start" },
    ],
  },

  dest_australia: {
    message: "🇦🇺 Australia offers 2–4 years post-study work visa. Key info:\n\n📚 Average fees: AUD 20,000–35,000/year\n🏠 Living: AUD 20,000–25,000/year\n📋 Visa: Student Visa (subclass 500)\n🎓 Top courses: Engineering, Nursing, Business, IT\n\nAustralia is opening Phase 2 expansion for Nawins students in 2027!",
    options: [
      { label: "📅 Book free consultation",  next: "book" },
      { label: "🌍 Other countries",         next: "destinations" },
      { label: "⬅️ Main menu",              next: "start" },
    ],
  },

  dest_europe: {
    message: "🌍 European options we cover:\n\n🇮🇪 Ireland — English-speaking, EU access, strong tech sector\n🇩🇪 Germany — Affordable/free public universities\n🇫🇷 France — Top-ranked business schools\n🇳🇱 Netherlands — English-taught programmes\n🇸🇪 Sweden — Innovation hub with strong tech & sustainability programmes\n🇪🇸 Spain / 🇮🇹 Italy / 🇲🇹 Malta — Affordable fees\n\nAll enquiries are handled by our counsellors.",
    options: [
      { label: "📅 Book free consultation",  next: "book" },
      { label: "🌍 All destinations",        next: "destinations" },
      { label: "⬅️ Main menu",              next: "start" },
    ],
  },

  dest_georgia: {
    message: "🇬🇪 Georgia is very popular for MBBS! Key advantages:\n\n✅ NMC-approved medical universities\n✅ Affordable fees (₹18–25 lakhs total)\n✅ English-medium programmes\n✅ No donation / management quota\n✅ European lifestyle + safe environment\n\n10+ universities available through Nawins.",
    options: [
      { label: "📅 Book MBBS consultation",  next: "book" },
      { label: "🌍 Other countries",         next: "destinations" },
      { label: "⬅️ Main menu",              next: "start" },
    ],
  },

  visa: {
    message: "📋 We provide end-to-end visa support for all our destinations. Which country are you applying to?",
    options: [
      { label: "🇬🇧 UK Student Visa (Tier 4)", next: "uk_visa" },
      { label: "🇨🇦 Canada Student Permit",    next: "dest_canada" },
      { label: "🇦🇺 Australia Student Visa",   next: "dest_australia" },
      { label: "📋 General visa guidance",      next: "visa_page" },
      { label: "📅 Book visa consultation",     next: "book" },
      { label: "⬅️ Main menu",               next: "start" },
    ],
  },

  fees: {
    message: "💰 Here\'s a rough cost overview by destination:\n\n🇬🇧 UK: £10k–16k/year tuition + £12k–15k living\n🇨🇦 Canada: CAD 15k–30k/year total\n🇦🇺 Australia: AUD 20k–35k/year total\n🇮🇪 Ireland: €10k–20k/year total\n🇩🇪 Germany: €0–3k/year (public universities!)\n🇬🇪 Georgia: ₹18–25 lakhs (full MBBS)\n\nScholarships can reduce costs by 10%–50%!",
    options: [
      { label: "🎓 View scholarships",        next: "scholarships" },
      { label: "🆓 Free eligibility check",   next: "goto_eligibility" },
      { label: "📅 Book consultation",        next: "book" },
      { label: "⬅️ Main menu",              next: "start" },
    ],
  },

  scholarships: {
    message: "🎓 Scholarships available through Nawins partner universities:\n\n🏆 International Excellence Award — up to 50% tuition discount\n🌟 Merit Scholarship — up to £3,000/year\n🤝 Early Application Discount — up to 15%\n📋 Government scholarships (Chevening, Commonwealth)\n\nEligibility depends on your academic record, test scores, and chosen course.",
    options: [
      { label: "📋 See scholarships page",   next: "goto_scholarships" },
      { label: "🆓 Check my eligibility",    next: "goto_eligibility" },
      { label: "📅 Book consultation",       next: "book" },
      { label: "⬅️ Main menu",             next: "start" },
    ],
  },

  goto_scholarships: {
    message: "Opening our Scholarships page... 🎓",
    action: "navigate:/scholarships",
    options: [{ label: "⬅️ Main menu", next: "start" }],
  },

  goto_eligibility: {
    message: "Opening the Eligibility Checker... ✅",
    action: "navigate:/eligibility-checker",
    options: [{ label: "⬅️ Main menu", next: "start" }],
  },

  ielts: {
    message: "📝 English language requirements by destination:\n\n🇬🇧 UK: IELTS 6.0–6.5 overall (5.5 min per band)\n🇨🇦 Canada: IELTS 6.0–6.5 or Duolingo 105+\n🇦🇺 Australia: IELTS 6.0–7.0 depending on course\n🇮🇪 Ireland: IELTS 6.0–6.5\n\nWe also assist with TOEFL and Duolingo English Test. Some universities accept lower scores — ask us!",
    options: [
      { label: "🎓 Check university requirements", next: "uk_unis" },
      { label: "📅 Book IELTS consultation",       next: "book" },
      { label: "🆓 Check my eligibility",          next: "goto_eligibility" },
      { label: "⬅️ Main menu",                   next: "start" },
    ],
  },

  book: {
    message: "📅 Ready to book your free consultation? You can:\n\n• Call us directly (India or UK)\n• Send us a WhatsApp message\n• Book an appointment online\n\nOur counsellors are available Mon–Sat, 10am–6pm IST.",
    action: "show_contact",
    options: [
      { label: "🆓 Free online assessment",  next: "goto_assessment" },
      { label: "⬅️ Main menu",             next: "start" },
    ],
  },

  goto_assessment: {
    message: "Opening your Free Assessment form... 📋",
    action: "navigate:/free-assessment",
    options: [{ label: "⬅️ Main menu", next: "start" }],
  },

  contact: {
    message: "📞 Get in touch with our counsellors:\n\n🇮🇳 India: +91 99437 38177\n🇬🇧 UK: +44 77780 99414\n📧 info@nawinsedutech.com\n🌐 www.nawinseducation.com\n\nAvailable Mon–Sat, 9am–6pm IST.",
    action: "show_contact",
    options: [
      { label: "🆓 Fill free assessment",   next: "goto_assessment" },
      { label: "⬅️ Main menu",             next: "start" },
    ],
  },
};

type Message = { role: "bot" | "user"; text: string; options?: Option[] };

export default function NawinsAssistant() {
  const [open, setOpen]           = useState(false);
  const [showContact, setShowContact] = useState(false);
  const [messages, setMessages]   = useState<Message[]>([]);
  const [input, setInput]         = useState("");
  const bottomRef                 = useRef<HTMLDivElement>(null);
  const [, setLocation]           = useLocation();

  // Start conversation when opened
  useEffect(() => {
    if (open && messages.length === 0) {
      const flow = FLOWS["start"];
      setMessages([{ role: "bot", text: flow.message, options: flow.options }]);
    }
  }, [open]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, showContact]);

  const handleOption = (option: Option) => {
    const flow = FLOWS[option.next];
    if (!flow) return;

    const newMessages: Message[] = [
      ...messages,
      { role: "user", text: option.label },
    ];

    // Handle special actions
    if (flow.action?.startsWith("navigate:")) {
      const path = flow.action.split(":")[1];
      newMessages.push({ role: "bot", text: flow.message, options: flow.options });
      setMessages(newMessages);
      setTimeout(() => {
        setOpen(false);
        setLocation(path);
      }, 800);
      return;
    }

    if (flow.action === "show_contact") {
      setShowContact(true);
    }

    newMessages.push({ role: "bot", text: flow.message, options: flow.options });
    setMessages(newMessages);
  };

  const handleSend = () => {
    if (!input.trim()) return;
    const text = input.trim().toLowerCase();
    setInput("");

    const userMsg: Message = { role: "user", text: input.trim() };
    let botFlow: Flow = FLOWS["start"];

    // Smart keyword matching
    if (text.includes("uk") || text.includes("england") || text.includes("london") || text.includes("britain"))
      botFlow = FLOWS["study_uk"];
    else if (text.includes("canada")) botFlow = FLOWS["dest_canada"];
    else if (text.includes("australia")) botFlow = FLOWS["dest_australia"];
    else if (text.includes("georgia") || text.includes("mbbs")) botFlow = FLOWS["dest_georgia"];
    else if (text.includes("europe") || text.includes("ireland") || text.includes("germany")) botFlow = FLOWS["dest_europe"];
    else if (text.includes("visa")) botFlow = FLOWS["visa"];
    else if (text.includes("fee") || text.includes("cost") || text.includes("money") || text.includes("price")) botFlow = FLOWS["fees"];
    else if (text.includes("scholar")) botFlow = FLOWS["scholarships"];
    else if (text.includes("ielts") || text.includes("toefl") || text.includes("english")) botFlow = FLOWS["ielts"];
    else if (text.includes("book") || text.includes("consult") || text.includes("appoint")) botFlow = FLOWS["book"];
    else if (text.includes("contact") || text.includes("phone") || text.includes("call") || text.includes("whatsapp")) botFlow = FLOWS["contact"];
    else if (text.includes("university") || text.includes("course")) botFlow = FLOWS["uk_unis"];
    else if (text.includes("hi") || text.includes("hello") || text.includes("hey")) botFlow = FLOWS["start"];

    setMessages(prev => [
      ...prev,
      userMsg,
      { role: "bot", text: botFlow.message, options: botFlow.options }
    ]);

    if (botFlow.action === "show_contact") setShowContact(true);
  };

  const formatText = (text: string) =>
    text.replace(/\\n/g, "\n").split("\n").map((line, i) => (
      <span key={i}>{line}{i < text.split("\n").length - 1 && <br />}</span>
    ));

  return (
    <>
      {/* Floating buttons (desktop only — mobile uses MobileStickyBar to avoid overlap) */}
      <div className="hidden md:flex fixed bottom-6 right-6 z-50 flex-col items-end gap-3">
        {/* WhatsApp button */}
        <a
          href={WA_INDIA}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent("whatsapp_click", { cta_location: "floating_whatsapp", office: "india" })}
          className="w-12 h-12 rounded-full bg-[#25D366] text-white shadow-lg flex items-center justify-center hover:bg-[#1fb857] hover:shadow-xl transition-all"
          title="Chat on WhatsApp"
          aria-label="Chat on WhatsApp with Nawins Education"
        >
          <MessageSquare className="w-5 h-5" />
        </a>

        {/* Phone button */}
        <a
          href={`tel:${CONTACT_CONFIG.phones.india.e164}`}
          onClick={() => trackEvent("phone_click", { cta_location: "floating_phone", office: "india" })}
          className="w-12 h-12 rounded-full bg-white border border-brand-hairline shadow-lg flex items-center justify-center hover:shadow-xl hover:border-accent transition-all"
          title={`Call ${INDIA_PHONE}`}
          aria-label={`Call ${INDIA_PHONE}`}
        >
          <Phone className="w-5 h-5 text-primary" />
        </a>

        {/* Chat button */}
        <button
          onClick={() => setOpen(o => !o)}
          className="w-14 h-14 rounded-full shadow-xl flex items-center justify-center transition-all hover:scale-105 cursor-pointer"
          style={{ background: "linear-gradient(135deg, #108184 0%, #0C3752 100%)" }}
          aria-label="Open chat assistant"
        >
          {open
            ? <X className="w-6 h-6 text-white" />
            : <MessageCircle className="w-6 h-6 text-white" />}
        </button>
      </div>

      {/* Chat panel */}
      {open && (
        <div className="fixed bottom-28 right-6 z-50 w-[340px] max-h-[80vh] flex flex-col rounded-2xl shadow-2xl overflow-hidden border border-brand-hairline bg-white">

          {/* Header */}
          <div className="flex items-center gap-3 px-4 py-3" style={{ background: "linear-gradient(135deg, #0C3752 0%, #108184 100%)" }}>
            <div className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center">
              <MessageCircle className="w-5 h-5 text-[#FAF8F5]" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-white">Nawins Assistant</p>
              <p className="text-[10px] text-[#FAF8F5]/85">Study abroad guidance · Online now</p>
            </div>
            <button onClick={() => setOpen(false)} className="text-white/70 hover:text-white transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-3 space-y-3 bg-brand-subtle" style={{ maxHeight: "340px" }}>
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm leading-relaxed ${
                  msg.role === "user"
                    ? "bg-primary text-white rounded-tr-sm"
                    : "bg-white text-brand-ink shadow-sm border border-brand-hairline rounded-tl-sm"
                }`}>
                  {formatText(msg.text)}

                  {/* Options */}
                  {msg.role === "bot" && msg.options && i === messages.length - 1 && (
                    <div className="mt-2 space-y-1.5">
                      {msg.options.map((opt, oi) => (
                        <button
                          key={oi}
                          onClick={() => handleOption(opt)}
                          className="w-full text-left text-xs px-3 py-1.5 rounded-xl border border-accent/30 bg-brand-subtle hover:bg-accent hover:text-white text-brand-ink transition-colors font-medium"
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {/* Contact panel */}
            {showContact && (
              <div className="bg-white border border-brand-hairline rounded-2xl p-3 space-y-2 shadow-sm">
                <p className="text-xs font-semibold text-brand-ink mb-2">📞 Contact our counsellors</p>
                <a href={WA_INDIA} target="_blank" rel="noopener noreferrer"
                   className="flex items-center gap-2 text-xs px-3 py-2 rounded-xl bg-green-50 border border-green-200 text-green-800 hover:bg-green-100 transition-colors font-medium">
                  <MessageSquare className="w-4 h-4" />WhatsApp India · {INDIA_PHONE}
                </a>
                <a href={WA_UK} target="_blank" rel="noopener noreferrer"
                   className="flex items-center gap-2 text-xs px-3 py-2 rounded-xl bg-green-50 border border-green-200 text-green-800 hover:bg-green-100 transition-colors font-medium">
                  <MessageSquare className="w-4 h-4" />WhatsApp UK · {UK_PHONE}
                </a>
                <a href={`tel:${INDIA_PHONE}`}
                   className="flex items-center gap-2 text-xs px-3 py-2 rounded-xl bg-brand-subtle border border-brand-hairline text-primary hover:bg-[#d8efed] transition-colors font-medium">
                  <Phone className="w-4 h-4 text-accent" />Call India · {INDIA_PHONE}
                </a>
                <a href={`tel:${UK_PHONE}`}
                   className="flex items-center gap-2 text-xs px-3 py-2 rounded-xl bg-brand-subtle border border-brand-hairline text-primary hover:bg-[#d8efed] transition-colors font-medium">
                  <Phone className="w-4 h-4 text-accent" />Call UK · {UK_PHONE}
                </a>
                <a href={CALENDAR_LINK} target="_blank" rel="noopener noreferrer"
                   className="flex items-center gap-2 text-xs px-3 py-2 rounded-xl bg-accent text-white hover:bg-[#0C6B6E] transition-colors font-medium">
                  📅 Book a free consultation
                </a>
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div className="flex items-center gap-2 px-3 py-2.5 border-t border-brand-hairline bg-white">
            <input
              className="flex-1 text-sm outline-none text-brand-ink placeholder:text-muted-foreground"
              placeholder="Type your question..."
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && handleSend()}
            />
            <button
              onClick={handleSend}
              className="w-8 h-8 rounded-full bg-accent flex items-center justify-center hover:bg-[#0C6B6E] transition-colors flex-shrink-0"
            >
              <Send className="w-4 h-4 text-white" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
