import { desc, eq, asc, sql, like } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import {
  InsertInquiry,
  InsertTask,
  InsertUser,
  InsertBlog,
  InsertSiteSetting,
  InsertFaq,
  InsertPartnerUniversity,
  InsertDestination,
  InsertNewsArticle,
  InsertAgency,
  InsertStudent,
  InsertStudentDocument,
  Agency,
  Student,
  StudentDocument,
  Task,
  blogs,
  siteSettings,
  faqs,
  partnerUniversities,
  destinations,
  newsArticles,
  courses,
  inquiries,
  jobApplications,
  newsletterSubscribers,
  tasks,
  testimonials,
  universities,
  users,
  agencies,
  students,
  studentDocuments,
} from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;
let _tablesInitialized = false;

async function ensureClientTables(database: NonNullable<typeof _db>) {
  if (_tablesInitialized) return;
  _tablesInitialized = true;
  try {
    await database.execute(sql`
      CREATE TABLE IF NOT EXISTS agencies (
        id int AUTO_INCREMENT NOT NULL,
        agencyCode varchar(30) NOT NULL,
        agencyName varchar(255) NOT NULL,
        contactPerson varchar(255) NOT NULL,
        email varchar(255) NOT NULL,
        phone varchar(30) NOT NULL,
        city varchar(100),
        commissionRate varchar(20) DEFAULT '15.00',
        status enum('active','pending','suspended') NOT NULL DEFAULT 'active',
        createdAt timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updatedAt timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        PRIMARY KEY (id),
        UNIQUE KEY agencies_agencyCode_unique (agencyCode)
      );
    `);
    await database.execute(sql`
      CREATE TABLE IF NOT EXISTS students (
        id int AUTO_INCREMENT NOT NULL,
        studentCode varchar(30) NOT NULL,
        fullName varchar(255) NOT NULL,
        email varchar(255) NOT NULL,
        phone varchar(30) NOT NULL,
        passportNumber varchar(50),
        destinationCountry varchar(100) DEFAULT 'UK',
        targetUniversity varchar(255),
        targetProgram varchar(255),
        targetIntake varchar(50) DEFAULT 'Sep 2026',
        agencyId int,
        agencyCode varchar(30),
        currentStage enum('lead','counselling','documents_pending','applied','conditional_offer','unconditional_offer','cas_issued','visa_approved','enrolled') NOT NULL DEFAULT 'lead',
        counsellorNotes text,
        createdAt timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updatedAt timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        PRIMARY KEY (id),
        UNIQUE KEY students_studentCode_unique (studentCode)
      );
    `);
    await database.execute(sql`
      CREATE TABLE IF NOT EXISTS student_documents (
        id int AUTO_INCREMENT NOT NULL,
        studentId int NOT NULL,
        studentCode varchar(30) NOT NULL,
        documentType varchar(100) NOT NULL,
        fileName varchar(255) NOT NULL,
        fileUrl varchar(500) NOT NULL,
        status enum('pending_review','verified','rejected') NOT NULL DEFAULT 'pending_review',
        uploadedAt timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY (id)
      );
    `);
  } catch (e) {
    console.warn("[Database] ensureClientTables warning:", e);
  }
}

function isDatabaseConfigured(): boolean {
  const url = process.env.DATABASE_URL?.trim() || "";
  if (!url) return false;
  if (url.includes("user:password@localhost") || url.includes("your-db")) return false;
  return true;
}

