import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { desc, eq, sql } from "drizzle-orm";
import { getDb } from "../db";
import {
  studentLeads,
  leadActivities,
  revenueRecords,
  roadshowRegistrations,
} from "../../drizzle/schema";

export const LEAD_CATEGORIES = [
  "Student Admissions",
  "College Collaboration",
  "University Partnership",
  "Business Proposal",
  "Careers",
  "General Support",
  "Spam",
] as const;

export type LeadCategory = (typeof LEAD_CATEGORIES)[number];

export const LEAD_STAGES = [
  "New Lead",
  "Assigned",
  "Contact Attempted",
  "Contacted",
  "Qualified",
  "Counselling Booked",
  "Counselling Completed",
  "Documents Pending",
  "Application Started",
  "Application Submitted",
  "Offer Received",
  "Deposit Paid",
  "Visa Applied",
  "Visa Approved",
  "Enrolled",
  "Commission Pending",
  "Revenue Received",
  "Deferred",
  "Lost",
  "Invalid or Spam",
] as const;

export type LeadStage = (typeof LEAD_STAGES)[number];

export type LeadRecord = {
  id: number;
  referenceNumber: string;
  category: LeadCategory;
  studentName: string;
  phone: string;
  email: string | null;
  qualification: string | null;
  preferredCourse: string | null;
  preferredDestination: string | null;
  preferredIntake: string | null;
  budgetRange: string | null;
  leadSource: string | null;
  campaign: string | null;
  landingPage: string | null;
  utmSource: string | null;
  utmMedium: string | null;
  utmCampaign: string | null;
  utmContent: string | null;
  assignedCounsellor: string | null;
  status: LeadStage;
  nextFollowUp: string | null;
  lastContactDate: string | null;
  internalNotes: string | null;
  lostReason: string | null;
  consentGiven: number;
  consentTimestamp: string;
  notificationStatus: "sent" | "pending_retry" | "skipped";
  notificationAttempts: number;
  isSynthetic: number;
  createdAt: string;
  updatedAt: string;
};

export type ActivityRecord = {
  id: number;
  leadId: number;
  referenceNumber: string;
  actor: string;
  action: string;
  details: string | null;
  createdAt: string;
};

export type RevenueRecordItem = {
  id: number;
  universityName: string;
  studentReference: string;
  intake: string;
  expectedCommission: number;
  currency: string;
  expectedPaymentDate: string | null;
  receivedAmount: number;
  receivedDate: string | null;
  refundsOrClawbacks: number;
  notes: string | null;
  isSynthetic: number;
  createdAt: string;
  updatedAt: string;
};

export type RoadshowRecordItem = {
  id: number;
  referenceNumber: string;
  registrationType: "college_workshop" | "student_counselling" | "student_event";
  fullName: string;
  phone: string;
  email: string | null;
  collegeName: string | null;
  campaignId: string | null;
  eventId: string | null;
  registrationSource: string | null;
  counsellingInterest: string | null;
  destination: string | null;
  qualification: string | null;
  isSynthetic: number;
  createdAt: string;
};

export type BusinessTargets = {
  day30EnquiriesMin: number;
  day30EnquiriesMax: number;
  day60EnquiriesMin: number;
  day60EnquiriesMax: number;
  day60ApplicationsMin: number;
  day60ApplicationsMax: number;
  day90Enquiries: number;
  day90QualifiedLeads: number;
  day90CounsellingCompleted: number;
  day90Applications: number;
  day90Enrolments: number;
  firstResponseMinutes: number;
};

export const DEFAULT_BUSINESS_TARGETS: BusinessTargets = {
  day30EnquiriesMin: 30,
  day30EnquiriesMax: 50,
  day60EnquiriesMin: 75,
  day60EnquiriesMax: 100,
  day60ApplicationsMin: 8,
  day60ApplicationsMax: 12,
  day90Enquiries: 150,
  day90QualifiedLeads: 60,
  day90CounsellingCompleted: 36,
  day90Applications: 18,
  day90Enrolments: 5,
  firstResponseMinutes: 10,
};

