# INTEGRATIONS

## Step 3 production handoff sign-off

**Synthetic inquiry** `step3-14b0fb25-0bc2-42f4-a647-20447d7247fb`

**Status** Production website and CRM checks passed. Make reports that it corrected the alert route. Live alert delivery and receiver-side deduplication remain open.

Qualification and callback details previously reached CRM and alerts in separate forms. The shared handoff brief brings qualification, intake, contact preferences, time zone, and callback links together so Vijaya can act on an inquiry from the deal or alert. This reuses the existing inquiry record, deal description, and webhook within HubSpot Free, Supabase Free, and Make Free at $0 added recurring cost. The existing Railway HubSpot token was retained.

| Check | Redacted finding |
| --- | --- |
| Production and checks | `pnpm check`, `pnpm test` (33 passed, including PostgreSQL integration), and `pnpm build` passed. Railway production deployed successfully. |
| Intake, deal and retry | The phone-only test saved `email: null`, kept the original landing and campaign attribution, and produced one inquiry and one deal. The deal brief matched the expected handoff. The WhatsApp link used an explicit international country code. Same-ID replay and `pnpm crm inquiries:retry` reused the completed deliveries. The CLI exited 0. |
| Make initial run | The supplied Make audit identifies the initial execution as December 16, 2026 at 10:44:52 UTC. The webhook received all four fields. Only the webhook ran because the lead-row filter checked `event` while the payload used `eventType`. The Gmail alert step was never reached. |
| Make configuration change | Make reports that version 2 accepts either `eventType` or `event` equal to `INQUIRY_CREATED`. The Gmail alert now includes `nawins_inquiry_id`, `handoff_brief`, and `callback_url`, displays “Not provided” for a null email, and uses `whatsapp_url` when present. The existing destination was retained and validation reported no blocking errors. Live field resolution and delivery still need verification. |
| Make deduplication | The website replay skipped a second webhook dispatch. The supplied Make audit confirms no receiver-side deduplication check exists on `nawins_inquiry_id`. The reported configuration change added no such check. |
| Cleanup | The synthetic Supabase row was removed and the HubSpot deal archived. The phone-only path created no contact. The initial Make execution stopped before the receiver write, so it created no receiver record. A separately created record is unverified. |
| Vijaya's alert | The reported Gmail search across all folders, including Trash, found zero matches for the synthetic inquiry ID and handoff field names. Receipt at the configured destination, rendered brief match, alert count, and link behavior remain unverified. |

**Source review.** The forms use the shared inquiry client, which serializes an empty email as `null`. The server shares the handoff brief with the webhook and the HubSpot deal. It sends the inquiry ID in both the payload and `Idempotency-Key` header. Local phone numbers can produce a callback link. WhatsApp links require an explicit international prefix. The browser captures first-touch attribution, and retries read the original saved submission. The website sync preserves an existing contact's source, omits empty phones, and skips contact creation for phone-only inquiries. Failed deliveries remain visible per target.

Reviewed `client/src/lib/crm.ts`, `client/src/lib/trpc.ts`, `server/db.ts`, `server/_core/inquiryHandoff.ts`, `server/_core/hubspot.ts`, `server/_core/crm.ts`, `server/routes/app.router.ts`, `server/inquiry-delivery.test.ts`, and the Step 3 inquiry forms.

- **Shahul** should verify the version 2 mappings using a fresh approved synthetic inquiry, then clean up its receiver row. If receiver-side deduplication is required for sign-off, evaluate reusing the existing receiver sheet for a pre-alert lookup keyed by `nawins_inquiry_id` and verify behavior before claiming that duplicate receiver deliveries are covered.
- **Vijaya** should confirm access to the existing Gmail destination and, for the fresh test, confirm the alert count, the brief match, and whether both links open the intended apps without placing a call or sending a message.

## Integration Architecture

NAWINS Edutech website is configured with multiple integrations for analytics, CRM, and communications.

## Google Analytics 4

### Configuration
- **Environment Variable**: `VITE_GOOGLE_ANALYTICS_ID`
- **Initialization**: `client/src/lib/analytics.ts` - `initializeGoogleAnalytics()`
- **Events Tracked**:
  - Page views
  - Lead capture
  - Form submissions
  - UTM parameters

### Setup Instructions
1. Create GA4 property in Google Analytics
2. Get Measurement ID (format: GA-XXXXXXXXX-X)
3. Add to `.env` file: `VITE_GOOGLE_ANALYTICS_ID=GA-XXXXXXXXX-X`