// Lazily create the drizzle instance so the site runs cleanly with no DB (Gmail + HubSpot mode).
export async function getDb() {
  if (!_db && isDatabaseConfigured()) {
    try {
      _db = drizzle(process.env.DATABASE_URL!);
      await ensureClientTables(_db);
    } catch (error) {
      console.warn("[Database] Not reachable — continuing in No-DB mode");
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

export async function getUniversities() {
  const db = await getDb();
  if (!db) return [];
  try {
    const result = await db.select().from(universities);
    return result;
  } catch (error) {
    console.error("[Database] Failed to get universities:", error);
    return [];
  }
}

export async function getUniversityById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  try {
    const result = await db.select().from(universities).where(eq(universities.id, id)).limit(1);
    return result.length > 0 ? result[0] : undefined;
  } catch (error) {
    console.error("[Database] Failed to get university:", error);
    return undefined;
  }
}

export async function getCourses() {
  const db = await getDb();
  if (!db) return [];
  try {
    const result = await db.select().from(courses);
    return result;
  } catch (error) {
    console.error("[Database] Failed to get courses:", error);
    return [];
  }
}

export async function createInquiry(data: InsertInquiry) {
  const db = await getDb();
  if (!db) return null;

  try {
    const inserted = await db
      .insert(inquiries)
      .values({
        name: data.name.slice(0, 255),
        email: data.email.slice(0, 255),
        phone: data.phone ? data.phone.slice(0, 20) : null,
        preferredCourse: data.preferredCourse ? data.preferredCourse.slice(0, 255) : null,
        message: data.message ?? null,
        intakeYear: data.intakeYear ?? null,
      })
      .$returningId();
    return inserted[0]?.id ?? null;
  } catch (error) {
    console.error("[Database] Failed to save inquiry (non-fatal):", error);
    return null;
  }
}


export async function getTestimonials() {
  const db = await getDb();
  if (!db) return [];
  try {
    const result = await db.select().from(testimonials);
    return result;
  } catch (error) {
    console.error("[Database] Failed to get testimonials:", error);
    return [];
  }
}

export async function getTasks(status?: Task["status"]) {
  const db = await getDb();
  if (!db) return [];
  try {
    if (status) {
      return await db
        .select()
        .from(tasks)
        .where(eq(tasks.status, status))
        .orderBy(desc(tasks.createdAt));
    }

    return await db.select().from(tasks).orderBy(desc(tasks.createdAt));
  } catch (error) {
    console.error("[Database] Failed to get tasks:", error);
    return [];
  }
}

export async function createTask(data: InsertTask) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot create task: database not available");
    return null;
  }

  try {
    const inserted = await db.insert(tasks).values(data).$returningId();
    const taskId = inserted[0]?.id;
    if (!taskId) return null;

    const rows = await db.select().from(tasks).where(eq(tasks.id, taskId)).limit(1);
    return rows.length > 0 ? rows[0] : null;
  } catch (error) {
    console.error("[Database] Failed to create task:", error);
    throw error;
  }
}

export async function completeTaskById(id: number) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot complete task: database not available");
    return null;
  }

  try {
    const existingRows = await db.select().from(tasks).where(eq(tasks.id, id)).limit(1);
    if (existingRows.length === 0) return null;

    await db
      .update(tasks)
      .set({ status: "completed", completedAt: new Date() })
      .where(eq(tasks.id, id));

    const rows = await db.select().from(tasks).where(eq(tasks.id, id)).limit(1);
    return rows.length > 0 ? rows[0] : null;
  } catch (error) {
    console.error("[Database] Failed to complete task:", error);
    throw error;
  }
}

export async function updateTaskStatus(
  id: number,
  status: Task["status"]
) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot update task status: database not available");
    return null;
  }

  try {
    const existingRows = await db.select().from(tasks).where(eq(tasks.id, id)).limit(1);
    if (existingRows.length === 0) return null;

    await db
      .update(tasks)
      .set({
        status,
        completedAt: status === "completed" ? new Date() : null,
      })
      .where(eq(tasks.id, id));

    const rows = await db.select().from(tasks).where(eq(tasks.id, id)).limit(1);
    return rows.length > 0 ? rows[0] : null;
  } catch (error) {
    console.error("[Database] Failed to update task status:", error);
    throw error;
  }
}

export async function createNewsletterSubscription(data: { email: string; name?: string | null; interests?: string | null }) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot create newsletter subscription: database not available");
    return null;
  }
  try {
    const result = await db.insert(newsletterSubscribers).values(data);
    return result;
  } catch (error) {
    console.error("[Database] Failed to create newsletter subscription:", error);
    throw error;
  }
}

export async function createJobApplication(data: {
  fullName: string;
  email: string;
  phone?: string | null;
  city?: string | null;
  experience?: string | null;
  position: string;
  resumeFile?: string | null;
  coverLetter?: string | null;
}) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot create job application: database not available");
    return null;
  }
  try {
    const inserted = await db.insert(jobApplications).values({
      fullName: data.fullName,
      email: data.email,
      phone: data.phone,
      city: data.city,
      experience: data.experience,
      position: data.position,
      resumeFile: data.resumeFile,
      coverLetter: data.coverLetter,
    }).$returningId();
    const appId = inserted[0]?.id;
    if (!appId) return null;
    const rows = await db.select().from(jobApplications).where(eq(jobApplications.id, appId)).limit(1);
    return rows.length > 0 ? rows[0] : null;
  } catch (error) {
    console.error("[Database] Failed to create job application:", error);
    throw error;
  }
}