type LocalStoreShape = {
  nextIds: {
    leads: number;
    activities: number;
    revenue: number;
    roadshow: number;
  };
  leads: LeadRecord[];
  activities: ActivityRecord[];
  revenue: RevenueRecordItem[];
  roadshow: RoadshowRecordItem[];
  targets: BusinessTargets;
};

const EMPTY_STORE: LocalStoreShape = {
  nextIds: { leads: 1, activities: 1, revenue: 1, roadshow: 1 },
  leads: [],
  activities: [],
  revenue: [],
  roadshow: [],
  targets: { ...DEFAULT_BUSINESS_TARGETS },
};

function resolveStoreFilePath(): string {
  const customDir = process.env.NAWINS_LOCAL_DATA_DIR?.trim();
  if (customDir) {
    return path.join(customDir, "nawins-crm-store.json");
  }
  const projectDataDir = path.join(process.cwd(), ".data");
  try {
    fs.mkdirSync(projectDataDir, { recursive: true });
    fs.accessSync(projectDataDir, fs.constants.W_OK);
    return path.join(projectDataDir, "nawins-crm-store.json");
  } catch {
    const tmpDir = path.join(os.tmpdir(), "nawins-data");
    fs.mkdirSync(tmpDir, { recursive: true });
    return path.join(tmpDir, "nawins-crm-store.json");
  }
}

function readLocalStore(): LocalStoreShape {
  const filePath = resolveStoreFilePath();
  try {
    if (!fs.existsSync(filePath)) {
      return structuredClone(EMPTY_STORE);
    }
    const raw = fs.readFileSync(filePath, "utf-8");
    const parsed = JSON.parse(raw) as Partial<LocalStoreShape>;
    return {
      nextIds: { ...EMPTY_STORE.nextIds, ...(parsed.nextIds || {}) },
      leads: Array.isArray(parsed.leads) ? parsed.leads : [],
      activities: Array.isArray(parsed.activities) ? parsed.activities : [],
      revenue: Array.isArray(parsed.revenue) ? parsed.revenue : [],
      roadshow: Array.isArray(parsed.roadshow) ? parsed.roadshow : [],
      targets: { ...DEFAULT_BUSINESS_TARGETS, ...(parsed.targets || {}) },
    };
  } catch {
    return structuredClone(EMPTY_STORE);
  }
}

