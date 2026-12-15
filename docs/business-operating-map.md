# Nawins Edutech operating map

December 2026 · CEO and CTO briefing

## Executive readout

The website has two distinct journeys. Visitors generate inquiries through public forms. Staff and partners create student records that can be tracked online. The management handoff is between those journeys. Measure whether an accepted inquiry reaches an owner, receives a response, and converts into a registered student.

The local production build and TypeScript check passed, all 26 tests passed, and key routes responded over HTTP. The public homepage, eight workflow pages, and auth API returned HTTP 200. Railway reports successful production deployments for the website and MySQL. Configuration names for MySQL, HubSpot, SMTP, Make.com, and n8n are present. Railway logs show failed database reads for site settings, partner universities, and news. A successful deployment and HTTP 200 responses do not establish that these queries succeeded. Delivery through each service still needs end-to-end verification.

## Business and system ownership

Role assignments below are proposed for Nawins to confirm.

| Business outcome | Current workflow | Proposed accountable role | Measure |
|---|---|---|---|
| Capture demand | Study content leads visitors to contact, consultation, and assessment forms. Submissions return an inquiry ID and carry available campaign attribution. | Marketing lead | Accepted inquiries by source and form |
| Respond to inquiries | Express and tRPC attempt MySQL persistence, HubSpot sync where email is supplied, team email, visitor confirmation where email is supplied, and webhook delivery. A form can report success despite individual delivery failures. | Admissions lead for follow-up, CTO for delivery | Inquiries reconciled to a durable record, time to first response, unassigned inquiries |
| Operate lead automation | The backend can emit an inquiry webhook. The reference image depicts Make.com intake, Google Sheets logging, and Gmail alerts. These downstream steps require live verification. | CTO | Webhook delivery rate, downstream failures, duplicates |
| Convert and track | Staff register students or partners submit leads using a registered agency code. The local fix requires a saved student record before returning a tracking code. Staff stage updates can trigger a WhatsApp automation webhook. | Admissions lead | Inquiry-to-registration rate, time in stage, stage notification delivery |
| Grow the partner channel | Staff manage agency records and partner submissions carry an agency code. | Partnerships lead | Registered students by agency, lead-to-registration rate |
| Handle recruiting and subscriptions | Careers attempts to save applications, sync to HubSpot, and notify hiring. Newsletter attempts to save subscriptions, sync contacts, and notify staff. | Hiring lead and marketing lead, respectively | Applications received, confirmed subscription records |
| Maintain content and availability | Staff manage content and settings through Admin. The repo contains both Vercel and Railway deploy configurations. | Marketing lead for content, CTO for hosting | Publishing backlog, availability, deployment failures |

## Decisions for the CEO and CTO

1. **Agree on the admissions handoff.** The CEO designates who owns each inquiry and sets the response target. Admissions defines when a lead becomes a registered student. Track the two stages separately and report conversion for the same inquiry cohort once the records can be matched.
2. **Identify the production record used for reconciliation.** The CTO confirms which deployment serves traffic and which system staff use to reconcile submissions. Test one email submission and one phone-only submission with approved test details. Trace each from the response through the database, staff alert, CRM where applicable, and configured webhook destinations.
3. **Verify the student and partner journeys.** In a test environment, register a student through Admin, submit a lead through an approved test agency, look up each tracking code, and change a stage. Record what the student sees and whether the configured notification arrives.
4. **Confirm failure and retry behavior.** The image labels the automation as idempotent and shows fallback handling. Verify those properties in the actual downstream workflow before relying on them. Check what staff see when a delivery fails, who handles it, and whether retrying creates duplicate records.

## Weekly leadership review

Review accepted inquiries, first-response time, unassigned leads, student registrations, and cases stuck in a stage. Pair the funnel numbers with failed deliveries and duplicates so the CEO can identify the business impact and the CTO can trace the cause. Record each decision with its owner and due date.

The visual reference informed the scope. Current implementation details come from the [website routes](../client/src/App.tsx), [inquiry and content API](../server/routes/app.router.ts), [student and partner API](../server/routes/clientManager.router.ts), and [deployment configuration](../vercel.json) for Vercel and [Railway](../railway.toml).

## Supabase connection and migration scope

The Supabase project is linked locally. The approved migration created all 18 business tables on the hosted project. A read-only check confirmed row-level security on all 18 and no direct browser-role access. Business records have yet to be imported. Run `pnpm check:supabase` from the project root to validate the hosted connection using the ignored local environment file and the synthetic test row.

| Nawins workflow | Existing MySQL tables to map before a migration |
|---|---|
| Inquiries and consultation | `inquiries`, `consultations` |
| Partner intake and student tracking | `agencies`, `students`, `student_documents` |
| Careers and newsletter | `job_applications`, `newsletter_subscribers` |
| Public site and content administration | `universities`, `courses`, `testimonials`, `blogs`, `site_settings`, `faqs`, `partner_universities`, `destinations`, `news_articles` |
| Accounts and tasks | `users`, `tasks` |

The local app database layer now uses PostgreSQL with `SUPABASE_DATABASE_URL`. The active Railway deployment still uses its previous MySQL configuration. Before switching production, determine whether there are existing records to import, preserve IDs and relationships if needed, and validate the connected app through inquiry, registration, tracking, and admin. HubSpot, SMTP and automation webhooks are separate connections managed by the app.