export async function getJobApplications(filters?: { position?: string; status?: string }) {
  const db = await getDb();
  if (!db) return [];
  try {
    if (filters?.position && filters?.status) {
      return await db.select().from(jobApplications)
        .where(eq(jobApplications.position, filters.position))
        .orderBy(desc(jobApplications.createdAt));
    }
    if (filters?.position) {
      return await db.select().from(jobApplications)
        .where(eq(jobApplications.position, filters.position))
        .orderBy(desc(jobApplications.createdAt));
    }
    if (filters?.status) {
      return await db.select().from(jobApplications)
        .where(eq(jobApplications.status, filters.status as any))
        .orderBy(desc(jobApplications.createdAt));
    }
    return await db.select().from(jobApplications).orderBy(desc(jobApplications.createdAt));
  } catch (error) {
    console.error("[Database] Failed to get job applications:", error);
    return [];
  }
}

// ─── Blog CMS ────────────────────────────────────────────────────────────
export function slugifyTitle(title: string) {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 200);
}

// Public listing — published posts only, newest first.
export async function getBlogs() {
  const db = await getDb();
  if (!db) return [];
  try {
    return await db.select().from(blogs)
      .where(eq(blogs.published, 1))
      .orderBy(desc(blogs.createdAt));
  } catch (error) {
    console.error("[Database] Failed to get blogs:", error);
    return [];
  }
}

export async function getBlogBySlug(slug: string) {
  const db = await getDb();
  if (!db) return undefined;
  try {
    const result = await db.select().from(blogs).where(eq(blogs.slug, slug)).limit(1);
    return result.length > 0 ? result[0] : undefined;
  } catch (error) {
    console.error("[Database] Failed to get blog by slug:", error);
    return undefined;
  }
}

// Admin listing — includes drafts/unpublished posts.
export async function getAllBlogsForAdmin() {
  const db = await getDb();
  if (!db) return [];
  try {
    return await db.select().from(blogs).orderBy(desc(blogs.createdAt));
  } catch (error) {
    console.error("[Database] Failed to get admin blogs:", error);
    return [];
  }
}

export async function createBlog(data: InsertBlog) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot create blog: database not available");
    return null;
  }
  try {
    const inserted = await db.insert(blogs).values(data).$returningId();
    const id = inserted[0]?.id;
    if (!id) return null;
    const rows = await db.select().from(blogs).where(eq(blogs.id, id)).limit(1);
    return rows.length > 0 ? rows[0] : null;
  } catch (error) {
    console.error("[Database] Failed to create blog:", error);
    throw error;
  }
}

export async function updateBlog(id: number, data: Partial<InsertBlog>) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot update blog: database not available");
    return null;
  }
  try {
    await db.update(blogs).set(data).where(eq(blogs.id, id));
    const rows = await db.select().from(blogs).where(eq(blogs.id, id)).limit(1);
    return rows.length > 0 ? rows[0] : null;
  } catch (error) {
    console.error("[Database] Failed to update blog:", error);
    throw error;
  }
}

export async function deleteBlog(id: number) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot delete blog: database not available");
    return false;
  }
  try {
    await db.delete(blogs).where(eq(blogs.id, id));
    return true;
  } catch (error) {
    console.error("[Database] Failed to delete blog:", error);
    throw error;
  }
}

// ─── Testimonials (admin CRUD) ──────────────────────────────────────────
export async function createTestimonial(data: any) {
  const db = await getDb();
  if (!db) return null;
  try {
    const inserted = await db.insert(testimonials).values(data).$returningId();
    const id = inserted[0]?.id;
    if (!id) return null;
    const rows = await db.select().from(testimonials).where(eq(testimonials.id, id)).limit(1);
    return rows.length > 0 ? rows[0] : null;
  } catch (error) {
    console.error("[Database] Failed to create testimonial:", error);
    throw error;
  }
}

export async function updateTestimonial(id: number, data: any) {
  const db = await getDb();
  if (!db) return null;
  try {
    await db.update(testimonials).set(data).where(eq(testimonials.id, id));
    const rows = await db.select().from(testimonials).where(eq(testimonials.id, id)).limit(1);
    return rows.length > 0 ? rows[0] : null;
  } catch (error) {
    console.error("[Database] Failed to update testimonial:", error);
    throw error;
  }
}

