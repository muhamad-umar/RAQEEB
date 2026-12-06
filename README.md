# RAQEEB — Nazar se Asar Tak

Mobile-first civic issue reporting, verification, and resolution web application built with **React**, **Vite**, and **Supabase**.

## Features & Screens

- **Login:** Local demo citizen authentication (`citizen@raqeeb.demo` / `Raqeeb@123`) with persistent session and logout.
- **S-01 Citizen Home:** Hero action, dynamic Open & Resolved statistics, recent complaints, and emergency notice.
- **S-02 Report Issue:** Category selection across 6 civic issue categories with validation and discard confirmation.
- **S-03 Add Issue Details:** Title, description, camera/gallery photo upload (up to 4 images, JPG/PNG/WebP <= 5 MB), image preview/removal, and optional landmark.
- **S-04 Confirm Location:** Interactive illustrative map pin adjustment, browser Geolocation support with permission/error handling, and editable address.
- **S-05 Review & Submit:** Summary review with step-level Edit links, private Storage upload via signed upload URLs, and atomic complaint creation with rollback on failure.
- **S-06 Submission Confirmation:** Generated `RQ-2026-XXXXX` complaint ID, timestamp, and navigation to Details or Home.
- **S-07 My Complaints:** Searchable and status-filterable complaint list with thumbnails from Supabase Storage.
- **S-08 Complaint Details:** Full complaint metadata, location, attached photos, and navigation to Timeline and Evidence.
- **S-09 Status Timeline:** Stage-by-stage timeline backed by `complaint_status_history`.
- **S-10 Before-and-After Evidence:** Private Storage image comparison (`before` vs `after`), resolution note, and pending state for active complaints.
- **S-11 Notifications:** Read/unread notification feed with mark-as-read and mark-all-read persistence.
- **S-12 Profile & Language:** Demo citizen profile, English / اردو language preference synced locally and in `profiles`, and logout.

## Technology Stack

### Frontend & UI
- **Framework:** React 19 (`react`, `react-dom` `^19.0.0`) with Context API (`AuthContext`, `LanguageContext`, `ReportDraftContext`)
- **Build Tool:** Vite 6 (`vite` `^6.1.0`, `@vitejs/plugin-react` `^4.3.4`)
- **Routing:** React Router DOM 7 (`react-router-dom` `^7.2.0`)
- **Styling & Design Tokens:** Vanilla CSS with custom properties in [`src/styles/tokens.css`](./src/styles/tokens.css) and [`src/styles/global.css`](./src/styles/global.css) synced with Figma
- **Icons:** `lucide-react` (`^0.475.0`)
- **Typography & Bilingual RTL Support:** **Inter** and **Noto Nastaliq Urdu** (Google Fonts) with full English (`LTR`) and Urdu (`RTL`, `dir="rtl"`) localization in [`src/utils/i18n.js`](./src/utils/i18n.js)
- **Browser APIs:** Geolocation API (`navigator.geolocation`), Object URL / File API, `localStorage`, and `sessionStorage`

### Backend, Database & Storage
- **Database:** Supabase PostgreSQL with Row-Level Security (RLS) enabled on all 5 tables (`profiles`, `complaints`, `complaint_photos`, `complaint_status_history`, `notifications`) via [`supabase/migrations/`](./supabase/migrations/)
- **Serverless API:** Supabase Edge Functions (Deno / TypeScript) in [`supabase/functions/raqeeb-api/index.ts`](./supabase/functions/raqeeb-api/index.ts)
- **Object Storage:** Supabase Storage private bucket (`complaint-images`) using time-limited signed upload and read URLs
- **Client SDK:** `@supabase/supabase-js` (`^2.49.1`)

### Design & Deployment
- **UI/UX Design:** Figma (Design System variables, text/effect styles, reusable component sets, and Hi-Fi screens)
- **Hosting & Routing:** Vercel with SPA fallback rewrites in [`vercel.json`](./vercel.json)
- **Version Control:** Git & GitHub

## Setup Instructions

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env` and fill in your Supabase project values:
   ```env
   VITE_SUPABASE_URL=https://your-project-ref.supabase.co
   VITE_SUPABASE_ANON_KEY=your-supabase-anon-or-publishable-key
   ```
   > **Security note:** Never place `SUPABASE_SERVICE_ROLE_KEY` or database passwords in `.env` or any `VITE_` variable.

3. **Database, Storage & Edge Function:**
   - Apply the SQL migrations in [`supabase/migrations/`](./supabase/migrations/) (`001_create_raqeeb_schema.sql` and `002_seed_raqeeb_demo_data.sql`).
   - Deploy the Edge Function in [`supabase/functions/raqeeb-api/index.ts`](./supabase/functions/raqeeb-api/index.ts) as `raqeeb-api` (`--no-verify-jwt` if using opaque `sb_publishable_` keys, or standard JWT with the legacy `anon` key).

4. **Run locally:**
   ```bash
   npm run dev
   ```

5. **Build for production:**
   ```bash
   npm run build
   ```

## Security Model & Known Limitations

- **No open public RLS policies:** All 5 tables (`profiles`, `complaints`, `complaint_photos`, `complaint_status_history`, `notifications`) have Row-Level Security enabled with no permissive `anon` read/write policies, and the `complaint-images` Storage bucket is **private** (`public = false`).
- **Server-side Edge Function (`raqeeb-api`):** All database operations and signed Storage URL issuance run inside `raqeeb-api` using `SUPABASE_SERVICE_ROLE_KEY` exclusively on the server, scoping all queries and mutations to `citizen-demo-001` and validating inputs/file types.
- **Demo limitation:** Because login (`citizen@raqeeb.demo` / `Raqeeb@123`) is validated locally in the frontend without real per-user Supabase Auth JWTs, the public `raqeeb-api` endpoint is accessible for that single demo citizen profile to anyone who has the project URL and anon key. A production multi-user deployment should enable Supabase Auth and bind RLS/Edge Function checks to `auth.uid()`.