function writeLocalStore(store: LocalStoreShape): void {
  const filePath = resolveStoreFilePath();
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  const tmpPath = `${filePath}.${process.pid}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(store, null, 2), "utf-8");
  fs.renameSync(tmpPath, filePath);
}

let _crmTablesReady = false;
async function ensureCrmTables() {
  const db = await getDb();
  if (!db || _crmTablesReady) return db;
  _crmTablesReady = true;
  try {
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS student_leads (
        id int AUTO_INCREMENT NOT NULL,
        referenceNumber varchar(40) NOT NULL,
        category enum('Student Admissions','College Collaboration','University Partnership','Business Proposal','Careers','General Support','Spam') NOT NULL DEFAULT 'Student Admissions',
        studentName varchar(255) NOT NULL,
        phone varchar(30) NOT NULL,
        email varchar(255),
        qualification varchar(120),
        preferredCourse varchar(255),
        preferredDestination varchar(120),
        preferredIntake varchar(60),
        budgetRange varchar(100),
        leadSource varchar(120) DEFAULT 'Website',
        campaign varchar(120),
        landingPage varchar(255),
        utmSource varchar(120),
        utmMedium varchar(120),
        utmCampaign varchar(120),
        utmContent varchar(120),
        assignedCounsellor varchar(120),
        status enum('New Lead','Assigned','Contact Attempted','Contacted','Qualified','Counselling Booked','Counselling Completed','Documents Pending','Application Started','Application Submitted','Offer Received','Deposit Paid','Visa Applied','Visa Approved','Enrolled','Commission Pending','Revenue Received','Deferred','Lost','Invalid or Spam') NOT NULL DEFAULT 'New Lead',
        nextFollowUp timestamp NULL,
        lastContactDate timestamp NULL,
        internalNotes text,
        lostReason varchar(255),
        consentGiven int NOT NULL DEFAULT 1,
        consentTimestamp timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
        notificationStatus enum('sent','pending_retry','skipped') NOT NULL DEFAULT 'pending_retry',
        notificationAttempts int NOT NULL DEFAULT 0,
        isSynthetic int NOT NULL DEFAULT 0,
        createdAt timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updatedAt timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        PRIMARY KEY (id),
        UNIQUE KEY student_leads_referenceNumber_unique (referenceNumber)
      );
    `);
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS lead_activities (
        id int AUTO_INCREMENT NOT NULL,
        leadId int NOT NULL,
        referenceNumber varchar(40) NOT NULL,
        actor varchar(120) NOT NULL DEFAULT 'System',
        action varchar(120) NOT NULL,
        details text,
        createdAt timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY (id)
      );
    `);
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS revenue_records (
        id int AUTO_INCREMENT NOT NULL,
        universityName varchar(255) NOT NULL,
        studentReference varchar(40) NOT NULL,
        intake varchar(60) NOT NULL,
        expectedCommission varchar(40) NOT NULL DEFAULT '0',
        currency varchar(10) NOT NULL DEFAULT 'INR',
        expectedPaymentDate timestamp NULL,
        receivedAmount varchar(40) NOT NULL DEFAULT '0',
        receivedDate timestamp NULL,
        refundsOrClawbacks varchar(40) NOT NULL DEFAULT '0',
        notes text,
        isSynthetic int NOT NULL DEFAULT 0,
        createdAt timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updatedAt timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        PRIMARY KEY (id)
      );
    `);
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS roadshow_registrations (
        id int AUTO_INCREMENT NOT NULL,
        referenceNumber varchar(40) NOT NULL,
        registrationType enum('college_workshop','student_counselling','student_event') NOT NULL,
        fullName varchar(255) NOT NULL,
        phone varchar(30) NOT NULL,
        email varchar(255),
        collegeName varchar(255),
        campaignId varchar(120),
        eventId varchar(120),
        registrationSource varchar(120),
        counsellingInterest varchar(255),
        destination varchar(120),
        qualification varchar(120),
        isSynthetic int NOT NULL DEFAULT 0,
        createdAt timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY (id),
        UNIQUE KEY roadshow_registrations_referenceNumber_unique (referenceNumber)
      );
    `);
  } catch (err) {
    console.warn("[CRM Store] ensureCrmTables warning:", err);
  }
  return db;
}

function generateRef(prefix: string): string {
  const year = new Date().getFullYear();
  const rand = Math.floor(1000 + Math.random() * 9000);
  const ts = Date.now().toString(36).slice(-3).toUpperCase();
  return `${prefix}-${year}-${ts}${rand}`;
}

export type CreateStudentLeadInput = {
  category?: LeadCategory;
  studentName: string;
  phone: string;
  email?: string | null;
  qualification?: string | null;
  preferredCourse?: string | null;
  preferredDestination?: string | null;
  preferredIntake?: string | null;
  budgetRange?: string | null;
  leadSource?: string | null;
  campaign?: string | null;
  landingPage?: string | null;
  utmSource?: string | null;
  utmMedium?: string | null;
  utmCampaign?: string | null;
  utmContent?: string | null;
  internalNotes?: string | null;
  consentGiven?: boolean;
  consentTimestamp?: string;
  isSynthetic?: boolean;
  status?: LeadStage;
};

export async function createOrDeduplicateLead(
  input: CreateStudentLeadInput
): Promise<{
  lead: LeadRecord;
  isDuplicate: boolean;
  storage: "mysql" | "local";
}> {
  const nowIso = new Date().toISOString();
  const tenMinutesAgoMs = Date.now() - 10 * 60 * 1000;
  const db = await ensureCrmTables();

  if (db) {
    // Check recent duplicate in MySQL
    const recent = await db
      .select()
      .from(studentLeads)
      .where(eq(studentLeads.phone, input.phone))
      .orderBy(desc(studentLeads.createdAt))
      .limit(1);

    const existing = recent[0];
    if (existing && new Date(existing.createdAt).getTime() >= tenMinutesAgoMs) {
      const mergedNotes = [existing.internalNotes, input.internalNotes]
        .filter(Boolean)
        .join("\n---\n");
      await db
        .update(studentLeads)
        .set({
          internalNotes: mergedNotes || existing.internalNotes,
          preferredDestination: input.preferredDestination || existing.preferredDestination,
          preferredCourse: input.preferredCourse || existing.preferredCourse,
        })
        .where(eq(studentLeads.id, existing.id));

      await db.insert(leadActivities).values({
        leadId: existing.id,
        referenceNumber: existing.referenceNumber,
        actor: "System",
        action: "Duplicate Enquiry Merged",
        details: `Repeat submission within 10 minutes merged from ${input.leadSource || "Website"}`,
      });

      const refreshed = await db
        .select()
        .from(studentLeads)
        .where(eq(studentLeads.id, existing.id))
        .limit(1);
      return {
        lead: serializeDbLead(refreshed[0] ?? existing),
        isDuplicate: true,
        storage: "mysql",
      };
    }

    const referenceNumber = generateRef("NAW-ENQ");
    const inserted = await db
      .insert(studentLeads)
      .values({
        referenceNumber,
        category: input.category ?? "Student Admissions",
        studentName: input.studentName.slice(0, 255),
        phone: input.phone.slice(0, 30),
        email: input.email ? input.email.slice(0, 255) : null,
        qualification: input.qualification ? input.qualification.slice(0, 120) : null,
        preferredCourse: input.preferredCourse ? input.preferredCourse.slice(0, 255) : null,
        preferredDestination: input.preferredDestination ? input.preferredDestination.slice(0, 120) : null,
        preferredIntake: input.preferredIntake ? input.preferredIntake.slice(0, 60) : null,
        budgetRange: input.budgetRange ? input.budgetRange.slice(0, 100) : null,
        leadSource: input.leadSource ? input.leadSource.slice(0, 120) : "Website",
        campaign: input.campaign ? input.campaign.slice(0, 120) : null,
        landingPage: input.landingPage ? input.landingPage.slice(0, 255) : null,
        utmSource: input.utmSource ? input.utmSource.slice(0, 120) : null,
        utmMedium: input.utmMedium ? input.utmMedium.slice(0, 120) : null,
        utmCampaign: input.utmCampaign ? input.utmCampaign.slice(0, 120) : null,
        utmContent: input.utmContent ? input.utmContent.slice(0, 120) : null,
        status: input.status ?? "New Lead",
        internalNotes: input.internalNotes ?? null,
        consentGiven: input.consentGiven === false ? 0 : 1,
        consentTimestamp: input.consentTimestamp ? new Date(input.consentTimestamp) : new Date(),
        notificationStatus: "pending_retry",
        notificationAttempts: 0,
        isSynthetic: input.isSynthetic ? 1 : 0,
      })
      .$returningId();

    const leadId = inserted[0]?.id ?? 0;
    if (leadId) {
      await db.insert(leadActivities).values({
        leadId,
        referenceNumber,
        actor: "System",
        action: "Lead Created",
        details: `Source: ${input.leadSource || "Website"} | Category: ${input.category || "Student Admissions"}`,
      });
    }

    const rows = await db
      .select()
      .from(studentLeads)
      .where(eq(studentLeads.referenceNumber, referenceNumber))
      .limit(1);
    return {
      lead: serializeDbLead(rows[0]),
      isDuplicate: false,
      storage: "mysql",
    };
  }

  // Local durable JSON store fallback
  const store = readLocalStore();
  const existing = store.leads.find(
    (l) =>
      (l.phone === input.phone ||
        (input.email && l.email && l.email.toLowerCase() === input.email.toLowerCase())) &&
      new Date(l.createdAt).getTime() >= tenMinutesAgoMs
  );

  if (existing) {
    existing.internalNotes = [existing.internalNotes, input.internalNotes]
      .filter(Boolean)
      .join("\n---\n") || null;
    existing.updatedAt = nowIso;
    store.activities.unshift({
      id: store.nextIds.activities++,
      leadId: existing.id,
      referenceNumber: existing.referenceNumber,
      actor: "System",
      action: "Duplicate Enquiry Merged",
      details: `Repeat submission within 10 minutes merged from ${input.leadSource || "Website"}`,
      createdAt: nowIso,
    });
    writeLocalStore(store);
    return { lead: existing, isDuplicate: true, storage: "local" };
  }

  const lead: LeadRecord = {
    id: store.nextIds.leads++,
    referenceNumber: generateRef("NAW-ENQ"),
    category: input.category ?? "Student Admissions",
    studentName: input.studentName.slice(0, 255),
    phone: input.phone.slice(0, 30),
    email: input.email ? input.email.slice(0, 255) : null,
    qualification: input.qualification ?? null,
    preferredCourse: input.preferredCourse ?? null,
    preferredDestination: input.preferredDestination ?? null,
    preferredIntake: input.preferredIntake ?? null,
    budgetRange: input.budgetRange ?? null,
    leadSource: input.leadSource ?? "Website",
    campaign: input.campaign ?? null,
    landingPage: input.landingPage ?? null,
    utmSource: input.utmSource ?? null,
    utmMedium: input.utmMedium ?? null,
    utmCampaign: input.utmCampaign ?? null,
    utmContent: input.utmContent ?? null,
    assignedCounsellor: null,
    status: input.status ?? "New Lead",
    nextFollowUp: null,
    lastContactDate: null,
    internalNotes: input.internalNotes ?? null,
    lostReason: null,
    consentGiven: input.consentGiven === false ? 0 : 1,
    consentTimestamp: input.consentTimestamp || nowIso,
    notificationStatus: "pending_retry",
    notificationAttempts: 0,
    isSynthetic: input.isSynthetic ? 1 : 0,
    createdAt: nowIso,
    updatedAt: nowIso,
  };

  store.leads.unshift(lead);
  store.activities.unshift({
    id: store.nextIds.activities++,
    leadId: lead.id,
    referenceNumber: lead.referenceNumber,
    actor: "System",
    action: "Lead Created",
    details: `Source: ${lead.leadSource} | Category: ${lead.category}`,
    createdAt: nowIso,
  });
  writeLocalStore(store);
  return { lead, isDuplicate: false, storage: "local" };
}

export async function updateLeadNotificationStatus(
  referenceNumber: string,
  status: "sent" | "pending_retry" | "skipped",
  attemptsDelta = 1
): Promise<void> {
  const db = await ensureCrmTables();
  if (db) {
    await db
      .update(studentLeads)
      .set({
        notificationStatus: status,
        notificationAttempts: sql`${studentLeads.notificationAttempts} + ${attemptsDelta}`,
      })
      .where(eq(studentLeads.referenceNumber, referenceNumber));
    return;
  }

  const store = readLocalStore();
  const lead = store.leads.find((l) => l.referenceNumber === referenceNumber);
  if (lead) {
    lead.notificationStatus = status;
    lead.notificationAttempts += attemptsDelta;
    lead.updatedAt = new Date().toISOString();
    writeLocalStore(store);
  }
}

export async function listLeads(filters?: {
  category?: LeadCategory;
  status?: LeadStage;
  assignedCounsellor?: string;
  search?: string;
  includeSynthetic?: boolean;
}): Promise<LeadRecord[]> {
  const db = await ensureCrmTables();
  let rows: LeadRecord[];

  if (db) {
    const dbRows = await db.select().from(studentLeads).orderBy(desc(studentLeads.createdAt));
    rows = dbRows.map(serializeDbLead);
  } else {
    rows = readLocalStore().leads;
  }

  return rows.filter((lead) => {
    if (!filters?.includeSynthetic && lead.isSynthetic === 1) return false;
    if (filters?.category && lead.category !== filters.category) return false;
    if (filters?.status && lead.status !== filters.status) return false;
    if (filters?.assignedCounsellor && lead.assignedCounsellor !== filters.assignedCounsellor) return false;
    if (filters?.search) {
      const q = filters.search.toLowerCase();
      const hay = `${lead.referenceNumber} ${lead.studentName} ${lead.phone} ${lead.email || ""} ${lead.preferredDestination || ""} ${lead.preferredCourse || ""}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

