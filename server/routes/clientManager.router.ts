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
} from "../db";
import { generateStudentId, generateAgencyId } from "../services/idGenerator";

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

export const clientManagerRouter = router({
  // ─── 1. INSTANT B2C STUDENT ONBOARDING ──────────────────────────────────
  createStudent: publicProcedure
    .input(
      z.object({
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

      const trackingUrl = `/track?id=${studentCode}`;

      // 4. Trigger Instant WhatsApp alert via n8n (fire-and-forget)
      const n8nUrl = process.env.N8N_WEBHOOK_URL;
      if (n8nUrl) {
        fetch(n8nUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            eventType: "STUDENT_ID_GENERATED",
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
        }).catch((err) => console.warn("[n8n Student Alert Error]:", err));
      }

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
        agencyName: z.string().min(2, "Agency name required"),
        contactPerson: z.string().min(2, "Contact person required"),
        email: z.string().email("Valid email required"),
        phone: z.string().min(8, "Phone number required"),
        city: z.string().optional(),
        commissionRate: z.string().default("15.00"),
      })
    )
    .mutation(async ({ input }) => {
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

      const partnerSubmitUrl = `/partner/submit?agentId=${agencyCode}`;

      // 3. Send WhatsApp onboarding kit via n8n
      const n8nUrl = process.env.N8N_WEBHOOK_URL;
      if (n8nUrl) {
        fetch(n8nUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            eventType: "PARTNER_AGENCY_REGISTERED",
            agencyCode,
            agencyName: input.agencyName,
            contactPerson: input.contactPerson,
            phone: input.phone,
            email: input.email,
            commissionRate: `${input.commissionRate}%`,
            partnerSubmitUrl: `https://nawinsedutech.com${partnerSubmitUrl}`,
            message: `Welcome to the Nawins Education Partner Network, ${input.contactPerson} (${input.agencyName})!\n\nYour Partner ID is *${agencyCode}*.\n\nUse your dedicated student submission link to submit leads and earn commission:\nhttps://nawinsedutech.com${partnerSubmitUrl}`,
          }),
        }).catch((err) => console.warn("[n8n Partner Alert Error]:", err));
      }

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
      })
    )
    .mutation(async ({ input }) => {
      const agency = await getAgencyByCode(input.agentId.trim().toUpperCase());
      if (!agency) {
        throw new Error(`Partner Agency code "${input.agentId}" is invalid or not registered`);
      }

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
        agencyCode: agency.agencyCode,
        currentStage: "lead",
        counsellorNotes: input.notes
          ? `Submitted by Partner [${agency.agencyName} - ${agency.agencyCode}]: ${input.notes}`
          : `Submitted by Partner [${agency.agencyName} - ${agency.agencyCode}]`,
      });

      // Notify both agency and admin via n8n
      const n8nUrl = process.env.N8N_WEBHOOK_URL;
      if (n8nUrl) {
        fetch(n8nUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            eventType: "PARTNER_LEAD_SUBMITTED",
            studentCode,
            agencyCode: agency.agencyCode,
            agencyName: agency.agencyName,
            studentName: input.fullName,
            studentPhone: input.phone,
            studentEmail: input.email,
            program: input.targetProgram || "General",
            message: `New student lead from Partner *${agency.agencyName}* (${agency.agencyCode})!\nStudent: ${input.fullName} (${studentCode})\nPhone: ${input.phone}\nDestination: ${input.destinationCountry || "UK"}`,
          }),
        }).catch((err) => console.warn("[n8n Partner Lead Error]:", err));
      }

      return {
        success: true,
        studentCode,
        student: created,
        agencyName: agency.agencyName,
      };
    }),

  // ─── 5. ADMIN QUERIES & MUTATIONS ────────────────────────────────────────
  listStudents: publicProcedure.query(async () => {
    return await getAllStudents();
  }),

  listAgencies: publicProcedure.query(async () => {
    return await getAllAgencies();
  }),

  updateStudentStage: publicProcedure
    .input(
      z.object({
        id: z.number(),
        stage: z.enum(STAGES),
        notes: z.string().optional(),
      })
    )
    .mutation(async ({ input }) => {
      const updated = await updateStudentStage(input.id, input.stage, input.notes);
      if (!updated) {
        throw new Error("Student record not found");
      }

      // Notify student via WhatsApp of stage progress
      const n8nUrl = process.env.N8N_WEBHOOK_URL;
      if (n8nUrl && updated.phone) {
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

        fetch(n8nUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            eventType: "STUDENT_STAGE_UPDATED",
            studentCode: updated.studentCode,
            fullName: updated.fullName,
            phone: updated.phone,
            newStage: stageLabels[input.stage] || input.stage,
            message: `Hello ${updated.fullName}! Great news: Your Nawins application (*${updated.studentCode}*) status is now: *${stageLabels[input.stage] || input.stage}*.\n\nTrack progress: https://nawinsedutech.com/track?id=${updated.studentCode}`,
          }),
        }).catch((err) => console.warn("[n8n Stage Update Error]:", err));
      }

      return { success: true, student: updated };
    }),
});
