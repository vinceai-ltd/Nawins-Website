import { int, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";
import { relations } from "drizzle-orm";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

export const universities = mysqlTable("universities", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  location: varchar("location", { length: 255 }).notNull(),
  description: text("description"),
  imageUrl: varchar("imageUrl", { length: 500 }),
  ranking: int("ranking"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type University = typeof universities.$inferSelect;
export type InsertUniversity = typeof universities.$inferInsert;

export const courses = mysqlTable("courses", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  category: varchar("category", { length: 100 }).notNull(),
  description: text("description"),
  universityId: int("universityId"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Course = typeof courses.$inferSelect;
export type InsertCourse = typeof courses.$inferInsert;

export const inquiries = mysqlTable("inquiries", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 255 }).notNull(),
  phone: varchar("phone", { length: 20 }),
  preferredCourse: varchar("preferredCourse", { length: 255 }),
  message: text("message"),
  intakeYear: int("intakeYear"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Inquiry = typeof inquiries.$inferSelect;
export type InsertInquiry = typeof inquiries.$inferInsert;

export const testimonials = mysqlTable("testimonials", {
  id: int("id").autoincrement().primaryKey(),
  studentName: varchar("studentName", { length: 255 }).notNull(),
  testimonialText: text("testimonialText").notNull(),
  rating: int("rating"),
  imageUrl: varchar("imageUrl", { length: 500 }),
  universityName: varchar("universityName", { length: 255 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Testimonial = typeof testimonials.$inferSelect;
export type InsertTestimonial = typeof testimonials.$inferInsert;

export const tasks = mysqlTable("tasks", {
  id: int("id").autoincrement().primaryKey(),
  title: varchar("title", { length: 180 }).notNull(),
  description: text("description"),
  status: mysqlEnum("status", ["pending", "in_progress", "completed"])
    .default("pending")
    .notNull(),
  completedAt: timestamp("completedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Task = typeof tasks.$inferSelect;
export type InsertTask = typeof tasks.$inferInsert;

export const newsletterSubscribers = mysqlTable("newsletter_subscribers", {
  id: int("id").autoincrement().primaryKey(),
  email: varchar("email", { length: 255 }).notNull(),
  name: varchar("name", { length: 255 }),
  interests: varchar("interests", { length: 255 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type NewsletterSubscriber = typeof newsletterSubscribers.$inferSelect;
export type InsertNewsletterSubscriber = typeof newsletterSubscribers.$inferInsert;

export const jobApplications = mysqlTable("job_applications", {
  id: int("id").autoincrement().primaryKey(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  fullName: varchar("fullName", { length: 255 }).notNull(),
  email: varchar("email", { length: 255 }).notNull(),
  phone: varchar("phone", { length: 20 }),
  city: varchar("city", { length: 255 }),
  experience: varchar("experience", { length: 100 }),
  position: varchar("position", { length: 255 }).notNull(),
  resumeFile: varchar("resumeFile", { length: 500 }),
  coverLetter: text("coverLetter"),
  status: mysqlEnum("status", ["New", "Reviewing", "Interview Scheduled", "Selected", "Rejected"])
    .default("New")
    .notNull(),
});

export type JobApplication = typeof jobApplications.$inferSelect;
export type InsertJobApplication = typeof jobApplications.$inferInsert;

// Relations
export const universitiesRelations = relations(universities, ({ many }) => ({
  courses: many(courses),
}));

export const coursesRelations = relations(courses, ({ one }) => ({
  university: one(universities, {
    fields: [courses.universityId],
    references: [universities.id],
  }),
}));
export const blogs = mysqlTable("blogs", {
  id: int("id").autoincrement().primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  excerpt: text("excerpt"),
  content: text("content"),
  category: varchar("category", { length: 100 }).default("General"),
  author: varchar("author", { length: 255 }).default("Nawins Education"),
  readTime: varchar("readTime", { length: 50 }).default("5 min read"),
  featured: int("featured").default(0),
  published: int("published").default(1),
  imageUrl: varchar("imageUrl", { length: 500 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Blog = typeof blogs.$inferSelect;
export type InsertBlog = typeof blogs.$inferInsert;

export const consultations = mysqlTable("consultations", {
  id: int("id").autoincrement().primaryKey(),
  studentName: varchar("studentName", { length: 255 }).notNull(),
  email: varchar("email", { length: 255 }).notNull(),
  phone: varchar("phone", { length: 20 }),
  destination: varchar("destination", { length: 100 }),
  qualification: varchar("qualification", { length: 100 }),
  ieltsScore: varchar("ieltsScore", { length: 20 }),
  budget: varchar("budget", { length: 100 }),
  intake: varchar("intake", { length: 50 }),
  status: mysqlEnum("status", ["pending","confirmed","completed","cancelled"]).default("pending"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Consultation = typeof consultations.$inferSelect;
export type InsertConsultation = typeof consultations.$inferInsert;

// ─── Admin-editable site content ──────────────────────────────────────────

// Generic key/value store for small, frequently-changed numbers and text:
// visa success %, students guided, partner count, contact phone/email/address.
export const siteSettings = mysqlTable("site_settings", {
  id: int("id").autoincrement().primaryKey(),
  settingKey: varchar("settingKey", { length: 100 }).notNull().unique(),
  settingValue: text("settingValue"),
  label: varchar("label", { length: 255 }),
  category: varchar("category", { length: 100 }).default("general"),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type SiteSetting = typeof siteSettings.$inferSelect;
export type InsertSiteSetting = typeof siteSettings.$inferInsert;

export const faqs = mysqlTable("faqs", {
  id: int("id").autoincrement().primaryKey(),
  question: varchar("question", { length: 500 }).notNull(),
  answer: text("answer").notNull(),
  category: varchar("category", { length: 100 }).default("General"),
  sortOrder: int("sortOrder").default(0),
  published: int("published").default(1),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Faq = typeof faqs.$inferSelect;
export type InsertFaq = typeof faqs.$inferInsert;

// Partner universities shown in the PartnersWall logo strip — distinct from
// the global `universities` rankings table used on the Universities page.
export const partnerUniversities = mysqlTable("partner_universities", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  domain: varchar("domain", { length: 255 }),
  sortOrder: int("sortOrder").default(0),
  published: int("published").default(1),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type PartnerUniversity = typeof partnerUniversities.$inferSelect;
export type InsertPartnerUniversity = typeof partnerUniversities.$inferInsert;

// Secondary study destinations shown on the homepage and Destinations page.
export const destinations = mysqlTable("destinations", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 100 }).notNull(),
  flag: varchar("flag", { length: 10 }),
  tag: varchar("tag", { length: 100 }),
  universityCount: varchar("universityCount", { length: 20 }),
  programs: text("programs"), // comma-separated
  imageUrl: varchar("imageUrl", { length: 500 }),
  href: varchar("href", { length: 255 }),
  isPrimary: int("isPrimary").default(0),
  sortOrder: int("sortOrder").default(0),
  published: int("published").default(1),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Destination = typeof destinations.$inferSelect;
export type InsertDestination = typeof destinations.$inferInsert;

// Auto-fetched industry news (e.g. The PIE News RSS) — headline + short
// excerpt + outbound link only, never full article text, to respect the
// source's copyright. Refreshed on a schedule by the server.
export const newsArticles = mysqlTable("news_articles", {
  id: int("id").autoincrement().primaryKey(),
  title: varchar("title", { length: 500 }).notNull(),
  excerpt: text("excerpt"),
  sourceUrl: varchar("sourceUrl", { length: 1000 }).notNull(),
  sourceName: varchar("sourceName", { length: 100 }).default("The PIE News"),
  imageUrl: varchar("imageUrl", { length: 500 }),
  publishedAt: timestamp("publishedAt"),
  fetchedAt: timestamp("fetchedAt").defaultNow().notNull(),
});

export type NewsArticle = typeof newsArticles.$inferSelect;
export type InsertNewsArticle = typeof newsArticles.$inferInsert;

// ─── B2B Partner Agencies ──────────────────────────────────────────────────
export const agencies = mysqlTable("agencies", {
  id: int("id").autoincrement().primaryKey(),
  agencyCode: varchar("agencyCode", { length: 30 }).notNull().unique(), // e.g. NAW-AGN-001
  agencyName: varchar("agencyName", { length: 255 }).notNull(),
  contactPerson: varchar("contactPerson", { length: 255 }).notNull(),
  email: varchar("email", { length: 255 }).notNull(),
  phone: varchar("phone", { length: 30 }).notNull(),
  city: varchar("city", { length: 100 }),
  commissionRate: varchar("commissionRate", { length: 20 }).default("15.00"), // e.g. "15%"
  status: mysqlEnum("status", ["active", "pending", "suspended"]).default("active").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Agency = typeof agencies.$inferSelect;
export type InsertAgency = typeof agencies.$inferInsert;

// ─── B2C Students ──────────────────────────────────────────────────────────
export const students = mysqlTable("students", {
  id: int("id").autoincrement().primaryKey(),
  studentCode: varchar("studentCode", { length: 30 }).notNull().unique(), // e.g. NAW-STU-2026-0001
  fullName: varchar("fullName", { length: 255 }).notNull(),
  email: varchar("email", { length: 255 }).notNull(),
  phone: varchar("phone", { length: 30 }).notNull(),
  passportNumber: varchar("passportNumber", { length: 50 }),
  destinationCountry: varchar("destinationCountry", { length: 100 }).default("UK"),
  targetUniversity: varchar("targetUniversity", { length: 255 }),
  targetProgram: varchar("targetProgram", { length: 255 }),
  targetIntake: varchar("targetIntake", { length: 50 }).default("Sep 2026"),
  agencyId: int("agencyId"), // Foreign key ID if referred by partner
  agencyCode: varchar("agencyCode", { length: 30 }), // e.g. NAW-AGN-001
  currentStage: mysqlEnum("currentStage", [
    "lead",
    "counselling",
    "documents_pending",
    "applied",
    "conditional_offer",
    "unconditional_offer",
    "cas_issued",
    "visa_approved",
    "enrolled",
  ]).default("lead").notNull(),
  counsellorNotes: text("counsellorNotes"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Student = typeof students.$inferSelect;
export type InsertStudent = typeof students.$inferInsert;

// ─── Student Document Vault ────────────────────────────────────────────────
export const studentDocuments = mysqlTable("student_documents", {
  id: int("id").autoincrement().primaryKey(),
  studentId: int("studentId").notNull(),
  studentCode: varchar("studentCode", { length: 30 }).notNull(),
  documentType: varchar("documentType", { length: 100 }).notNull(), // e.g. passport, transcript, ielts, offer_letter
  fileName: varchar("fileName", { length: 255 }).notNull(),
  fileUrl: varchar("fileUrl", { length: 500 }).notNull(),
  status: mysqlEnum("status", ["pending_review", "verified", "rejected"]).default("pending_review").notNull(),
  uploadedAt: timestamp("uploadedAt").defaultNow().notNull(),
});

export type StudentDocument = typeof studentDocuments.$inferSelect;
export type InsertStudentDocument = typeof studentDocuments.$inferInsert;

// ─── Admissions CRM: Student Leads & Activity Timeline ───────────────────
export const studentLeads = mysqlTable("student_leads", {
  id: int("id").autoincrement().primaryKey(),
  referenceNumber: varchar("referenceNumber", { length: 40 }).notNull().unique(),
  category: mysqlEnum("category", [
    "Student Admissions",
    "College Collaboration",
    "University Partnership",
    "Business Proposal",
    "Careers",
    "General Support",
    "Spam",
  ]).default("Student Admissions").notNull(),
  studentName: varchar("studentName", { length: 255 }).notNull(),
  phone: varchar("phone", { length: 30 }).notNull(),
  email: varchar("email", { length: 255 }),
  qualification: varchar("qualification", { length: 120 }),
  preferredCourse: varchar("preferredCourse", { length: 255 }),
  preferredDestination: varchar("preferredDestination", { length: 120 }),
  preferredIntake: varchar("preferredIntake", { length: 60 }),
  budgetRange: varchar("budgetRange", { length: 100 }),
  leadSource: varchar("leadSource", { length: 120 }).default("Website"),
  campaign: varchar("campaign", { length: 120 }),
  landingPage: varchar("landingPage", { length: 255 }),
  utmSource: varchar("utmSource", { length: 120 }),
  utmMedium: varchar("utmMedium", { length: 120 }),
  utmCampaign: varchar("utmCampaign", { length: 120 }),
  utmContent: varchar("utmContent", { length: 120 }),
  assignedCounsellor: varchar("assignedCounsellor", { length: 120 }),
  status: mysqlEnum("status", [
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
  ]).default("New Lead").notNull(),
  nextFollowUp: timestamp("nextFollowUp"),
  lastContactDate: timestamp("lastContactDate"),
  internalNotes: text("internalNotes"),
  lostReason: varchar("lostReason", { length: 255 }),
  consentGiven: int("consentGiven").default(1).notNull(),
  consentTimestamp: timestamp("consentTimestamp").defaultNow().notNull(),
  notificationStatus: mysqlEnum("notificationStatus", ["sent", "pending_retry", "skipped"]).default("pending_retry").notNull(),
  notificationAttempts: int("notificationAttempts").default(0).notNull(),
  isSynthetic: int("isSynthetic").default(0).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type StudentLead = typeof studentLeads.$inferSelect;
export type InsertStudentLead = typeof studentLeads.$inferInsert;

export const leadActivities = mysqlTable("lead_activities", {
  id: int("id").autoincrement().primaryKey(),
  leadId: int("leadId").notNull(),
  referenceNumber: varchar("referenceNumber", { length: 40 }).notNull(),
  actor: varchar("actor", { length: 120 }).default("System").notNull(),
  action: varchar("action", { length: 120 }).notNull(),
  details: text("details"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type LeadActivity = typeof leadActivities.$inferSelect;
export type InsertLeadActivity = typeof leadActivities.$inferInsert;

// ─── CEO Revenue Tracking ────────────────────────────────────────────────
export const revenueRecords = mysqlTable("revenue_records", {
  id: int("id").autoincrement().primaryKey(),
  universityName: varchar("universityName", { length: 255 }).notNull(),
  studentReference: varchar("studentReference", { length: 40 }).notNull(),
  intake: varchar("intake", { length: 60 }).notNull(),
  expectedCommission: varchar("expectedCommission", { length: 40 }).default("0").notNull(),
  currency: varchar("currency", { length: 10 }).default("INR").notNull(),
  expectedPaymentDate: timestamp("expectedPaymentDate"),
  receivedAmount: varchar("receivedAmount", { length: 40 }).default("0").notNull(),
  receivedDate: timestamp("receivedDate"),
  refundsOrClawbacks: varchar("refundsOrClawbacks", { length: 40 }).default("0").notNull(),
  notes: text("notes"),
  isSynthetic: int("isSynthetic").default(0).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type RevenueRecord = typeof revenueRecords.$inferSelect;
export type InsertRevenueRecord = typeof revenueRecords.$inferInsert;

// ─── College Connect & Roadshow 2027 ─────────────────────────────────────
export const roadshowRegistrations = mysqlTable("roadshow_registrations", {
  id: int("id").autoincrement().primaryKey(),
  referenceNumber: varchar("referenceNumber", { length: 40 }).notNull().unique(),
  registrationType: mysqlEnum("registrationType", [
    "college_workshop",
    "student_counselling",
    "student_event",
  ]).notNull(),
  fullName: varchar("fullName", { length: 255 }).notNull(),
  phone: varchar("phone", { length: 30 }).notNull(),
  email: varchar("email", { length: 255 }),
  collegeName: varchar("collegeName", { length: 255 }),
  campaignId: varchar("campaignId", { length: 120 }),
  eventId: varchar("eventId", { length: 120 }),
  registrationSource: varchar("registrationSource", { length: 120 }),
  counsellingInterest: varchar("counsellingInterest", { length: 255 }),
  destination: varchar("destination", { length: 120 }),
  qualification: varchar("qualification", { length: 120 }),
  isSynthetic: int("isSynthetic").default(0).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type RoadshowRegistration = typeof roadshowRegistrations.$inferSelect;
export type InsertRoadshowRegistration = typeof roadshowRegistrations.$inferInsert;