export async function updateLeadDetails(
  id: number,
  updates: {
    status?: LeadStage;
    category?: LeadCategory;
    assignedCounsellor?: string | null;
    nextFollowUp?: string | null;
    lastContactDate?: string | null;
    internalNotes?: string | null;
    lostReason?: string | null;
    actor?: string;
  }
): Promise<LeadRecord | null> {
  const db = await ensureCrmTables();
  const actor = updates.actor || "Admin";
  const nowIso = new Date().toISOString();

  if (db) {
    const existingRows = await db.select().from(studentLeads).where(eq(studentLeads.id, id)).limit(1);
    const existing = existingRows[0];
    if (!existing) return null;

    const patch: Record<string, unknown> = {};
    if (updates.status !== undefined) patch.status = updates.status;
    if (updates.category !== undefined) patch.category = updates.category;
    if (updates.assignedCounsellor !== undefined) patch.assignedCounsellor = updates.assignedCounsellor;
    if (updates.nextFollowUp !== undefined) patch.nextFollowUp = updates.nextFollowUp ? new Date(updates.nextFollowUp) : null;
    if (updates.lastContactDate !== undefined) patch.lastContactDate = updates.lastContactDate ? new Date(updates.lastContactDate) : null;
    if (updates.internalNotes !== undefined) patch.internalNotes = updates.internalNotes;
    if (updates.lostReason !== undefined) patch.lostReason = updates.lostReason;

    await db.update(studentLeads).set(patch).where(eq(studentLeads.id, id));
    await db.insert(leadActivities).values({
      leadId: id,
      referenceNumber: existing.referenceNumber,
      actor,
      action: updates.status ? `Status → ${updates.status}` : "Lead Updated",
      details: [
        updates.assignedCounsellor ? `Assigned: ${updates.assignedCounsellor}` : "",
        updates.lostReason ? `Lost reason: ${updates.lostReason}` : "",
        updates.internalNotes ? `Notes updated` : "",
      ]
        .filter(Boolean)
        .join(" | ") || null,
    });

    const refreshed = await db.select().from(studentLeads).where(eq(studentLeads.id, id)).limit(1);
    return refreshed[0] ? serializeDbLead(refreshed[0]) : null;
  }

  const store = readLocalStore();
  const lead = store.leads.find((l) => l.id === id);
  if (!lead) return null;

  if (updates.status !== undefined) lead.status = updates.status;
  if (updates.category !== undefined) lead.category = updates.category;
  if (updates.assignedCounsellor !== undefined) lead.assignedCounsellor = updates.assignedCounsellor;
  if (updates.nextFollowUp !== undefined) lead.nextFollowUp = updates.nextFollowUp;
  if (updates.lastContactDate !== undefined) lead.lastContactDate = updates.lastContactDate;
  if (updates.internalNotes !== undefined) lead.internalNotes = updates.internalNotes;
  if (updates.lostReason !== undefined) lead.lostReason = updates.lostReason;
  lead.updatedAt = nowIso;

  store.activities.unshift({
    id: store.nextIds.activities++,
    leadId: lead.id,
    referenceNumber: lead.referenceNumber,
    actor,
    action: updates.status ? `Status → ${updates.status}` : "Lead Updated",
    details: [
      updates.assignedCounsellor ? `Assigned: ${updates.assignedCounsellor}` : "",
      updates.lostReason ? `Lost reason: ${updates.lostReason}` : "",
      updates.internalNotes ? `Notes updated` : "",
    ]
      .filter(Boolean)
      .join(" | ") || null,
    createdAt: nowIso,
  });

  writeLocalStore(store);
  return lead;
}

