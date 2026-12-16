import { integer, jsonb, pgTable, text, timestamp, varchar } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = pgTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: integer("id").generatedByDefaultAsIdentity().primaryKey(),
  /** OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: text("role", { enum: ["user", "admin"] }).default("user").notNull(),
  createdAt: timestamp("createdAt", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updatedAt", { withTimezone: true }).defaultNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn", { withTimezone: true }).defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

export const universities = pgTable("universities", {
  id: integer("id").generatedByDefaultAsIdentity().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  location: varchar("location", { length: 255 }).notNull(),
  description: text("description"),
  imageUrl: varchar("imageUrl", { length: 500 }),
  ranking: integer("ranking"),
  createdAt: timestamp("createdAt", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updatedAt", { withTimezone: true }).defaultNow().notNull(),
});

export type University = typeof universities.$inferSelect;
export type InsertUniversity = typeof universities.$inferInsert;

export const courses = pgTable("courses", {
  id: integer("id").generatedByDefaultAsIdentity().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  category: varchar("category", { length: 100 }).notNull(),
  description: text("description"),
  universityId: integer("universityId").references(() => universities.id),
  createdAt: timestamp("createdAt", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updatedAt", { withTimezone: true }).defaultNow().notNull(),
});

export type Course = typeof courses.$inferSelect;
export type InsertCourse = typeof courses.$inferInsert;

export const inquiries = pgTable("inquiries", {
  nawins_inquiry_id: varchar("nawins_inquiry_id", { length: 64 }).unique(),
  submission: jsonb("submission"),
  delivery: jsonb("delivery"),
  id: integer("id").generatedByDefaultAsIdentity().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 255 }),
  phone: varchar("phone", { length: 20 }),
  preferredCourse: varchar("preferredCourse", { length: 255 }),
  message: text("message"),
  intakeYear: integer("intakeYear"),
  createdAt: timestamp("createdAt", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updatedAt", { withTimezone: true }).defaultNow().notNull(),
});

export type Inquiry = typeof inquiries.$inferSelect;
export type InsertInquiry = typeof inquiries.$inferInsert;

export const testimonials = pgTable("testimonials", {
  id: integer("id").generatedByDefaultAsIdentity().primaryKey(),
  studentName: varchar("studentName", { length: 255 }).notNull(),
  testimonialText: text("testimonialText").notNull(),
  rating: integer("rating"),
  imageUrl: varchar("imageUrl", { length: 500 }),
  universityName: varchar("universityName", { length: 255 }),
  createdAt: timestamp("createdAt", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updatedAt", { withTimezone: true }).defaultNow().notNull(),
});

export type Testimonial = typeof testimonials.$inferSelect;
export type InsertTestimonial = typeof testimonials.$inferInsert;

export const tasks = pgTable("tasks", {
  id: integer("id").generatedByDefaultAsIdentity().primaryKey(),
  title: varchar("title", { length: 180 }).notNull(),
  description: text("description"),
  status: text("status", { enum: ["pending", "in_progress", "completed"] })
    .default("pending")
    .notNull(),
  completedAt: timestamp("completedAt", { withTimezone: true }),
  createdAt: timestamp("createdAt", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updatedAt", { withTimezone: true }).defaultNow().notNull(),
});

export type Task = typeof tasks.$inferSelect;
export type InsertTask = typeof tasks.$inferInsert;

export const newsletterSubscribers = pgTable("newsletter_subscribers", {
  id: integer("id").generatedByDefaultAsIdentity().primaryKey(),
  email: varchar("email", { length: 255 }).notNull(),
  name: varchar("name", { length: 255 }),
  interests: varchar("interests", { length: 255 }),
  createdAt: timestamp("createdAt", { withTimezone: true }).defaultNow().notNull(),
});

export type NewsletterSubscriber = typeof newsletterSubscribers.$inferSelect;
export type InsertNewsletterSubscriber = typeof newsletterSubscribers.$inferInsert;

export const jobApplications = pgTable("job_applications", {
  id: integer("id").generatedByDefaultAsIdentity().primaryKey(),
  createdAt: timestamp("createdAt", { withTimezone: true }).defaultNow().notNull(),
  fullName: varchar("fullName", { length: 255 }).notNull(),
  email: varchar("email", { length: 255 }).notNull(),
  phone: varchar("phone", { length: 20 }),
  city: varchar("city", { length: 255 }),
  experience: varchar("experience", { length: 100 }),
  position: varchar("position", { length: 255 }).notNull(),
  resumeFile: varchar("resumeFile", { length: 500 }),
  coverLetter: text("coverLetter"),
  status: text("status", { enum: ["New", "Reviewing", "Interview Scheduled", "Selected", "Rejected"] })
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
export const blogs = pgTable("blogs", {
  id: integer("id").generatedByDefaultAsIdentity().primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  excerpt: text("excerpt"),
  content: text("content"),
  category: varchar("category", { length: 100 }).default("General"),
  author: varchar("author", { length: 255 }).default("Nawins Education"),
  readTime: varchar("readTime", { length: 50 }).default("5 min read"),
  featured: integer("featured").default(0),
  published: integer("published").default(1),
  imageUrl: varchar("imageUrl", { length: 500 }),
  createdAt: timestamp("createdAt", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updatedAt", { withTimezone: true }).defaultNow().notNull(),
});

export type Blog = typeof blogs.$inferSelect;
export type InsertBlog = typeof blogs.$inferInsert;

export const consultations = pgTable("consultations", {
  id: integer("id").generatedByDefaultAsIdentity().primaryKey(),
  studentName: varchar("studentName", { length: 255 }).notNull(),
  email: varchar("email", { length: 255 }).notNull(),
  phone: varchar("phone", { length: 20 }),
  destination: varchar("destination", { length: 100 }),
  qualification: varchar("qualification", { length: 100 }),
  ieltsScore: varchar("ieltsScore", { length: 20 }),
  budget: varchar("budget", { length: 100 }),
  intake: varchar("intake", { length: 50 }),
  status: text("status", { enum: ["pending","confirmed","completed","cancelled"] }).default("pending"),
  createdAt: timestamp("createdAt", { withTimezone: true }).defaultNow().notNull(),
});

export type Consultation = typeof consultations.$inferSelect;
export type InsertConsultation = typeof consultations.$inferInsert;

// ─── Admin-editable site content ──────────────────────────────────────────

// Generic key/value store for small, frequently-changed numbers and text:
// visa success %, students guided, partner count, contact phone/email/address.
export const siteSettings = pgTable("site_settings", {
  id: integer("id").generatedByDefaultAsIdentity().primaryKey(),
  settingKey: varchar("settingKey", { length: 100 }).notNull().unique(),
  settingValue: text("settingValue"),
  label: varchar("label", { length: 255 }),
  category: varchar("category", { length: 100 }).default("general"),
  updatedAt: timestamp("updatedAt", { withTimezone: true }).defaultNow().notNull(),
});

export type SiteSetting = typeof siteSettings.$inferSelect;
export type InsertSiteSetting = typeof siteSettings.$inferInsert;

export const faqs = pgTable("faqs", {
  id: integer("id").generatedByDefaultAsIdentity().primaryKey(),
  question: varchar("question", { length: 500 }).notNull(),
  answer: text("answer").notNull(),
  category: varchar("category", { length: 100 }).default("General"),
  sortOrder: integer("sortOrder").default(0),
  published: integer("published").default(1),
  createdAt: timestamp("createdAt", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updatedAt", { withTimezone: true }).defaultNow().notNull(),
});

export type Faq = typeof faqs.$inferSelect;
export type InsertFaq = typeof faqs.$inferInsert;

// Partner universities shown in the PartnersWall logo strip — distinct from
// the global `universities` rankings table used on the Universities page.
export const partnerUniversities = pgTable("partner_universities", {
  id: integer("id").generatedByDefaultAsIdentity().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  domain: varchar("domain", { length: 255 }),
  sortOrder: integer("sortOrder").default(0),
  published: integer("published").default(1),
  createdAt: timestamp("createdAt", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updatedAt", { withTimezone: true }).defaultNow().notNull(),
});

export type PartnerUniversity = typeof partnerUniversities.$inferSelect;
export type InsertPartnerUniversity = typeof partnerUniversities.$inferInsert;

// Secondary study destinations shown on the homepage and Destinations page.
export const destinations = pgTable("destinations", {
  id: integer("id").generatedByDefaultAsIdentity().primaryKey(),
  name: varchar("name", { length: 100 }).notNull(),
  flag: varchar("flag", { length: 10 }),
  tag: varchar("tag", { length: 100 }),
  universityCount: varchar("universityCount", { length: 20 }),
  programs: text("programs"), // comma-separated
  imageUrl: varchar("imageUrl", { length: 500 }),
  href: varchar("href", { length: 255 }),
  isPrimary: integer("isPrimary").default(0),
  sortOrder: integer("sortOrder").default(0),
  published: integer("published").default(1),
  createdAt: timestamp("createdAt", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updatedAt", { withTimezone: true }).defaultNow().notNull(),
});

export type Destination = typeof destinations.$inferSelect;
export type InsertDestination = typeof destinations.$inferInsert;

// Auto-fetched industry news (e.g. The PIE News RSS) — headline + short
// excerpt + outbound link only, never full article text, to respect the
// source's copyright. Refreshed on a schedule by the server.
export const newsArticles = pgTable("news_articles", {
  id: integer("id").generatedByDefaultAsIdentity().primaryKey(),
  title: varchar("title", { length: 500 }).notNull(),
  excerpt: text("excerpt"),
  sourceUrl: varchar("sourceUrl", { length: 1000 }).notNull(),
  sourceName: varchar("sourceName", { length: 100 }).default("The PIE News"),
  imageUrl: varchar("imageUrl", { length: 500 }),
  publishedAt: timestamp("publishedAt", { withTimezone: true }),
  fetchedAt: timestamp("fetchedAt", { withTimezone: true }).defaultNow().notNull(),
});

export type NewsArticle = typeof newsArticles.$inferSelect;
export type InsertNewsArticle = typeof newsArticles.$inferInsert;

// ─── B2B Partner Agencies ──────────────────────────────────────────────────
export const agencies = pgTable("agencies", {
  id: integer("id").generatedByDefaultAsIdentity().primaryKey(),
  agencyCode: varchar("agencyCode", { length: 30 }).notNull().unique(), // e.g. NAW-AGN-001
  agencyName: varchar("agencyName", { length: 255 }).notNull(),
  contactPerson: varchar("contactPerson", { length: 255 }).notNull(),
  email: varchar("email", { length: 255 }).notNull(),
  phone: varchar("phone", { length: 30 }).notNull(),
  city: varchar("city", { length: 100 }),
  commissionRate: varchar("commissionRate", { length: 20 }).default("15.00"), // e.g. "15%"
  status: text("status", { enum: ["active", "pending", "suspended"] }).default("active").notNull(),
  createdAt: timestamp("createdAt", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updatedAt", { withTimezone: true }).defaultNow().notNull(),
});

export type Agency = typeof agencies.$inferSelect;
export type InsertAgency = typeof agencies.$inferInsert;

// ─── B2C Students ──────────────────────────────────────────────────────────
export const students = pgTable("students", {
  id: integer("id").generatedByDefaultAsIdentity().primaryKey(),
  studentCode: varchar("studentCode", { length: 30 }).notNull().unique(), // e.g. NAW-STU-2026-0001
  fullName: varchar("fullName", { length: 255 }).notNull(),
  email: varchar("email", { length: 255 }).notNull(),
  phone: varchar("phone", { length: 30 }).notNull(),
  passportNumber: varchar("passportNumber", { length: 50 }),
  destinationCountry: varchar("destinationCountry", { length: 100 }).default("UK"),
  targetUniversity: varchar("targetUniversity", { length: 255 }),
  targetProgram: varchar("targetProgram", { length: 255 }),
  targetIntake: varchar("targetIntake", { length: 50 }).default("Sep 2026"),
  agencyId: integer("agencyId").references(() => agencies.id), // Foreign key ID if referred by partner
  agencyCode: varchar("agencyCode", { length: 30 }), // e.g. NAW-AGN-001
  currentStage: text("currentStage", { enum: [
    "lead",
    "counselling",
    "documents_pending",
    "applied",
    "conditional_offer",
    "unconditional_offer",
    "cas_issued",
    "visa_approved",
    "enrolled",
  ] }).default("lead").notNull(),
  counsellorNotes: text("counsellorNotes"),
  createdAt: timestamp("createdAt", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updatedAt", { withTimezone: true }).defaultNow().notNull(),
});

export type Student = typeof students.$inferSelect;
export type InsertStudent = typeof students.$inferInsert;

// ─── Student Document Vault ────────────────────────────────────────────────
export const studentDocuments = pgTable("student_documents", {
  id: integer("id").generatedByDefaultAsIdentity().primaryKey(),
  studentId: integer("studentId").notNull().references(() => students.id),
  studentCode: varchar("studentCode", { length: 30 }).notNull(),
  documentType: varchar("documentType", { length: 100 }).notNull(), // e.g. passport, transcript, ielts, offer_letter
  fileName: varchar("fileName", { length: 255 }).notNull(),
  fileUrl: varchar("fileUrl", { length: 500 }).notNull(),
  status: text("status", { enum: ["pending_review", "verified", "rejected"] }).default("pending_review").notNull(),
  uploadedAt: timestamp("uploadedAt", { withTimezone: true }).defaultNow().notNull(),
});

export type StudentDocument = typeof studentDocuments.$inferSelect;
export type InsertStudentDocument = typeof studentDocuments.$inferInsert;