export async function deleteTestimonial(id: number) {
  const db = await getDb();
  if (!db) return false;
  try {
    await db.delete(testimonials).where(eq(testimonials.id, id));
    return true;
  } catch (error) {
    console.error("[Database] Failed to delete testimonial:", error);
    throw error;
  }
}

// ─── Site Settings (stats, contact info) ────────────────────────────────
export async function getSiteSettings() {
  const db = await getDb();
  if (!db) return [];
  try {
    return await db.select().from(siteSettings);
  } catch (error) {
    console.error("[Database] Failed to get site settings:", error);
    return [];
  }
}

export async function upsertSiteSetting(data: InsertSiteSetting) {
  const db = await getDb();
  if (!db) return null;
  try {
    const existing = await db.select().from(siteSettings).where(eq(siteSettings.settingKey, data.settingKey!)).limit(1);
    if (existing.length > 0) {
      await db.update(siteSettings).set(data).where(eq(siteSettings.settingKey, data.settingKey!));
    } else {
      await db.insert(siteSettings).values(data);
    }
    const rows = await db.select().from(siteSettings).where(eq(siteSettings.settingKey, data.settingKey!)).limit(1);
    return rows.length > 0 ? rows[0] : null;
  } catch (error) {
    console.error("[Database] Failed to upsert site setting:", error);
    throw error;
  }
}

// ─── FAQs ────────────────────────────────────────────────────────────────
export async function getFaqs() {
  const db = await getDb();
  if (!db) return [];
  try {
    return await db.select().from(faqs).where(eq(faqs.published, 1)).orderBy(asc(faqs.sortOrder));
  } catch (error) {
    console.error("[Database] Failed to get faqs:", error);
    return [];
  }
}

export async function getAllFaqsForAdmin() {
  const db = await getDb();
  if (!db) return [];
  try {
    return await db.select().from(faqs).orderBy(asc(faqs.sortOrder));
  } catch (error) {
    console.error("[Database] Failed to get admin faqs:", error);
    return [];
  }
}

export async function createFaq(data: InsertFaq) {
  const db = await getDb();
  if (!db) return null;
  try {
    const inserted = await db.insert(faqs).values(data).$returningId();
    const id = inserted[0]?.id;
    if (!id) return null;
    const rows = await db.select().from(faqs).where(eq(faqs.id, id)).limit(1);
    return rows.length > 0 ? rows[0] : null;
  } catch (error) {
    console.error("[Database] Failed to create faq:", error);
    throw error;
  }
}

export async function updateFaq(id: number, data: Partial<InsertFaq>) {
  const db = await getDb();
  if (!db) return null;
  try {
    await db.update(faqs).set(data).where(eq(faqs.id, id));
    const rows = await db.select().from(faqs).where(eq(faqs.id, id)).limit(1);
    return rows.length > 0 ? rows[0] : null;
  } catch (error) {
    console.error("[Database] Failed to update faq:", error);
    throw error;
  }
}

export async function deleteFaq(id: number) {
  const db = await getDb();
  if (!db) return false;
  try {
    await db.delete(faqs).where(eq(faqs.id, id));
    return true;
  } catch (error) {
    console.error("[Database] Failed to delete faq:", error);
    throw error;
  }
}

// ─── Partner Universities ───────────────────────────────────────────────
export async function getPartnerUniversities() {
  const db = await getDb();
  if (!db) return [];
  try {
    return await db.select().from(partnerUniversities).where(eq(partnerUniversities.published, 1)).orderBy(asc(partnerUniversities.sortOrder));
  } catch (error) {
    console.error("[Database] Failed to get partner universities:", error);
    return [];
  }
}

export async function getAllPartnerUniversitiesForAdmin() {
  const db = await getDb();
  if (!db) return [];
  try {
    return await db.select().from(partnerUniversities).orderBy(asc(partnerUniversities.sortOrder));
  } catch (error) {
    console.error("[Database] Failed to get admin partner universities:", error);
    return [];
  }
}

export async function createPartnerUniversity(data: InsertPartnerUniversity) {
  const db = await getDb();
  if (!db) return null;
  try {
    const inserted = await db.insert(partnerUniversities).values(data).$returningId();
    const id = inserted[0]?.id;
    if (!id) return null;
    const rows = await db.select().from(partnerUniversities).where(eq(partnerUniversities.id, id)).limit(1);
    return rows.length > 0 ? rows[0] : null;
  } catch (error) {
    console.error("[Database] Failed to create partner university:", error);
    throw error;
  }
}