## Google Tag Manager

### Configuration
- **Environment Variable**: `VITE_GTM_ID`
- **Initialization**: `client/src/lib/analytics.ts` - `initializeGTM()`

### Setup Instructions
1. Create GTM container
2. Get Container ID (format: GTM-XXXXXXX)
3. Add to `.env` file: `VITE_GTM_ID=GTM-XXXXXXX`

## Meta Pixel

### Configuration
- **Environment Variable**: `VITE_META_PIXEL_ID`
- **Initialization**: `client/src/lib/analytics.ts` - `initializeMetaPixel()`

### Setup Instructions
1. Create Meta Pixel in Facebook Events Manager
2. Get Pixel ID
3. Add to `.env` file: `VITE_META_PIXEL_ID=your-pixel-id`

## HubSpot CRM

### Configuration
- **Environment Variable**: `VITE_HUBSPOT_PORTAL_ID`
- **Initialization**: `client/src/lib/crm.ts` - `initializeHubSpot()`

### Features
- Lead capture via `trackLeadCapture()`
- Form embedding via `embedHubSpotForm()`
- Identity tracking via `hbspt.identify()`

### Setup Instructions
1. Create HubSpot account
2. Get Portal ID from HubSpot settings
3. Add to `.env` file: `VITE_HUBSPOT_PORTAL_ID=your-portal-id`
4. Configure HubSpot forms if needed

## WhatsApp Business

### Configuration
- **Phone Number**: `+91 99437 38177` (hardcoded)
- **Integration Point**: `client/src/components/CTASection.tsx`

### Features
- Quick contact button in all CTAs
- WhatsApp link: `https://wa.me/919943738177`

## Contact Forms

### Primary Form
- **Location**: `/contact` page
- **Fields**: Name, Email, Phone, Subject, Message
- **Submission**: tRPC mutation via `/api/trpc/inquiries.create`
- **Validation**: Zod schema in `server/routes/app.router.ts`

### Newsletter Form
- **Location**: `/blogs` page
- **Fields**: Email (required), Name (optional), Interests (optional)
- **Submission**: tRPC mutation via `/api/trpc/newsletter.subscribe`

## Email Configuration

### SMTP Settings
- **Host**: `SMTP_HOST` - SMTP server address
- **Port**: `SMTP_PORT` - 587 (TLS)
- **User**: `SMTP_USER` - Email address
- **Password**: `SMTP_PASSWORD` - App password
- **Admin Email**: `ADMIN_EMAIL` - Notification recipient

### Usage
- Owner notifications on new inquiries
- Newsletter subscription confirmations
- Task completion alerts

## Environment Variables Required

```env
# Supabase Postgres (server only, copy the session pooler URI from Connect)
SUPABASE_DATABASE_URL=

# Analytics
VITE_GOOGLE_ANALYTICS_ID=GA-XXXXXXXXX-X
VITE_GTM_ID=GTM-XXXXXXX
VITE_META_PIXEL_ID=your-pixel-id

# HubSpot
VITE_HUBSPOT_PORTAL_ID=your-portal-id

# AWS (for file uploads)
AWS_ACCESS_KEY_ID=your-access-key
AWS_SECRET_ACCESS_KEY=your-secret-key
AWS_REGION=us-east-1
AWS_S3_BUCKET=your-bucket-name

# Email
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password
ADMIN_EMAIL=admin@nawins.com
```

## Integration Status

| Integration | Status | Notes |
|-------------|--------|-------|
| Google Analytics 4 | ✅ Configured | Ready for GA ID |
| Google Tag Manager | ✅ Configured | Ready for GTM ID |
| Meta Pixel | ✅ Configured | Ready for Pixel ID |
| HubSpot CRM | ✅ Configured | Ready for Portal ID |
| WhatsApp | ✅ Active | Working phone link |
| SMTP Email | ✅ Configured | Ready for credentials |
| AWS S3 | ✅ Configured | For file uploads |
## Database migrations

The Nawins server connects with `SUPABASE_DATABASE_URL`. Store it in the ignored local `.env` file or in the hosting service environment. Keep the URL out of the browser bundle. For PostgreSQL schema changes, use the SQL migrations in `supabase/migrations`. Preview a hosted change with `pnpm db:push --dry-run`.
