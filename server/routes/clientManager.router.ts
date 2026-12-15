import { TRPCError } from "@trpc/server";
import { COMMISSION_PARTNERS } from "@shared/const";
import { z } from "zod";
import { publicProcedure, router } from "../_core/trpc";
import {
  createStudent,
  getStudentByCode,
  getAllStudents,
  updateStudentStage,
  createAgency,
  getAgencyByCode,
  getAllAgencies,
  getStudentDocuments,
  getDb,
} from "../db";
import { generateStudentId, generateAgencyId } from "../services/idGenerator";
import { sendAutomationWebhook } from "../_core/crm";
import { upsertContactAndCreateDeal } from "../_core/hubspot";
import { sendLeadNotificationEmail, sendStudentConfirmationEmail } from "../_core/email";

const STAGES = [
  "lead",
  "counselling",
  "documents_pending",
  "applied",
  "conditional_offer",
  "unconditional_offer",
  "cas_issued",
  "visa_approved",
  "enrolled",
] as const;

function assertClientManagerAdmin(password: string) {
  const expected = process.env.BLOG_ADMIN_PASSWORD;
  if (!expected) {
    throw new Error("BLOG_ADMIN_PASSWORD is not configured on the server");
  }
  if (password !== expected) {
    throw new Error("Invalid admin password");
  }
}

