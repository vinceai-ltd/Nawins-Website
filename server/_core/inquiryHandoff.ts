import { z } from "zod";

function shortText(value: string | null | undefined, maxLength: number) {
  return value?.trim().replace(/\s+/g, " ").slice(0, maxLength).trim() || undefined;
}

const qualificationText = z.string().nullish().transform(value => shortText(value, 160));

export const inquiryQualificationFields = {
  destination: qualificationText,
  program: qualificationText,
  programLevel: qualificationText,
  intake: qualificationText,
  qualification: qualificationText,
  preferredContactTime: qualificationText,
  preferredContactChannel: z.string().nullish().transform(value => {
    const channel = value?.trim().toLowerCase();
    if (channel === "phone" || channel === "whatsapp" || channel === "email") return channel;
  }),
  contactTimeZone: z.string().nullish().transform(value => {
    const timeZone = value?.trim();
    if (!timeZone || timeZone.length > 80) return;
    try {
      new Intl.DateTimeFormat("en", { timeZone });
      return timeZone;
    } catch {
      return undefined;
    }
  }),
};

type InquiryQualification = z.output<z.ZodObject<typeof inquiryQualificationFields>>;

export function buildInquiryHandoff(inquiryId: string, input: Partial<InquiryQualification> & {
  name: string;
  email?: string | null;
  phone?: string;
  subject?: string;
  preferredCourse?: string;
  intakeYear?: number;
  message?: string;
}) {
  const name = shortText(input.name, 160);
  const phone = shortText(input.phone, 80);
  const dialNumber = phone?.replace(/[ ().-]/g, "").replace(/^00(?=[1-9])/, "+");
  const callbackUrl = dialNumber && /^\+?\d{5,15}$/.test(dialNumber) ? `tel:${dialNumber}` : undefined;
  const whatsappUrl = dialNumber && /^\+[1-9]\d{6,14}$/.test(dialNumber)
    ? `https://wa.me/${dialNumber.slice(1)}`
    : undefined;

  const qualification = {
    destination: input.destination,
    program: input.program ?? shortText(input.preferredCourse, 160),
    program_level: input.programLevel,
    intake: input.intake ?? (input.intakeYear == null ? undefined : String(input.intakeYear)),
    qualification: input.qualification,
    preferred_contact_channel: input.preferredContactChannel,
    preferred_contact_time: input.preferredContactTime,
    contact_time_zone: input.contactTimeZone,
    student_context: shortText(input.message, 300),
  };
  const details = [
    ["Inquiry ID", inquiryId],
    ["Student", name],
    ["Subject", shortText(input.subject, 160)],
    ["Phone", phone],
    ["Call", callbackUrl],
    ["WhatsApp", whatsappUrl],
    ["Email", input.email],
    ["Destination", qualification.destination],
    ["Program", qualification.program],
    ["Program level", qualification.program_level],
    ["Intake", qualification.intake],
    ["Qualification", qualification.qualification],
    ["Preferred channel", qualification.preferred_contact_channel],
    ["Preferred time", qualification.preferred_contact_time],
    ["Student time zone", qualification.contact_time_zone],
    ["Student context", qualification.student_context],
  ];
  const handoffBrief = details.filter(([, value]) => Boolean(value))
    .map(([label, value]) => `${label}: ${value}`).join("\n");

  return {
    ...qualification,
    callback_url: callbackUrl,
    whatsapp_url: whatsappUrl,
    handoff_brief: handoffBrief,
  };
}
