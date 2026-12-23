# InternTrack — Full-Stack Ready Internship Discovery Platform

InternTrack is a responsive student internship discovery platform, personal application tracker, and Supabase-ready web application built with **HTML5**, **CSS3**, **Vanilla JavaScript**, and **Supabase (PostgreSQL + Auth + RLS)**.

> **Disclaimer:** InternTrack is a student internship discovery platform. Sample listings in `data.js` and `supabase/seed.sql` are sample opportunities for demonstration purposes (`is_verified = FALSE`) and do not represent verified employer openings.

---

## Architecture Overview

- **Frontend:** Existing Vanilla JS static application (`index.html`, `style.css`, `script.js`) preserving Poppins typography, navy/blue/white design, and zero gradients.
- **Backend Layer (`js/`):**
  - `config.js` — Runtime public Supabase config (`SUPABASE_URL`, `SUPABASE_ANON_KEY` / publishable key). Never contains `service_role` keys.
  - `js/supabase-client.js` — Supabase JS v2 client initialization, centralized safe error mapper, and legacy-ID → UUID helper.
  - `js/auth-service.js` — Real Supabase Auth (Sign Up, Log In, Log Out, Forgot/Reset Password, session persistence, strength validation).
  - `js/db-service.js` — Real PostgreSQL CRUD for `internships`, `saved_internships`, `applications`, `profiles`, `notifications`, `contact_messages`, and safe `localStorage` → PostgreSQL migration.
  - `js/app-backend-bridge.js` — UI bindings for Auth Modal, Notifications Modal, Profile Completion meter, and local data migration button.
- **Database (`supabase/`):**
  - `supabase/schema.sql` — 6 core tables + `admin_users`, foreign keys, unique constraints, indexes, triggers (`updated_at`, auto-create profile + welcome notification on signup, auto-notification on application status change, contact rate limiting), and strict **Row Level Security (RLS)** on every table.
  - `supabase/seed.sql` — 30 clearly labeled sample opportunities (`is_verified = FALSE`).

---

## Setup Instructions (Supabase)

### 1. Create a Supabase Project
1. Sign in to [Supabase](https://supabase.com/) and create a new project.
2. In **SQL Editor**, run the entire contents of `supabase/schema.sql`.
3. Optionally run `supabase/seed.sql` to populate the 30 sample development internships.

### 2. Configure Public Credentials
1. In Supabase Dashboard → **Project Settings → API**, copy:
   - **Project URL**
   - **Publishable / anon key** (never the `service_role` key!)
2. Paste them into `config.js`:
   ```js
   window.INTERNTRACK_CONFIG = {
     SUPABASE_URL: "https://<your-project-ref>.supabase.co",
     SUPABASE_ANON_KEY: "<your-publishable-or-anon-key>"
   };
   ```
3. See `.env.example` and `config.example.js` for reference. `.env`, `.env.local`, and `config.local.js` are excluded in `.gitignore`.

### 3. Configure Authentication URLs
In Supabase Dashboard → **Authentication → URL Configuration**:
- Set **Site URL** to your local server URL (e.g., `http://127.0.0.1:8000`) or production GitHub Pages URL.
- Add redirect URLs for password reset (`#reset-password`).

### 4. Grant Admin Access (Server-Side Only)
Frontend code never trusts a user-supplied role. To grant admin permissions for managing verified internships or reading contact messages, insert the user's UUID via SQL Editor:
```sql
INSERT INTO public.admin_users (user_id) VALUES ('<auth-user-uuid>');
```

---

## Local Data Migration

When a user with existing `localStorage` data (`interntrack_saved_v1`, `interntrack_applications_v1`, `interntrack_profile_v1`) signs in with Supabase configured, clicking **Migrate Local Data**:
- Maps legacy `int-001`..`int-030` IDs to seeded UUIDs.
- Upserts saved roles and applications safely (`ignoreDuplicates: true`).
- Preserves existing `localStorage` data and dark mode preference (`interntrack_theme_v1`).

---

## Security Notes

- **Row Level Security (RLS):** Enabled on all 7 tables (`admin_users`, `profiles`, `internships`, `saved_internships`, `applications`, `contact_messages`, `notifications`).
- **Contact Form Rate Limiting:** Enforced server-side via PostgreSQL trigger (max 3 submissions per email per 15 minutes).
- **No Plaintext Passwords or Secret Keys:** All authentication flows use Supabase Auth; no `service_role` key exists anywhere in frontend code.
- **XSS-Safe Rendering:** All user-generated text is rendered with `textContent` / safe DOM APIs.

---

## Run Locally

```powershell
python -m http.server 8000
```
Open `http://127.0.0.1:8000`.

## GitHub Pages Compatibility

All paths are relative and compatible with GitHub Pages. Because GitHub Pages serves static files publicly, **only** place your public Supabase URL and publishable/anon key in `config.js` (never any secret or `service_role` key), and rely on PostgreSQL RLS policies to protect all user data.