export const clientManagerRouter = router({
  // ─── 1. INSTANT B2C STUDENT ONBOARDING ──────────────────────────────────
  createStudent: publicProcedure
    .input(
      z.object({
        password: z.string(),
        fullName: z.string().min(2, "Full name must be at least 2 characters"),
        email: z.string().email("Valid email required"),
        phone: z.string().min(8, "Phone number required"),
        passportNumber: z.string().optional(),
        destinationCountry: z.string().default("UK"),
        targetUniversity: z.string().optional(),
        targetProgram: z.string().optional(),
        targetIntake: z.string().default("Sep 2026"),
        agencyCode: z.string().optional(),
        counsellorNotes: z.string().optional(),
      })
    )
    .mutation(async ({ input }) => {
      assertClientManagerAdmin(input.password);
      // 1. Generate unique sequential student code
      const studentCode = await generateStudentId();

      // 2. Resolve agency if an agency code was provided
      let agencyId: number | null = null;
      let verifiedAgencyCode: string | null = null;
      if (input.agencyCode?.trim()) {
        const agency = await getAgencyByCode(input.agencyCode.trim().toUpperCase());
        if (agency) {
          agencyId = agency.id;
          verifiedAgencyCode = agency.agencyCode;
        }
      }

      // 3. Save to database
      const created = await createStudent({
        studentCode,
        fullName: input.fullName.trim(),
        email: input.email.trim().toLowerCase(),
        phone: input.phone.trim(),
        passportNumber: input.passportNumber?.trim() || null,
        destinationCountry: input.destinationCountry || "UK",
        targetUniversity: input.targetUniversity?.trim() || null,
        targetProgram: input.targetProgram?.trim() || null,
        targetIntake: input.targetIntake || "Sep 2026",
        agencyId,
        agencyCode: verifiedAgencyCode,
        currentStage: "lead",
        counsellorNotes: input.counsellorNotes?.trim() || null,
      });

      if (!created) {
        throw new TRPCError({ code: "SERVICE_UNAVAILABLE", message: "Student registration is temporarily unavailable." });
      }

      const trackingUrl = `/track?id=${studentCode}`;

      // 4. Fan out CRM webhook, HubSpot deal, and email notifications (non-fatal)
      await Promise.allSettled([
        sendAutomationWebhook("STUDENT_ID_GENERATED", {
          studentCode,
          fullName: input.fullName,
          phone: input.phone,
          email: input.email,
          destination: input.destinationCountry || "UK",
          intake: input.targetIntake || "Sep 2026",
          agencyCode: verifiedAgencyCode || "Direct B2C",
          trackingUrl: `https://nawinsedutech.com${trackingUrl}`,
          message: `Hello ${input.fullName}! Welcome to Nawins Education. Your unique Student ID is *${studentCode}*.\n\nYou can track your application status anytime at: https://nawinsedutech.com${trackingUrl}\n\nOur expert UK counsellors are currently reviewing your profile.`,
        }),
        upsertContactAndCreateDeal({
          routeKey: "contact",
          lead: {
            fullName: input.fullName,
            email: input.email,
            phone: input.phone,
            subject: input.targetProgram || `Student Registration (${input.destinationCountry})`,
            message: `Student ID: ${studentCode} | Intake: ${input.targetIntake}`,
            lead_source: verifiedAgencyCode ? `agency-${verifiedAgencyCode}` : "student-crm",
          },
        }),
        sendLeadNotificationEmail({
          name: input.fullName,
          email: input.email,
          phone: input.phone,
          subject: `Student Registered (${studentCode}) — ${input.destinationCountry}`,
          source: verifiedAgencyCode ? `Agency ${verifiedAgencyCode}` : "Admin CRM",
          message: `Program: ${input.targetProgram || "TBD"} | University: ${input.targetUniversity || "TBD"} | Intake: ${input.targetIntake}`,
        }),
        sendStudentConfirmationEmail({
          name: input.fullName,
          email: input.email,
          subject: `${input.destinationCountry} Study Application (${studentCode})`,
        }),
      ]);

      return {
        success: true,
        studentCode,
        student: created,
        trackingUrl,
      };
    }),

  // ─── 2. INSTANT B2B PARTNER AGENCY REGISTRATION ─────────────────────────
  createPartnerAgency: publicProcedure
    .input(
      z.object({
        password: z.string(),
        agencyName: z.string().min(2, "Agency name required"),
        contactPerson: z.string().min(2, "Contact person required"),
        email: z.string().email("Valid email required"),
        phone: z.string().min(8, "Phone number required"),
        city: z.string().optional(),
        commissionRate: z.string().default("15.00"),
      })
    )
    .mutation(async ({ input }) => {
      assertClientManagerAdmin(input.password);
      // 1. Generate unique agency code
      const agencyCode = await generateAgencyId();

      // 2. Save agency record
      const created = await createAgency({
        agencyCode,
        agencyName: input.agencyName.trim(),
        contactPerson: input.contactPerson.trim(),
        email: input.email.trim().toLowerCase(),
        phone: input.phone.trim(),
        city: input.city?.trim() || null,
        commissionRate: input.commissionRate || "15.00",
        status: "active",
      });

      if (!created) {
        throw new TRPCError({ code: "SERVICE_UNAVAILABLE", message: "Agency registration is temporarily unavailable." });
      }

      const partnerSubmitUrl = `/partner/submit?agentId=${agencyCode}`;

      // 3. Send onboarding kit via webhook + internal admin alert
      await Promise.allSettled([
        sendAutomationWebhook("PARTNER_AGENCY_REGISTERED", {
          agencyCode,
          agencyName: input.agencyName,
          contactPerson: input.contactPerson,
          phone: input.phone,
          email: input.email,
          commissionRate: `${input.commissionRate}%`,
          partnerSubmitUrl: `https://nawinsedutech.com${partnerSubmitUrl}`,
          message: `Welcome to the Nawins Education Partner Network, ${input.contactPerson} (${input.agencyName})!\n\nYour Partner ID is *${agencyCode}*.\n\nUse your dedicated student submission link to submit leads and earn commission:\nhttps://nawinsedutech.com${partnerSubmitUrl}`,
        }),
        sendLeadNotificationEmail({
          name: `${input.contactPerson} (${input.agencyName})`,
          email: input.email,
          phone: input.phone,
          subject: `Partner Agency Registered — ${agencyCode}`,
          source: "B2B Partner Network",
          message: `City: ${input.city || "-"} | Commission: ${input.commissionRate}%`,
        }),
      ]);

      return {
        success: true,
        agencyCode,
        agency: created,
        partnerSubmitUrl,
      };
    }),

  // ─── 3. PUBLIC STUDENT TRACKING QUERY ────────────────────────────────────
  trackStudent: publicProcedure
    .input(z.object({ studentCode: z.string() }))
    .query(async ({ input }) => {
      const code = input.studentCode.trim().toUpperCase();
      const student = await getStudentByCode(code);
      if (!student) {
        return { found: false, student: null, documents: [] };
      }

      // Fetch uploaded documents
      const docs = await getStudentDocuments(student.id);

      return {
        found: true,
        student: {
          studentCode: student.studentCode,
          fullName: student.fullName,
          destinationCountry: student.destinationCountry,
          targetUniversity: student.targetUniversity,
          targetProgram: student.targetProgram,
          targetIntake: student.targetIntake,
          currentStage: student.currentStage,
          agencyCode: student.agencyCode,
          counsellorNotes: student.counsellorNotes,
          createdAt: student.createdAt,
          updatedAt: student.updatedAt,
        },
        documents: docs.map((d) => ({
          documentType: d.documentType,
          fileName: d.fileName,
          status: d.status,
          uploadedAt: d.uploadedAt,
        })),
      };
    }),

  // ─── 4. B2B PARTNER LEAD SUBMISSION PORTAL ──────────────────────────────
  submitPartnerLead: publicProcedure
    .input(
      z.object({
        agentId: z.string().min(1, "Agent ID is required"),
        fullName: z.string().min(2, "Student name is required"),
        email: z.string().email("Valid email required"),
        phone: z.string().min(8, "Phone number required"),
        destinationCountry: z.string().default("UK"),
        targetProgram: z.string().optional(),
        targetIntake: z.string().default("Sep 2026"),
        notes: z.string().optional(),
        commissionPartner: z.enum(COMMISSION_PARTNERS).optional(),
        utm_source: z.string().optional(),
        utm_medium: z.string().optional(),
        utm_campaign: z.string().optional(),
        utm_term: z.string().optional(),
        utm_content: z.string().optional(),
        landing_page: z.string().optional(),
      })
    )
    .mutation(async ({ input }) => {
      if (!(await getDb())) {
        throw new TRPCError({ code: "SERVICE_UNAVAILABLE", message: "Partner registration is temporarily unavailable." });
      }
      const normalizedCode = input.agentId.trim().toUpperCase();
      const agency = await getAgencyByCode(normalizedCode);
      if (!agency) {
        throw new TRPCError({ code: "BAD_REQUEST", message: "Partner agency code is invalid or unregistered." });
      }

      const effectiveAgencyCode = agency.agencyCode;
      const effectiveAgencyName = agency.agencyName;
      const studentCode = await generateStudentId();
      const created = await createStudent({
        studentCode,
        fullName: input.fullName.trim(),
        email: input.email.trim().toLowerCase(),
        phone: input.phone.trim(),
        destinationCountry: input.destinationCountry || "UK",
        targetProgram: input.targetProgram?.trim() || null,
        targetIntake: input.targetIntake || "Sep 2026",
        agencyId: agency.id,
        agencyCode: effectiveAgencyCode,
        currentStage: "lead",
        counsellorNotes: input.notes
          ? `Submitted by Partner [${effectiveAgencyName} - ${effectiveAgencyCode}]: ${input.notes}`
          : `Submitted by Partner [${effectiveAgencyName} - ${effectiveAgencyCode}]`,
      });
      if (!created) {
        throw new TRPCError({ code: "SERVICE_UNAVAILABLE", message: "Student registration is temporarily unavailable." });
      }

      await Promise.allSettled([
        sendAutomationWebhook("PARTNER_LEAD_SUBMITTED", {
          studentCode,
          agencyCode: effectiveAgencyCode,
          agencyName: effectiveAgencyName,
          studentName: input.fullName,
          studentPhone: input.phone,
          studentEmail: input.email,
          commissionPartner: input.commissionPartner,
          landing_page: input.landing_page,
          utm_source: input.utm_source,
          utm_medium: input.utm_medium,
          utm_campaign: input.utm_campaign,
          utm_term: input.utm_term,
          utm_content: input.utm_content,
          program: input.targetProgram || "General",
          message: `New student lead from Partner *${effectiveAgencyName}* (${effectiveAgencyCode})!\nStudent: ${input.fullName} (${studentCode})\nPhone: ${input.phone}\nDestination: ${input.destinationCountry || "UK"}`,
        }),
        upsertContactAndCreateDeal({
          routeKey: "contact",
          lead: {
            fullName: input.fullName,
            email: input.email,
            phone: input.phone,
            subject: input.targetProgram || `Partner Lead — ${input.destinationCountry}`,
            message: `Partner: ${effectiveAgencyName} (${effectiveAgencyCode}) | Student ID: ${studentCode}`,
            lead_source: `partner-${effectiveAgencyCode}`,
            commissionPartner: input.commissionPartner,
            landing_page: input.landing_page,
            utm_source: input.utm_source,
            utm_medium: input.utm_medium,
            utm_campaign: input.utm_campaign,
          },
        }),
        sendLeadNotificationEmail({
          name: input.fullName,
          email: input.email,
          phone: input.phone,
          subject: `Partner Lead [${effectiveAgencyCode}] — ${input.destinationCountry}`,
          source: `Partner Portal (${effectiveAgencyName})`,
          message: `Program: ${input.targetProgram || "General"} | Intake: ${input.targetIntake}\nNotes: ${input.notes || "-"}`,
        }),
      ]);

      return {
        success: true,
        studentCode,
        student: created,
        agencyName: effectiveAgencyName,
      };
    }),

  // ─── 5. ADMIN QUERIES & MUTATIONS ────────────────────────────────────────
  listStudents: publicProcedure
    .input(z.object({ password: z.string() }))
    .query(async ({ input }) => {
      assertClientManagerAdmin(input.password);
      return await getAllStudents();
    }),

  listAgencies: publicProcedure
    .input(z.object({ password: z.string() }))
    .query(async ({ input }) => {
      assertClientManagerAdmin(input.password);
      return await getAllAgencies();
    }),

  updateStudentStage: publicProcedure
    .input(
      z.object({
        password: z.string(),
        id: z.number(),
        stage: z.enum(STAGES),
        notes: z.string().optional(),
      })
    )
    .mutation(async ({ input }) => {
      assertClientManagerAdmin(input.password);
      const updated = await updateStudentStage(input.id, input.stage, input.notes);
      if (!updated) {
        throw new Error("Student record not found");
      }

      // Notify student via WhatsApp automation of stage progress
      if (updated.phone) {
        const stageLabels: Record<string, string> = {
          lead: "Lead Created",
          counselling: "Profile & Counselling Underway",
          documents_pending: "Documents Awaiting Review",
          applied: "University Application Submitted",
          conditional_offer: "Conditional Offer Letter Received 🎉",
          unconditional_offer: "Unconditional Offer Confirmed 🎓",
          cas_issued: "CAS Letter Issued (Visa Ready!) 🇬🇧",
          visa_approved: "Visa Approved! Congratulations! ✈️",
          enrolled: "Enrolled & Ready to Fly! 🌟",
        };

        await sendAutomationWebhook("STUDENT_STAGE_UPDATED", {
          studentCode: updated.studentCode,
          fullName: updated.fullName,
          phone: updated.phone,
          newStage: stageLabels[input.stage] || input.stage,
          message: `Hello ${updated.fullName}! Great news: Your Nawins application (*${updated.studentCode}*) status is now: *${stageLabels[input.stage] || input.stage}*.\n\nTrack progress: https://nawinsedutech.com/track?id=${updated.studentCode}`,
        });
      }

      return { success: true, student: updated };
    }),
});
