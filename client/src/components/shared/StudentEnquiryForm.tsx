import { useRef, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { trpc } from "@/lib/trpc";
import { getPersistedAttribution } from "@/lib/crm";
import { trackEvent } from "@/lib/analytics";
import {
  buildWhatsAppUrl,
  normalizeInternationalPhone,
  type WhatsAppContext,
} from "@shared/nawinsConfig";
import { ArrowRight, CheckCircle2, MessageCircle, ShieldCheck } from "lucide-react";

const QUALIFICATIONS = [
  "12th Standard / HSC",
  "Diploma",
  "Bachelor's Degree (Pursuing / Completed)",
  "Master's Degree",
  "Working Professional",
  "10th Standard",
];

const DESTINATIONS = [
  "Not decided yet",
  "United Kingdom",
  "Germany",
  "Ireland",
  "Australia",
  "France",
  "Canada",
  "United States",
  "New Zealand",
  "UAE",
];

const COUNTRY_CODES = [
  { code: "+91", label: "IN +91" },
  { code: "+44", label: "UK +44" },
  { code: "+971", label: "UAE +971" },
  { code: "+1", label: "US/CA +1" },
  { code: "+61", label: "AU +61" },
  { code: "+49", label: "DE +49" },
  { code: "+353", label: "IE +353" },
];

export interface StudentEnquiryFormProps {
  leadSource?: string;
  defaultDestination?: string;
  whatsappContext?: WhatsAppContext;
  title?: string;
  subtitle?: string;
  compact?: boolean;
  onSuccess?: (referenceNumber: string) => void;
}

export default function StudentEnquiryForm({
  leadSource = "Homepage Quick Assessment",
  defaultDestination = "Not decided yet",
  whatsappContext = "homepage",
  title,
  subtitle,
  compact = false,
  onSuccess,
}: StudentEnquiryFormProps) {
  const createInquiry = trpc.inquiries.create.useMutation();
  const startedTrackedRef = useRef(false);

  const [fullName, setFullName] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const [phoneInput, setPhoneInput] = useState("");
  const [qualification, setQualification] = useState("");
  const [destination, setDestination] = useState(defaultDestination);
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(true);
  const [honeypot, setHoneypot] = useState("");

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [savedRef, setSavedRef] = useState<string | null>(null);

  const markStarted = () => {
    if (!startedTrackedRef.current) {
      startedTrackedRef.current = true;
      trackEvent("enquiry_form_started", {
        cta_location: leadSource,
        destination_interest: destination,
      });
    }
  };

  const validate = () => {
    const next: Record<string, string> = {};
    if (fullName.trim().length < 2) {
      next.fullName = "Please enter your full name (at least 2 characters).";
    }
    const rawPhone = phoneInput.trim();
    const combinedPhone = rawPhone.startsWith("+") ? rawPhone : `${countryCode}${rawPhone}`;
    const normalized = normalizeInternationalPhone(combinedPhone);
    if (!normalized) {
      next.phone = "Enter a valid 10-digit mobile or international WhatsApp number.";
    }
    if (!qualification) {
      next.qualification = "Please select your current qualification.";
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Please enter a valid email address or leave it blank.";
    }
    if (!consent) {
      next.consent = "Please confirm permission so our counsellor can contact you.";
    }
    setErrors(next);
    return { valid: Object.keys(next).length === 0, normalizedPhone: normalized || "" };
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    if (createInquiry.isPending) return;

    const { valid, normalizedPhone } = validate();
    if (!valid) {
      trackEvent("enquiry_form_error", {
        cta_location: leadSource,
        error_fields: Object.keys(errors).join(","),
      });
      return;
    }

    try {
      const attribution = getPersistedAttribution();
      const res = await createInquiry.mutateAsync({
        name: fullName.trim(),
        phone: normalizedPhone,
        email: email.trim() || undefined,
        qualification,
        preferredDestination: destination,
        subject:
          destination && destination !== "Not decided yet"
            ? `Free Assessment — ${destination}`
            : "Free Study Abroad Assessment",
        lead_source: leadSource,
        landing_page: attribution.landing_page || window.location.pathname,
        utm_source: attribution.utm_source,
        utm_medium: attribution.utm_medium,
        utm_campaign: attribution.utm_campaign,
        utm_term: attribution.utm_term,
        utm_content: attribution.utm_content,
        consentGiven: consent,
        honeypot,
      });

      if (!res.success || !res.referenceNumber) {
        throw new Error("We could not confirm your enquiry was saved. Please try again or WhatsApp us.");
      }

      setSavedRef(res.referenceNumber);
      trackEvent(
        "student_lead_saved",
        {
          cta_location: leadSource,
          destination_interest: destination,
          qualification,
        },
        { dedupeKey: res.referenceNumber }
      );
      onSuccess?.(res.referenceNumber);
    } catch (err: any) {
      const msg =
        err?.message ||
        "We could not save your enquiry right now. Please try again or chat directly on WhatsApp.";
      setSubmitError(msg);
      trackEvent("enquiry_form_error", {
        cta_location: leadSource,
        reason: "server_error",
      });
    }
  };

  if (savedRef) {
    const waUrl = buildWhatsAppUrl({
      office: "india",
      context: whatsappContext,
      destination: destination !== "Not decided yet" ? destination : undefined,
      referenceNumber: savedRef,
    });

    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 sm:p-8 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h3 className="text-xl font-bold text-[#0C3752]">Your Assessment Request Is Saved</h3>
        <p className="mt-2 text-sm text-[#3D5265]">
          Reference Number:{" "}
          <span className="inline-block rounded-lg bg-white px-2.5 py-0.5 font-mono font-bold text-[#0C3752] border border-emerald-200">
            {savedRef}
          </span>
        </p>
        <p className="mt-2 text-sm text-[#3D5265] max-w-md mx-auto">
          An admissions counsellor will review your profile and contact you. For an immediate response, continue on WhatsApp with your reference number.
        </p>
        <div className="mt-5 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent("whatsapp_click", {
                cta_location: `${leadSource}_post_submit`,
                destination_interest: destination,
              })
            }
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white shadow-md hover:bg-[#1fb857] transition-colors w-full sm:w-auto"
          >
            <MessageCircle className="h-4 w-4" /> Continue to WhatsApp
          </a>
          <button
            type="button"
            onClick={() => {
              setSavedRef(null);
              setFullName("");
              setPhoneInput("");
              setQualification("");
              setEmail("");
              startedTrackedRef.current = false;
            }}
            className="text-xs font-semibold text-[#0C3752] underline underline-offset-2 hover:text-[#108184] cursor-pointer"
          >
            Submit another enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {(title || subtitle) && (
        <div className="mb-2">
          {title && <h3 className="text-xl font-bold text-[#0C3752]">{title}</h3>}
          {subtitle && <p className="text-sm text-[#3D5265] mt-1">{subtitle}</p>}
        </div>
      )}

      {/* Honeypot anti-spam field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="nawins-website-field">Website</label>
        <input
          id="nawins-website-field"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      {submitError && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          <p className="font-semibold">Unable to submit right now</p>
          <p className="mt-0.5 text-xs">{submitError}</p>
          <a
            href={buildWhatsAppUrl({ office: "india", context: whatsappContext })}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-[#0C3752] underline"
          >
            <MessageCircle className="h-3.5 w-3.5 text-[#25D366]" /> Chat on WhatsApp instead
          </a>
        </div>
      )}

      <div className={compact ? "grid grid-cols-1 sm:grid-cols-2 gap-3.5" : "space-y-4"}>
        {/* Full Name */}
        <div>
          <label htmlFor="enq-fullname" className="block text-xs font-semibold text-[#0C3752] mb-1.5">
            Full Name *
          </label>
          <Input
            id="enq-fullname"
            name="fullName"
            value={fullName}
            onFocus={markStarted}
            onChange={(e) => {
              setFullName(e.target.value);
              if (errors.fullName) setErrors((p) => ({ ...p, fullName: "" }));
            }}
            placeholder="e.g. Karthik Subramanian"
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "enq-fullname-err" : undefined}
            className="h-11 rounded-xl bg-white border-[#DCE5ED]"
            required
          />
          {errors.fullName && (
            <p id="enq-fullname-err" role="alert" className="mt-1 text-xs text-red-600">
              {errors.fullName}
            </p>
          )}
        </div>

        {/* WhatsApp / Mobile */}
        <div>
          <label htmlFor="enq-phone" className="block text-xs font-semibold text-[#0C3752] mb-1.5">
            WhatsApp or Mobile Number *
          </label>
          <div className="flex gap-2">
            <select
              aria-label="Country dialing code"
              value={countryCode}
              onChange={(e) => setCountryCode(e.target.value)}
              className="h-11 rounded-xl border border-[#DCE5ED] bg-[#F7F9FB] px-2.5 text-xs font-semibold text-[#0C3752] focus:outline-none focus:ring-2 focus:ring-[#108184]/40"
            >
              {COUNTRY_CODES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.label}
                </option>
              ))}
            </select>
            <Input
              id="enq-phone"
              name="phone"
              type="tel"
              inputMode="tel"
              value={phoneInput}
              onFocus={markStarted}
              onChange={(e) => {
                setPhoneInput(e.target.value);
                if (errors.phone) setErrors((p) => ({ ...p, phone: "" }));
              }}
              placeholder="98765 43210"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "enq-phone-err" : undefined}
              className="h-11 rounded-xl bg-white border-[#DCE5ED] flex-1"
              required
            />
          </div>
          {errors.phone && (
            <p id="enq-phone-err" role="alert" className="mt-1 text-xs text-red-600">
              {errors.phone}
            </p>
          )}
        </div>

        {/* Current Qualification */}
        <div>
          <label htmlFor="enq-qualification" className="block text-xs font-semibold text-[#0C3752] mb-1.5">
            Current Qualification *
          </label>
          <select
            id="enq-qualification"
            name="qualification"
            value={qualification}
            onFocus={markStarted}
            onChange={(e) => {
              setQualification(e.target.value);
              if (errors.qualification) setErrors((p) => ({ ...p, qualification: "" }));
            }}
            aria-invalid={Boolean(errors.qualification)}
            aria-describedby={errors.qualification ? "enq-qualification-err" : undefined}
            className="h-11 w-full rounded-xl border border-[#DCE5ED] bg-white px-3 text-sm text-[#0C3752] focus:outline-none focus:ring-2 focus:ring-[#108184]/40"
            required
          >
            <option value="">Select qualification</option>
            {QUALIFICATIONS.map((q) => (
              <option key={q} value={q}>
                {q}
              </option>
            ))}
          </select>
          {errors.qualification && (
            <p id="enq-qualification-err" role="alert" className="mt-1 text-xs text-red-600">
              {errors.qualification}
            </p>
          )}
        </div>

        {/* Preferred Study Destination (Optional) */}
        <div>
          <label htmlFor="enq-destination" className="block text-xs font-semibold text-[#0C3752] mb-1.5">
            Preferred Study Destination (Optional)
          </label>
          <select
            id="enq-destination"
            name="destination"
            value={destination}
            onFocus={markStarted}
            onChange={(e) => setDestination(e.target.value)}
            className="h-11 w-full rounded-xl border border-[#DCE5ED] bg-white px-3 text-sm text-[#0C3752] focus:outline-none focus:ring-2 focus:ring-[#108184]/40"
          >
            {DESTINATIONS.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>

        {/* Optional Email */}
        <div className={compact ? "sm:col-span-2" : ""}>
          <label htmlFor="enq-email" className="block text-xs font-semibold text-[#0C3752] mb-1.5">
            Email Address (Optional — for your university shortlist PDF)
          </label>
          <Input
            id="enq-email"
            name="email"
            type="email"
            value={email}
            onFocus={markStarted}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((p) => ({ ...p, email: "" }));
            }}
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "enq-email-err" : undefined}
            className="h-11 rounded-xl bg-white border-[#DCE5ED]"
          />
          {errors.email && (
            <p id="enq-email-err" role="alert" className="mt-1 text-xs text-red-600">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      {/* Consent */}
      <div>
        <label className="flex items-start gap-2.5 text-xs text-[#3D5265] cursor-pointer">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => {
              setConsent(e.target.checked);
              if (errors.consent) setErrors((p) => ({ ...p, consent: "" }));
            }}
            className="mt-0.5 h-4 w-4 rounded border-[#DCE5ED] text-[#108184] focus:ring-[#108184]"
          />
          <span>
            I give permission to Nawins Education to contact me via WhatsApp, phone, or email regarding my study abroad enquiry.{" "}
            <a href="/privacy" className="underline text-[#108184] hover:text-[#0C3752]">
              Privacy Policy
            </a>
          </span>
        </label>
        {errors.consent && (
          <p role="alert" className="mt-1 text-xs text-red-600">
            {errors.consent}
          </p>
        )}
      </div>

      <Button
        type="submit"
        disabled={createInquiry.isPending}
        className="w-full h-12 rounded-full brand-cta text-white font-bold text-sm cursor-pointer"
      >
        {createInquiry.isPending ? (
          "Saving your assessment..."
        ) : (
          <span className="inline-flex items-center gap-2">
            Get My Free Assessment <ArrowRight className="h-4 w-4" />
          </span>
        )}
      </Button>

      <div className="flex items-center justify-center gap-2 text-[11px] text-[#3D5265]">
        <ShieldCheck className="h-3.5 w-3.5 text-[#108184]" />
        <span>No appointment or document upload required at this stage.</span>
      </div>
    </form>
  );
}