export async function listLeadActivities(referenceNumber?: string): Promise<ActivityRecord[]> {
  const db = await ensureCrmTables();
  if (db) {
    const rows = referenceNumber
      ? await db.select().from(leadActivities).where(eq(leadActivities.referenceNumber, referenceNumber)).orderBy(desc(leadActivities.createdAt))
      : await db.select().from(leadActivities).orderBy(desc(leadActivities.createdAt)).limit(200);
    return rows.map((r) => ({
      ...r,
      createdAt: new Date(r.createdAt).toISOString(),
    }));
  }

  const all = readLocalStore().activities;
  return referenceNumber ? all.filter((a) => a.referenceNumber === referenceNumber) : all.slice(0, 200);
}

// ─── Revenue Records ───────────────────────────────────────────────────────
export async function listRevenueRecords(includeSynthetic = false): Promise<RevenueRecordItem[]> {
  const db = await ensureCrmTables();
  let rows: RevenueRecordItem[];
  if (db) {
    const dbRows = await db.select().from(revenueRecords).orderBy(desc(revenueRecords.createdAt));
    rows = dbRows.map((r) => ({
      id: r.id,
      universityName: r.universityName,
      studentReference: r.studentReference,
      intake: r.intake,
      expectedCommission: Number(r.expectedCommission) || 0,
      currency: r.currency,
      expectedPaymentDate: r.expectedPaymentDate ? new Date(r.expectedPaymentDate).toISOString() : null,
      receivedAmount: Number(r.receivedAmount) || 0,
      receivedDate: r.receivedDate ? new Date(r.receivedDate).toISOString() : null,
      refundsOrClawbacks: Number(r.refundsOrClawbacks) || 0,
      notes: r.notes,
      isSynthetic: r.isSynthetic,
      createdAt: new Date(r.createdAt).toISOString(),
      updatedAt: new Date(r.updatedAt).toISOString(),
    }));
  } else {
    rows = readLocalStore().revenue;
  }
  return includeSynthetic ? rows : rows.filter((r) => r.isSynthetic === 0);
}