export async function updatePartnerUniversity(id: number, data: Partial<InsertPartnerUniversity>) {
  const db = await getDb();
  if (!db) return null;
  try {
    await db.update(partnerUniversities).set(data).where(eq(partnerUniversities.id, id));
    const rows = await db.select().from(partnerUniversities).where(eq(partnerUniversities.id, id)).limit(1);
    return rows.length > 0 ? rows[0] : null;
  } catch (error) {
    console.error("[Database] Failed to update partner university:", error);
    throw error;
  }
}

export async function deletePartnerUniversity(id: number) {
  const db = await getDb();
  if (!db) return false;
  try {
    await db.delete(partnerUniversities).where(eq(partnerUniversities.id, id));
    return true;
  } catch (error) {
    console.error("[Database] Failed to delete partner university:", error);
    throw error;
  }
}

// ─── Destinations ────────────────────────────────────────────────────────
export async function getDestinations() {
  const db = await getDb();
  if (!db) return [];
  try {
    return await db.select().from(destinations).where(eq(destinations.published, 1)).orderBy(asc(destinations.sortOrder));
  } catch (error) {
    console.error("[Database] Failed to get destinations:", error);
    return [];
  }
}

export async function getAllDestinationsForAdmin() {
  const db = await getDb();
  if (!db) return [];
  try {
    return await db.select().from(destinations).orderBy(asc(destinations.sortOrder));
  } catch (error) {
    console.error("[Database] Failed to get admin destinations:", error);
    return [];
  }
}

export async function createDestination(data: InsertDestination) {
  const db = await getDb();
  if (!db) return null;
  try {
    const inserted = await db.insert(destinations).values(data).$returningId();
    const id = inserted[0]?.id;
    if (!id) return null;
    const rows = await db.select().from(destinations).where(eq(destinations.id, id)).limit(1);
    return rows.length > 0 ? rows[0] : null;
  } catch (error) {
    console.error("[Database] Failed to create destination:", error);
    throw error;
  }
}

export async function updateDestination(id: number, data: Partial<InsertDestination>) {
  const db = await getDb();
  if (!db) return null;
  try {
    await db.update(destinations).set(data).where(eq(destinations.id, id));
    const rows = await db.select().from(destinations).where(eq(destinations.id, id)).limit(1);
    return rows.length > 0 ? rows[0] : null;
  } catch (error) {
    console.error("[Database] Failed to update destination:", error);
    throw error;
  }
}

export async function deleteDestination(id: number) {
  const db = await getDb();
  if (!db) return false;
  try {
    await db.delete(destinations).where(eq(destinations.id, id));
    return true;
  } catch (error) {
    console.error("[Database] Failed to delete destination:", error);
    throw error;
  }
}

// ─── Industry News (auto-fetched, e.g. The PIE News) ────────────────────
export async function getNewsArticles(limit = 20) {
  const db = await getDb();
  if (!db) return [];
  try {
    return await db.select().from(newsArticles).orderBy(desc(newsArticles.publishedAt)).limit(limit);
  } catch (error) {
    console.error("[Database] Failed to get news articles:", error);
    return [];
  }
}

export async function upsertNewsArticle(data: InsertNewsArticle) {
  const db = await getDb();
  if (!db) return null;
  try {
    const existing = await db.select().from(newsArticles).where(eq(newsArticles.sourceUrl, data.sourceUrl!)).limit(1);
    if (existing.length > 0) {
      return existing[0];
    }
    const inserted = await db.insert(newsArticles).values(data).$returningId();
    const id = inserted[0]?.id;
    if (!id) return null;
    const rows = await db.select().from(newsArticles).where(eq(newsArticles.id, id)).limit(1);
    return rows.length > 0 ? rows[0] : null;
  } catch (error) {
    console.error("[Database] Failed to upsert news article:", error);
    return null;
  }
}

export async function pruneOldNewsArticles(keep = 40) {
  const db = await getDb();
  if (!db) return;
  try {
    const all = await db.select().from(newsArticles).orderBy(desc(newsArticles.publishedAt));
    const toDelete = all.slice(keep);
    for (const row of toDelete) {
      await db.delete(newsArticles).where(eq(newsArticles.id, row.id));
    }
  } catch (error) {
    console.error("[Database] Failed to prune old news articles:", error);
  }
}

