import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ArrowRight, CheckCircle2, Clock, Phone, MessageCircle } from 'lucide-react';
import { toast } from 'sonner';
import { trpc } from '@/lib/trpc';

const QUICK_DESTINATIONS = ['United Kingdom', 'Canada', 'Germany', 'Australia', 'Ireland'];

export default function ContactFormPremium(){
  const createInquiry = trpc.inquiries.create.useMutation();
  const [data,setData] = useState({name:'',email:'',phone:'',destination:'United Kingdom',course:'',message:''});
  const handleChange = (e:any)=> setData(prev=>({...prev,[e.target.name]:e.target.value}));

  const handleSubmit = async (e:any)=>{
    e.preventDefault();
    try {
      const params = new URLSearchParams(window.location.search);
      await createInquiry.mutateAsync({
        name: data.name,
        email: data.email,
        phone: data.phone || undefined,
        subject: data.course || 'Premium Home Form',
        lead_source: 'premium-home-form',
        landing_page: window.location.pathname,
        utm_source: params.get('utm_source') ?? undefined,
        utm_medium: params.get('utm_medium') ?? undefined,
        utm_campaign: params.get('utm_campaign') ?? undefined,
        message: `[premium-home-form]\nDestination: ${data.destination}\n${data.message || ''}`.trim(),
      });
      toast.success('Inquiry sent.');
      setData({name:'',email:'',phone:'',destination:'United Kingdom',course:'',message:''});
    } catch {
      toast.error('Failed to send inquiry', { description: 'Please try again or contact us directly.' });
    }
  };

  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="container">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 pb-6 border-b border-brand-hairline">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-accent mb-2">
                Counseling Desk
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-primary">
                Speak with a Senior Counselor
              </h2>
            </div>
            <p className="text-sm text-muted-foreground max-w-sm">
              Dedicated UK &amp; international admissions guidance — zero counseling fee.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] rounded-2xl overflow-hidden shadow-[0_24px_56px_-20px_rgba(4,15,35,0.16)] border border-brand-hairline">
            {/* Advisor Promise Panel */}
            <div className="brand-hero p-8 md:p-10 text-white flex flex-col justify-between gap-8">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-[#7EDAD6] mb-5">
                  <Clock className="w-3.5 h-3.5 text-[#7EDAD6]" /> Response within 24 hours
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 leading-snug">
                  Tailored admissions strategy for 2027 intakes.
                </h3>
                <p className="text-sm text-white/80 leading-relaxed mb-7">
                  Share your academic background and preferred destination. Our consultants will prepare a focused shortlist and funding roadmap.
                </p>

                <ul className="space-y-3 text-sm text-white/90">
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#7EDAD6] shrink-0" /> Curated university shortlist &amp; SOP review
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#7EDAD6] shrink-0" /> Scholarship &amp; CAS Shield compliance
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#7EDAD6] shrink-0" /> 98% UK &amp; global visa approval record
                  </li>
                </ul>
              </div>

              <div className="pt-6 border-t border-white/15 flex flex-wrap gap-3">
                <a
                  href="tel:+919943738177"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs font-medium text-white hover:bg-white/10 transition"
                >
                  <Phone className="w-3.5 h-3.5 text-[#7EDAD6]" /> +91 99437 38177
                </a>
                <a
                  href="https://wa.me/447741020324"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs font-medium text-white hover:bg-white/10 transition"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#7EDAD6]" /> WhatsApp Counselor
                </a>
              </div>
            </div>

            {/* Interactive Form Panel */}
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-white p-8 md:p-10">
              <div className="md:col-span-2 mb-1">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground mb-2">Quick Destination</p>
                <div className="flex flex-wrap gap-2">
                  {QUICK_DESTINATIONS.map(dest => (
                    <button
                      key={dest}
                      type="button"
                      onClick={() => setData(prev => ({ ...prev, destination: dest }))}
                      className={`rounded-full px-3 py-1 text-xs font-semibold transition cursor-pointer ${
                        data.destination === dest
                          ? 'bg-primary text-white'
                          : 'bg-white text-primary border border-brand-hairline hover:border-accent'
                      }`}
                    >
                      {dest}
                    </button>
                  ))}
                </div>
              </div>

              <Input name="name" value={data.name} onChange={handleChange} placeholder="Full Name" className="bg-white border-brand-hairline" required />
              <Input name="email" type="email" value={data.email} onChange={handleChange} placeholder="Email" className="bg-white border-brand-hairline" required />
              <Input name="phone" value={data.phone} onChange={handleChange} placeholder="Phone" className="bg-white border-brand-hairline" />
              <Input name="destination" value={data.destination} onChange={handleChange} placeholder="Destination (UK, Canada...)" className="bg-white border-brand-hairline" />
              <Input name="course" value={data.course} onChange={handleChange} placeholder="Preferred Course" className="md:col-span-2 bg-white border-brand-hairline" />
              <textarea name="message" rows={3} value={data.message} onChange={handleChange} placeholder="Tell us about your academic background or target intake..." className="col-span-1 md:col-span-2 rounded-xl p-3 bg-white border border-brand-hairline text-primary text-sm focus:outline-none focus:ring-2 focus:ring-accent/40" />
              <div className="col-span-1 md:col-span-2 flex justify-end pt-1">
                <Button type="submit" disabled={createInquiry.isPending} className="brand-cta rounded-full text-white font-semibold px-7 py-5 cursor-pointer">
                  {createInquiry.isPending ? 'Sending...' : 'Book a free consultation'} <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