export async function createRevenueRecord(input: {
  universityName: string;
  studentReference: string;
  intake: string;
  expectedCommission: number;
  currency: string;
  expectedPaymentDate?: string | null;
  receivedAmount?: number;
  receivedDate?: string | null;
  refundsOrClawbacks?: number;
  notes?: string | null;
  isSynthetic?: boolean;
}): Promise<RevenueRecordItem> {
  const db = await ensureCrmTables();
  const nowIso = new Date().toISOString();

  if (db) {
    const inserted = await db
      .insert(revenueRecords)
      .values({
        universityName: input.universityName,
        studentReference: input.studentReference,
        intake: input.intake,
        expectedCommission: String(input.expectedCommission),
        currency: input.currency || "INR",
        expectedPaymentDate: input.expectedPaymentDate ? new Date(input.expectedPaymentDate) : null,
        receivedAmount: String(input.receivedAmount ?? 0),
        receivedDate: input.receivedDate ? new Date(input.receivedDate) : null,
        refundsOrClawbacks: String(input.refundsOrClawbacks ?? 0),
        notes: input.notes ?? null,
        isSynthetic: input.isSynthetic ? 1 : 0,
      })
      .$returningId();

    const rows = await db.select().from(revenueRecords).where(eq(revenueRecords.id, inserted[0].id)).limit(1);
    const r = rows[0];
    return {
      id: r.id,
      universityName: r.universityName,
      studentReference: r.studentReference,
      intake: r.intake,
      expectedCommission: Number(r.expectedCommission) || 0,
      currency: r.currency,
      expectedPaymentDate: r.expectedPaymentDate ? new Date(r.expectedPaymentDate).toISOString() : null,
      receivedAmount: Number(r.receivedAmount) || 0,
      receivedDate: r.receivedDate ? new Date(r.receivedDate).toISOString() : null,
      refundsOrClawbacks: Number(r.refundsOrClawbacks) || 0,
      notes: r.notes,
      isSynthetic: r.isSynthetic,
      createdAt: new Date(r.createdAt).toISOString(),
      updatedAt: new Date(r.updatedAt).toISOString(),
    };
  }

  const store = readLocalStore();
  const rec: RevenueRecordItem = {
    id: store.nextIds.revenue++,
    universityName: input.universityName,
    studentReference: input.studentReference,
    intake: input.intake,
    expectedCommission: input.expectedCommission,
    currency: input.currency || "INR",
    expectedPaymentDate: input.expectedPaymentDate ?? null,
    receivedAmount: input.receivedAmount ?? 0,
    receivedDate: input.receivedDate ?? null,
    refundsOrClawbacks: input.refundsOrClawbacks ?? 0,
    notes: input.notes ?? null,
    isSynthetic: input.isSynthetic ? 1 : 0,
    createdAt: nowIso,
    updatedAt: nowIso,
  };
  store.revenue.unshift(rec);
  writeLocalStore(store);
  return rec;
}