// ─── Instant Client Hub: Students ──────────────────────────────────────────
export async function countStudentsForYear(year: number): Promise<number> {
  const db = await getDb();
  if (!db) return 0;
  try {
    const pattern = `NAW-STU-${year}-%`;
    const rows = await db
      .select({ count: sql<number>`count(*)` })
      .from(students)
      .where(like(students.studentCode, pattern));
    return Number(rows[0]?.count ?? 0);
  } catch (error) {
    console.error("[Database] Failed to count students:", error);
    return 0;
  }
}

export async function createStudent(data: InsertStudent) {
  const db = await getDb();
  if (!db) return null;
  try {
    const inserted = await db.insert(students).values(data).$returningId();
    const id = inserted[0]?.id;
    if (!id) return null;
    const rows = await db.select().from(students).where(eq(students.id, id)).limit(1);
    return rows.length > 0 ? rows[0] : null;
  } catch (error) {
    console.error("[Database] Failed to create student:", error);
    throw error;
  }
}

export async function getStudentByCode(code: string) {
  const db = await getDb();
  if (!db) return null;
  try {
    const rows = await db.select().from(students).where(eq(students.studentCode, code)).limit(1);
    return rows.length > 0 ? rows[0] : null;
  } catch (error) {
    console.error("[Database] Failed to get student by code:", error);
    return null;
  }
}

export async function getAllStudents() {
  const db = await getDb();
  if (!db) return [];
  try {
    return await db.select().from(students).orderBy(desc(students.createdAt));
  } catch (error) {
    console.error("[Database] Failed to get all students:", error);
    return [];
  }
}

export async function updateStudentStage(
  id: number,
  stage: Student["currentStage"],
  notes?: string
) {
  const db = await getDb();
  if (!db) return null;
  try {
    const updateData: Partial<InsertStudent> = { currentStage: stage };
    if (notes !== undefined) updateData.counsellorNotes = notes;
    await db.update(students).set(updateData).where(eq(students.id, id));
    const rows = await db.select().from(students).where(eq(students.id, id)).limit(1);
    return rows.length > 0 ? rows[0] : null;
  } catch (error) {
    console.error("[Database] Failed to update student stage:", error);
    throw error;
  }
}

// ─── Instant Client Hub: B2B Partner Agencies ─────────────────────────────
export async function countAgencies(): Promise<number> {
  const db = await getDb();
  if (!db) return 0;
  try {
    const rows = await db.select({ count: sql<number>`count(*)` }).from(agencies);
    return Number(rows[0]?.count ?? 0);
  } catch (error) {
    console.error("[Database] Failed to count agencies:", error);
    return 0;
  }
}

export async function createAgency(data: InsertAgency) {
  const db = await getDb();
  if (!db) return null;
  try {
    const inserted = await db.insert(agencies).values(data).$returningId();
    const id = inserted[0]?.id;
    if (!id) return null;
    const rows = await db.select().from(agencies).where(eq(agencies.id, id)).limit(1);
    return rows.length > 0 ? rows[0] : null;
  } catch (error) {
    console.error("[Database] Failed to create agency:", error);
    throw error;
  }
}

export async function getAgencyByCode(code: string) {
  const db = await getDb();
  if (!db) return null;
  try {
    const rows = await db.select().from(agencies).where(eq(agencies.agencyCode, code)).limit(1);
    return rows.length > 0 ? rows[0] : null;
  } catch (error) {
    console.error("[Database] Failed to get agency by code:", error);
    return null;
  }
}

export async function getAllAgencies() {
  const db = await getDb();
  if (!db) return [];
  try {
    return await db.select().from(agencies).orderBy(desc(agencies.createdAt));
  } catch (error) {
    console.error("[Database] Failed to get all agencies:", error);
    return [];
  }
}

// ─── Student Documents ─────────────────────────────────────────────────────
export async function getStudentDocuments(studentId: number) {
  const db = await getDb();
  if (!db) return [];
  try {
    return await db.select().from(studentDocuments).where(eq(studentDocuments.studentId, studentId)).orderBy(desc(studentDocuments.uploadedAt));
  } catch (error) {
    console.error("[Database] Failed to get student documents:", error);
    return [];
  }
}

export async function addStudentDocument(data: InsertStudentDocument) {
  const db = await getDb();
  if (!db) return null;
  try {
    const inserted = await db.insert(studentDocuments).values(data).$returningId();
    const id = inserted[0]?.id;
    if (!id) return null;
    const rows = await db.select().from(studentDocuments).where(eq(studentDocuments.id, id)).limit(1);
    return rows.length > 0 ? rows[0] : null;
  } catch (error) {
    console.error("[Database] Failed to add student document:", error);
    throw error;
  }
}

