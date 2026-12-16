import { getPersistedAttribution } from "@/lib/crm";
import Navigation from "@/components/navigation/Navigation";
import Footer from "@/components/layout/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useLocation } from "wouter";
import { useState } from "react";
import { useInquirySubmission } from "@/lib/trpc";
import { toast } from "sonner";
import { Calendar, Clock, User, Mail, Phone, BookOpen, GraduationCap, MapPin } from "lucide-react";

export default function BookConsultation() {
  const [, setLocation] = useLocation();
  const createInquiry = useInquirySubmission();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    countryInterest: "",
    courseInterest: "",
    preferredDate: "",
    preferredTime: "",
    preferredContactChannel: "",
    notes: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createInquiry.mutateAsync({
        name: formData.name,
        email: formData.email,
        phone: formData.phone || undefined,
        // Primary inquiry subject for CRM/reporting
        subject: formData.courseInterest || "Consultation Booking",
        destination: formData.countryInterest,
        program: formData.courseInterest,
        preferredContactChannel: formData.preferredContactChannel,
        preferredContactTime: `${formData.preferredDate} ${formData.preferredTime}`,
        lead_source: "book-consultation",
        ...getPersistedAttribution(),
        message: `Country: ${formData.countryInterest}\nPreferred: ${formData.preferredDate} ${formData.preferredTime}\nNotes: ${formData.notes}`
      });

      toast.success("Consultation booked successfully!", {
        description: "Our team will contact you within 24 hours to confirm your appointment.",
      });
      setFormData({ name: "", email: "", phone: "", countryInterest: "", courseInterest: "", preferredDate: "", preferredTime: "", preferredContactChannel: "", notes: "" });
    } catch (error) {
      toast.error("Failed to book consultation", {
        description: "Please try again or contact us directly.",
      });
    }
  };

  const timeSlots = ["9:00 AM", "10:00 AM", "11:00 AM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"];
  const countries = ["United Kingdom", "Canada", "Australia", "Ireland", "Germany", "France", "Netherlands", "New Zealand"];

  return (
    <div className="min-h-screen bg-brand-subtle">
      <Navigation />

      {/* Google Calendar Booking — Primary CTA */}
      <section className="relative overflow-hidden py-16 brand-hero">
        <div className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#108184]/20 blur-3xl" />
        <div className="container relative z-10 text-center">
          <span className="inline-block rounded-full brand-glass-dark px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#7EDAD6] mb-5">
            Book a Session
          </span>
          <h1 className="text-4xl sm:text-5xl font-normal tracking-[-0.025em] text-white mb-4">Book a free consultation</h1>
          <p className="text-[#FAF8F5]/85 max-w-xl mx-auto mb-8 text-lg text-center">
            Schedule a free one-on-one counseling session with our senior counselor. Pick a time that works for you.
          </p>
          <a
            href="https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ25CqKjdcao9zckdQXO71Cbvd4PY8330aKP3Bi2mUHeeuPdrR35_CIXi2gEOH5t8nSdQm54IAEN"
            target="_blank"
            rel="noopener noreferrer"
            className="brand-cta inline-flex items-center gap-3 rounded-full px-10 py-4 text-base font-bold text-white"
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
              <path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V9h14v11zM5 7V6h14v1H5z"/>
            </svg>
            Choose Your Appointment Slot
          </a>
          <p className="text-[#FAF8F5]/65 text-xs mt-4 text-center">Opens Google Calendar · Free · No commitment</p>
        </div>
      </section>

      {/* Hero Section */}
      <section className="py-12 bg-white border-b border-brand-hairline">
        <div className="container">
          <div className="flex items-center gap-4 mb-3">
            <BookOpen className="w-8 h-8 text-accent" />
            <h2 className="text-3xl font-bold text-primary">Schedule via Request Form</h2>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Get personalized guidance from our expert counselors for your study abroad journey
          </p>
        </div>
      </section>

      {/* Booking Form */}
      <section className="py-20 bg-white">
        <div className="container max-w-4xl">
          <Card className="p-8 md:p-12 border border-brand-hairline bg-white shadow-xl">
            <div className="text-center mb-8">
              <h2 className="text-2xl sm:text-3xl font-normal tracking-[-0.02em] text-brand-ink mb-4">Schedule Your Session</h2>
              <p className="text-muted-foreground">Choose your preferred date and time - all sessions are free</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Personal Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-brand-ink mb-2">Full Name *</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      className="pl-10 border-brand-hairline"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-brand-ink mb-2">Email (required if no phone)</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      className="pl-10 border-brand-hairline"
                      required={!formData.phone.trim()}
                    />
                  </div>
                </div>
              </div>

              {/* Phone and Country */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-brand-ink mb-2">Phone Number</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Enter your phone"
                      className="pl-10 border-brand-hairline"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="countryInterest" className="block text-sm font-semibold text-brand-ink mb-2">Country of Interest *</label>
                  <select
                    id="countryInterest"
                    name="countryInterest"
                    value={formData.countryInterest}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-brand-hairline rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                    required
                  >
                    <option value="">Select country</option>
                    {countries.map(country => (
                      <option key={country} value={country}>{country}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Course Interest */}
              <div>
                <label htmlFor="courseInterest" className="block text-sm font-semibold text-brand-ink mb-2">Course of Interest</label>
                <div className="relative">
                  <GraduationCap className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    id="courseInterest"
                    name="courseInterest"
                    value={formData.courseInterest}
                    onChange={handleChange}
                    placeholder="e.g., Computer Science, MBA, Engineering"
                    className="pl-10 border-brand-hairline"
                  />
                </div>
              </div>

              {/* Date and Time */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="preferredDate" className="block text-sm font-semibold text-brand-ink mb-2">Preferred Date *</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      id="preferredDate"
                      name="preferredDate"
                      type="date"
                      value={formData.preferredDate}
                      onChange={handleChange}
                      className="pl-10 border-brand-hairline"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="preferredTime" className="block text-sm font-semibold text-brand-ink mb-2">Preferred Time *</label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <select
                      id="preferredTime"
                      name="preferredTime"
                      value={formData.preferredTime}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-brand-hairline rounded-lg focus:outline-none focus:ring-2 focus:ring-accent pl-10"
                      required
                    >
                      <option value="">Select time slot</option>
                      {timeSlots.map(time => (
                        <option key={time} value={time}>{time}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="preferredContactChannel" className="block text-sm font-semibold text-brand-ink mb-2">Preferred contact channel (optional)</label>
                <select
                  id="preferredContactChannel"
                  name="preferredContactChannel"
                  value={formData.preferredContactChannel}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-brand-hairline rounded-lg"
                >
                  <option value="">No preference</option>
                  <option value="phone">Phone call</option>
                  <option value="whatsapp">WhatsApp</option>
                  <option value="email">Email</option>
                </select>
              </div>

              {/* Notes */}
              <div>
                <label htmlFor="notes" className="block text-sm font-semibold text-brand-ink mb-2">Additional Notes</label>
                <textarea
                  id="notes"
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder="Any specific questions or requirements..."
                  rows={4}
                  className="w-full px-4 py-2 border border-brand-hairline rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>

              {/* Submit */}
              <div className="pt-4">
                <Button
                  type="submit"
                  disabled={createInquiry.isPending}
                  className="w-full md:w-auto px-12 py-6 text-lg font-semibold rounded-full bg-accent hover:bg-[#0C6B6E] text-white"
                >
                  {createInquiry.isPending ? "Booking..." : "Book a free consultation"}
                </Button>
              </div>

              <p className="text-sm text-center text-muted-foreground">
                By booking, you agree to our <button onClick={() => setLocation("/privacy")} className="text-accent hover:underline">Privacy Policy</button>
              </p>
            </form>
          </Card>
        </div>
      </section>

      {/* Office Hours */}
      <section className="py-20 bg-brand-subtle">
        <div className="container">
          <Card className="p-8 border border-brand-hairline bg-white max-w-2xl mx-auto">
            <div className="flex items-start gap-4">
              <Clock className="w-12 h-12 text-accent flex-shrink-0" />
              <div>
                <h3 className="text-xl font-bold text-brand-ink mb-4">Office Hours</h3>
                <div className="space-y-2 text-muted-foreground">
                  <p><strong>Monday - Friday:</strong> 9:00 AM - 6:00 PM (IST)</p>
                  <p><strong>Saturday:</strong> 10:00 AM - 4:00 PM (IST)</p>
                  <p><strong>Sunday:</strong> Closed</p>
                </div>
                <p className="mt-4 text-sm text-muted-foreground">
                  All consultations are conducted in English. We offer both in-person and virtual sessions.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
}