// ─── Roadshow Registrations ────────────────────────────────────────────────
export async function createRoadshowRegistration(input: {
  registrationType: "college_workshop" | "student_counselling" | "student_event";
  fullName: string;
  phone: string;
  email?: string | null;
  collegeName?: string | null;
  campaignId?: string | null;
  eventId?: string | null;
  registrationSource?: string | null;
  counsellingInterest?: string | null;
  destination?: string | null;
  qualification?: string | null;
  isSynthetic?: boolean;
}): Promise<RoadshowRecordItem> {
  const referenceNumber = generateRef("NAW-RDS");
  const nowIso = new Date().toISOString();
  const db = await ensureCrmTables();

  if (db) {
    const inserted = await db
      .insert(roadshowRegistrations)
      .values({
        referenceNumber,
        registrationType: input.registrationType,
        fullName: input.fullName,
        phone: input.phone,
        email: input.email ?? null,
        collegeName: input.collegeName ?? null,
        campaignId: input.campaignId ?? null,
        eventId: input.eventId ?? null,
        registrationSource: input.registrationSource ?? null,
        counsellingInterest: input.counsellingInterest ?? null,
        destination: input.destination ?? null,
        qualification: input.qualification ?? null,
        isSynthetic: input.isSynthetic ? 1 : 0,
      })
      .$returningId();
    const rows = await db
      .select()
      .from(roadshowRegistrations)
      .where(eq(roadshowRegistrations.id, inserted[0].id))
      .limit(1);
    const r = rows[0];
    return { ...r, createdAt: new Date(r.createdAt).toISOString() };
  }

  const store = readLocalStore();
  const item: RoadshowRecordItem = {
    id: store.nextIds.roadshow++,
    referenceNumber,
    registrationType: input.registrationType,
    fullName: input.fullName,
    phone: input.phone,
    email: input.email ?? null,
    collegeName: input.collegeName ?? null,
    campaignId: input.campaignId ?? null,
    eventId: input.eventId ?? null,
    registrationSource: input.registrationSource ?? null,
    counsellingInterest: input.counsellingInterest ?? null,
    destination: input.destination ?? null,
    qualification: input.qualification ?? null,
    isSynthetic: input.isSynthetic ? 1 : 0,
    createdAt: nowIso,
  };
  store.roadshow.unshift(item);
  writeLocalStore(store);
  return item;
}

