import Navigation from "@/components/navigation/Navigation";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail, Phone, MapPin, MessageCircle, CheckCircle, ArrowRight, Clock, Users } from "lucide-react";
import { useState, useEffect } from "react";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { trackLeadCapture, trackUtmParams } from "@/lib/crm";
import { trackEvent } from "@/lib/analytics";

export default function Contact() {
  const createInquiry = trpc.inquiries.create.useMutation();
  const settingsQuery = trpc.siteSettings.list.useQuery();
  const setting = (key: string, fallback: string) =>
    settingsQuery.data?.find(s => s.settingKey === key)?.settingValue || fallback;
  const contactEmail = setting("contact_email", "info@nawinsedutech.com");
  const headOfficeAddress = setting("contact_address", "Marappa Gounder Plaza, West Car Street, Tiruchengode, Tamil Nadu – 637211");
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [indiaTime, setIndiaTime] = useState("");
  const [ukTime, setUkTime] = useState("");
  const [uaeTime, setUaeTime] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    trackUtmParams();
    trackEvent("contact_page_view", {
      lead_source: params.get("lead_source") ?? undefined,
      job_role: params.get("job_role") ?? undefined,
      subject: params.get("subject") ?? undefined,
    });
    if (params.get("subject")) setFormData(p => ({ ...p, subject: params.get("subject")! }));
  }, []);

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setIndiaTime(now.toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hour12: true }));
      setUkTime(now.toLocaleTimeString("en-GB", { timeZone: "Europe/London", hour: "2-digit", minute: "2-digit", hour12: true }));
      setUaeTime(now.toLocaleTimeString("en-AE", { timeZone: "Asia/Dubai", hour: "2-digit", minute: "2-digit", hour12: true }));
    };
    tick();
    const id = setInterval(tick, 60000);
    return () => clearInterval(id);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(p => ({ ...p, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const params = new URLSearchParams(window.location.search);
      await createInquiry.mutateAsync({
        name: formData.name, email: formData.email,
        phone: formData.phone || undefined,
        subject: formData.subject || "Contact Inquiry",
        message: formData.message,
        lead_source: params.get("lead_source") ?? undefined,
        job_role: params.get("job_role") ?? undefined,
        utm_source: params.get("utm_source") ?? undefined,
        utm_medium: params.get("utm_medium") ?? undefined,
        utm_campaign: params.get("utm_campaign") ?? undefined,
      });
      trackLeadCapture({ name: formData.name, email: formData.email, phone: formData.phone, preferredCourse: formData.subject });
      toast.success("Message sent!", { description: "Our team will contact you within 24 hours." });
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
    } catch (err) {
      toast.error("Failed to send.", { description: "Please try WhatsApp or email us directly." });
    }
  };

  return (
    <div className="min-h-screen bg-brand-subtle">
      <Navigation />

      {/* Hero */}
      <section className="relative overflow-hidden py-24 brand-hero">
        <div className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#108184]/15 blur-3xl" />
        <div className="container relative z-10 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7EDAD6] mb-4 text-center">
            Private Client Desk
          </p>
          <h1 className="text-4xl sm:text-5xl font-normal tracking-[-0.025em] text-white mb-4">Contact Nawins Education</h1>
          <p className="text-[#FAF8F5]/80 text-base sm:text-lg max-w-xl mx-auto mb-8 text-center">
            Connect directly with our Chennai, Tiruchengode, or London consultants by phone, WhatsApp, or private inquiry.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a href="https://wa.me/919943738177?text=Hi%20Nawins%20Education%2C%20I%20would%20like%20to%20know%20more%20about%20studying%20abroad."
               target="_blank" rel="noopener noreferrer"
               className="inline-flex items-center gap-3 rounded-full bg-[#25D366] px-8 py-3.5 text-sm font-bold text-white shadow-lg hover:bg-[#20c25c] transition hover:scale-105">
              <MessageCircle className="w-5 h-5" /> WhatsApp Us Now
            </a>
            <a href="https://chat.whatsapp.com/Bqy00y2F3qX1jNQLMJmi0P"
               target="_blank" rel="noopener noreferrer"
               className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/10 backdrop-blur-sm px-7 py-3.5 text-sm font-semibold text-white hover:bg-white/20 transition hover:scale-105">
              <Users className="w-5 h-5 text-[#7EDAD6]" /> Join WhatsApp Community
            </a>
          </div>
        </div>
      </section>

      {/* Contact info cards */}
      <section className="py-14 bg-white">
        <div className="container">
          <div className="text-center mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent mb-2 text-center">
              Global Footprint
            </p>
            <h2 className="text-3xl sm:text-4xl font-normal tracking-[-0.02em] text-brand-ink">Three Offices, One Consultancy Team</h2>
            <p className="text-muted-foreground text-sm mt-2 max-w-lg mx-auto text-center">
              Email us anytime, or reach the office closest to you directly by phone or WhatsApp.
            </p>
          </div>

          {/* Email — full-width banner */}
          <a
            href={`mailto:${contactEmail}`}
            className="group mb-6 flex flex-col sm:flex-row items-center justify-center gap-3 rounded-2xl border border-brand-hairline bg-brand-subtle px-8 py-5 text-center hover:border-accent hover:shadow-md transition-all duration-300"
          >
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white border border-brand-hairline text-accent group-hover:bg-accent group-hover:text-white transition-colors flex-shrink-0">
              <Mail className="w-5 h-5" />
            </span>
            <span className="flex flex-col sm:flex-row sm:items-center sm:gap-3">
              <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Email Us</span>
              <span className="text-base font-semibold text-accent group-hover:underline">{contactEmail}</span>
            </span>
          </a>

          {/* Office cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {/* India */}
            <div className="group rounded-2xl border border-brand-hairline bg-white p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-accent transition-all duration-300 flex flex-col">
              <div className="flex items-center gap-3 mb-4">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-subtle text-xl flex-shrink-0">🇮🇳</span>
                <div>
                  <p className="text-sm font-bold text-brand-ink">India Office</p>
                  <p className="text-xs text-muted-foreground flex items-center gap-1"><Clock className="w-3 h-3" /> {indiaTime} local time</p>
                </div>
              </div>
              <a href="tel:+919943738177" className="text-base font-semibold text-accent hover:underline block mb-3">
                +91 99437 38177
              </a>
              <a href="https://wa.me/919943738177" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366]/10 px-3 py-1.5 text-xs text-[#1ea952] font-semibold hover:bg-[#25D366]/20 transition-colors w-fit mb-4">
                <MessageCircle className="w-3 h-3" /> Chat on WhatsApp
              </a>
              <div className="mt-auto pt-4 border-t border-brand-hairline flex items-start gap-2">
                <MapPin className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-brand-ink">Head Office</p>
                  <p className="text-xs text-muted-foreground leading-snug">{headOfficeAddress}</p>
                </div>
              </div>
            </div>

            {/* UK */}
            <div className="group rounded-2xl border border-brand-hairline bg-white p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-accent transition-all duration-300 flex flex-col">
              <div className="flex items-center gap-3 mb-4">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-subtle text-xl flex-shrink-0">🇬🇧</span>
                <div>
                  <p className="text-sm font-bold text-brand-ink">UK Office</p>
                  <p className="text-xs text-muted-foreground flex items-center gap-1"><Clock className="w-3 h-3" /> {ukTime} local time</p>
                </div>
              </div>
              <a href="tel:+447778099414" className="text-base font-semibold text-accent hover:underline block mb-3">
                +44 77780 99414
              </a>
              <a href="https://wa.me/447778099414" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366]/10 px-3 py-1.5 text-xs text-[#1ea952] font-semibold hover:bg-[#25D366]/20 transition-colors w-fit mb-4">
                <MessageCircle className="w-3 h-3" /> Chat on WhatsApp
              </a>
              <div className="mt-auto pt-4 border-t border-brand-hairline flex items-start gap-2">
                <MapPin className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-brand-ink">UK Office</p>
                  <p className="text-xs text-muted-foreground leading-snug">London, United Kingdom</p>
                </div>
              </div>
            </div>

            {/* UAE */}
            <div className="group rounded-2xl border border-brand-hairline bg-white p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-accent transition-all duration-300 flex flex-col">
              <div className="flex items-center gap-3 mb-4">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-subtle text-xl flex-shrink-0">🇦🇪</span>
                <div>
                  <p className="text-sm font-bold text-brand-ink">UAE Office</p>
                  <p className="text-xs text-muted-foreground flex items-center gap-1"><Clock className="w-3 h-3" /> {uaeTime} local time</p>
                </div>
              </div>
              <a href="tel:+971589922059" className="text-base font-semibold text-accent hover:underline block mb-3">
                +971 58 992 2059
              </a>
              <a href="https://wa.me/971589922059" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366]/10 px-3 py-1.5 text-xs text-[#1ea952] font-semibold hover:bg-[#25D366]/20 transition-colors w-fit mb-4">
                <MessageCircle className="w-3 h-3" /> Chat on WhatsApp
              </a>
              <div className="mt-auto pt-4 border-t border-brand-hairline flex items-start gap-2">
                <MapPin className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-brand-ink">UAE Office</p>
                  <p className="text-xs text-muted-foreground leading-snug">Dubai, United Arab Emirates</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Form + Map */}
      <section className="py-14 bg-brand-subtle">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-5xl mx-auto">

            {/* Form */}
            <div className="rounded-2xl bg-white border border-brand-hairline p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-brand-ink mb-2">Send Us a Message</h2>
              <p className="text-sm text-muted-foreground mb-6">We respond within 24 business hours.</p>

              <ul className="space-y-2 mb-7">
                {["Free initial consultation","University shortlisting","Visa & documentation guidance","Scholarship identification"].map(i => (
                  <li key={i} className="flex items-center gap-2 text-sm text-brand-ink/85">
                    <CheckCircle className="w-4 h-4 text-accent flex-shrink-0" />{i}
                  </li>
                ))}
              </ul>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-brand-ink mb-1 block">Full Name *</label>
                    <Input name="name" value={formData.name} onChange={handleChange} placeholder="Your name" required className="rounded-xl bg-brand-subtle" />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-brand-ink mb-1 block">Email *</label>
                    <Input name="email" type="email" value={formData.email} onChange={handleChange} placeholder="you@email.com" required className="rounded-xl bg-brand-subtle" />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-brand-ink mb-1 block">Phone</label>
                    <Input name="phone" type="tel" value={formData.phone} onChange={handleChange} placeholder="+91 or +44" className="rounded-xl bg-brand-subtle" />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-brand-ink mb-1 block">Subject *</label>
                    <Input name="subject" value={formData.subject} onChange={handleChange} placeholder="e.g. UK Masters Enquiry" required className="rounded-xl bg-brand-subtle" />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-semibold text-brand-ink mb-1 block">Message *</label>
                  <textarea
                    name="message" value={formData.message} onChange={handleChange} required rows={4}
                    placeholder="Tell us about your academic background and study goals..."
                    className="w-full rounded-xl border border-brand-hairline bg-brand-subtle px-4 py-3 text-sm text-brand-ink placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition"
                  />
                </div>
                <Button
                  type="submit" disabled={createInquiry.isPending}
                  className="w-full h-12 rounded-xl bg-accent hover:bg-[#0C6B6E] text-white font-semibold transition shadow-md"
                >
                  {createInquiry.isPending
                    ? <span className="flex items-center gap-2"><span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />Sending...</span>
                    : <span className="flex items-center gap-2">Send Message <ArrowRight className="w-4 h-4" /></span>
                  }
                </Button>
                <p className="text-xs text-center text-muted-foreground">
                  By submitting you agree to our <a href="/privacy" className="underline hover:text-accent">Privacy Policy</a>.
                </p>
              </form>
            </div>

            {/* Map + hours */}
            <div className="flex flex-col gap-6">
              <div className="rounded-2xl overflow-hidden border border-brand-hairline bg-white shadow-sm">
                <iframe
                  title="Nawins Education Office"
                  loading="lazy"
                  className="w-full h-64"
                  src="https://www.google.com/maps?q=No%2059%2F3%20-%2013%2F4%2C%20HDFC%20Bank%20Upstairs%2C%20Marappa%20Gounder%20Plaza%2C%20West%20Car%20Street%2C%20Tiruchengode%20Namakkal%20637211&output=embed"
                />
                <div className="p-4">
                  <p className="text-sm font-semibold text-brand-ink">Head Office — Tiruchengode</p>
                  <p className="text-xs text-muted-foreground">No 59/3 - 13/4, 3rd Floor, Marappa Gounder Plaza, West Car Street, Tiruchengode, Namakkal – 637211</p>
                </div>
              </div>

              <div className="rounded-2xl bg-primary p-6 text-white">
                <div className="flex items-center gap-2 mb-4">
                  <Clock className="w-4 h-4 text-[#FAF8F5]" />
                  <p className="text-sm font-semibold">Office Hours</p>
                </div>
                <div className="space-y-2 text-sm text-[#FAF8F5]/85">
                  <div className="flex justify-between"><span>Monday – Friday</span><span className="text-white font-medium">9:00 AM – 6:00 PM IST</span></div>
                  <div className="flex justify-between"><span>Saturday</span><span className="text-white font-medium">10:00 AM – 4:00 PM IST</span></div>
                  <div className="flex justify-between"><span>Sunday</span><span className="text-red-300 font-medium">Closed</span></div>
                </div>
                <div className="mt-5 space-y-3">
                  <a href="https://wa.me/919943738177" target="_blank" rel="noopener noreferrer"
                     className="flex items-center gap-3 rounded-xl bg-white/10 px-4 py-3 text-sm font-semibold hover:bg-white/20 transition">
                    <MessageCircle className="w-4 h-4 text-[#25D366]" />WhatsApp India · +91 99437 38177
                  </a>
                  <a href="https://wa.me/447778099414" target="_blank" rel="noopener noreferrer"
                     className="flex items-center gap-3 rounded-xl bg-white/10 px-4 py-3 text-sm font-semibold hover:bg-white/20 transition">
                    <MessageCircle className="w-4 h-4 text-[#25D366]" />WhatsApp UK · +44 77780 99414
                  </a>
                  <a href="mailto:info@nawinsedutech.com"
                     className="flex items-center gap-3 rounded-xl bg-white/10 px-4 py-3 text-sm font-semibold hover:bg-white/20 transition">
                    <Mail className="w-4 h-4 text-[#FAF8F5]" />info@nawinsedutech.com
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