export async function listRoadshowRegistrations(includeSynthetic = false): Promise<RoadshowRecordItem[]> {
  const db = await ensureCrmTables();
  let rows: RoadshowRecordItem[];
  if (db) {
    const dbRows = await db.select().from(roadshowRegistrations).orderBy(desc(roadshowRegistrations.createdAt));
    rows = dbRows.map((r) => ({ ...r, createdAt: new Date(r.createdAt).toISOString() }));
  } else {
    rows = readLocalStore().roadshow;
  }
  return includeSynthetic ? rows : rows.filter((r) => r.isSynthetic === 0);
}

// ─── Business Targets ──────────────────────────────────────────────────────
export function getBusinessTargets(): BusinessTargets {
  return readLocalStore().targets;
}

export function updateBusinessTargets(partial: Partial<BusinessTargets>): BusinessTargets {
  const store = readLocalStore();
  store.targets = { ...store.targets, ...partial };
  writeLocalStore(store);
  return store.targets;
}

function serializeDbLead(row: typeof studentLeads.$inferSelect): LeadRecord {
  return {
    ...row,
    nextFollowUp: row.nextFollowUp ? new Date(row.nextFollowUp).toISOString() : null,
    lastContactDate: row.lastContactDate ? new Date(row.lastContactDate).toISOString() : null,
    consentTimestamp: new Date(row.consentTimestamp).toISOString(),
    createdAt: new Date(row.createdAt).toISOString(),
    updatedAt: new Date(row.updatedAt).toISOString(),
  };
}
