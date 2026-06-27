# Lead Gen Platform

A dynamic, multi-use-case lead generation platform built by Demonstrandum. Each client campaign is a separate fork of this repository.

---

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Database | PostgreSQL (DigitalOcean) |
| ORM | Prisma 7 (pg adapter) |
| Auth | better-auth |
| Forms | react-hook-form + Zod |
| Email | Resend |
| Address lookup | Ideal Postcodes |
| Analytics | Google Tag Manager + Consent Mode v2 |
| Deployment | Vercel |

---

## Getting Started

### 1. Clone / fork

```bash
git clone <repo-url> my-campaign
cd my-campaign
npm install --ignore-scripts
```

### 2. Environment variables

Copy the example file and fill in every value:

```bash
cp .env.example .env.local
```

| Variable | Description |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string (DigitalOcean format) |
| `BETTER_AUTH_SECRET` | Long random string for session signing — generate with `openssl rand -base64 32` |
| `BETTER_AUTH_URL` | Full URL of the app e.g. `https://yourapp.vercel.app` |
| `RESEND_API_KEY` | API key from [resend.com](https://resend.com) |
| `EMAIL_FROM` | Verified sender address e.g. `noreply@yourdomain.com` |
| `NEXT_PUBLIC_GTM_ID` | Google Tag Manager container ID e.g. `GTM-XXXXXXX` |
| `IDEALPOSTCODES_API_KEY` | API key from [ideal-postcodes.co.uk](https://ideal-postcodes.co.uk) |
| `NEXT_PUBLIC_APP_URL` | Full public URL of the app |
| `NEXT_PUBLIC_APP_NAME` | Display name shown in the UI e.g. `Solar Savings` |
| `CAMPAIGN_SLUG` | Unique identifier for this fork e.g. `solar-panels`. All forks can share one database — this scopes every query to the current campaign. Use lowercase-kebab-case. Server-side only. |

### 3. Database

Create a managed PostgreSQL database on DigitalOcean (or any Postgres provider), then run migrations:

```bash
npx prisma migrate dev --name init
```

This creates all tables: `Submission`, `VariantSession`, `ConsentLog`, and the better-auth auth tables.

### 4. Start the dev server

```bash
npm run dev
```

### 5. Create the first admin user

With the dev server running, open a second terminal:

```bash
ADMIN_EMAIL=you@example.com ADMIN_PASSWORD=yourpassword \
  npx tsx --env-file=.env.local scripts/create-admin.ts
```

Then visit [http://localhost:3000/admin](http://localhost:3000/admin) — you'll be redirected to the login page automatically.

---

## Project Structure

```
lead-gen/
├── prisma/
│   └── schema.prisma          # Database schema
├── scripts/
│   └── create-admin.ts        # One-time admin user creation
├── src/
│   ├── app/
│   │   ├── (landing)/
│   │   │   └── [lpVariant]/   # Landing page variants (dynamic route)
│   │   ├── (legal)/
│   │   │   ├── privacy/       # Privacy Policy
│   │   │   ├── terms/         # Terms of Service
│   │   │   └── cookies/       # Cookie Policy
│   │   ├── admin/             # Admin dashboard (protected)
│   │   │   ├── login/
│   │   │   ├── page.tsx       # Submissions table + analytics sidebar
│   │   │   └── submissions/[id]/
│   │   ├── api/
│   │   │   ├── submission/    # Form step handler (POST) + fetch (GET)
│   │   │   ├── otp/           # OTP verify + resend
│   │   │   ├── consent/       # Cookie consent audit log
│   │   │   ├── address/       # Ideal Postcodes lookup
│   │   │   ├── variant/       # Variant session tracking
│   │   │   └── admin/
│   │   │       ├── export/    # CSV export of all submissions
│   │   │       └── submissions/[id]/  # PATCH status/notes
│   │   ├── apply/             # Main form page (default variant)
│   │   ├── r/[code]/          # Short-link redirect → /status/[id]
│   │   ├── status/[id]/       # Submission status page
│   │   └── page.tsx           # Homepage
│   ├── components/
│   │   ├── form/              # Step1Email, Step2Personal, Step3Address, Step4Confirm
│   │   ├── landing/           # LandingHero, LandingFAQ, LandingCTA
│   │   ├── admin/             # AdminSignOut, SubmissionActions
│   │   ├── CookieBanner.tsx
│   │   ├── ConsentUpdater.tsx
│   │   ├── GoogleTagManager.tsx
│   │   ├── Header.tsx
│   │   └── Footer.tsx
│   └── lib/
│       ├── config.ts          # ← Main customisation file (see below)
│       ├── tokens.ts          # Brand colours
│       ├── auth.ts            # better-auth config
│       ├── prisma.ts          # Prisma singleton
│       ├── consent.ts         # Cookie consent logic
│       ├── gtm.ts             # GTM data layer event helpers
│       ├── variant.ts         # Form/LP variant assignment
│       ├── otp.ts             # OTP generation and verification
│       ├── shortlink.ts       # 6-char short code generation
│       ├── address.ts         # Ideal Postcodes client
│       └── resend.ts          # Email sending (OTP + resume)
├── middleware.ts               # Protects /admin routes
├── .env.example
└── vercel.json
```

---

## Customising for a Campaign

### 1. Brand colours

Edit `src/lib/tokens.ts`:

```ts
export const BRAND = {
  primary: '#1B3654',     // headers, text
  secondary: '#0D9488',   // CTAs, buttons, progress bar
  // ...
}
```

Tailwind classes in components use hardcoded hex values matching these tokens. Do a find-and-replace if you change colours significantly.

### 2. App name and description

Either set `NEXT_PUBLIC_APP_NAME` in `.env.local`, or edit `src/lib/config.ts`:

```ts
export const APP_CONFIG = {
  name: 'Solar Savings',
  description: 'Get a free solar panel quote today.',
  // ...
}
```

### 3. Form variants

Form variants are defined in `src/lib/config.ts`:

```ts
formVariants: [
  { id: 'default', weight: 0.5, steps: 4 },
  { id: 'short',   weight: 0.5, steps: 2 },
],
```

- **`id`** — used in URLs and tracking. Must match a form page/component.
- **`weight`** — auto-assignment probability (must sum to 1.0).
- **`steps`** — total step count for progress bar.

URL param `?form_variant=short` always overrides auto-assignment and is sticky per browser.

To add a new form variant:
1. Add it to `formVariants` in `config.ts`
2. Create a route at `src/app/apply/short/page.tsx` (copy and adapt `src/app/apply/page.tsx`)
3. Add any new step components to `src/components/form/`

### 4. Landing page variants

LP variants are defined in `src/lib/config.ts`:

```ts
lpVariants: ['home', 'savings', 'fast'],
```

And their content is defined in `src/app/(landing)/[lpVariant]/page.tsx`:

```ts
const LP_CONTENT: Record<string, { headline: string; ... }> = {
  home:    { headline: 'Your headline', ... },
  savings: { headline: 'Save on your energy bills', ... },
  fast:    { headline: 'Get a quote in 60 seconds', ... },
}
```

Each LP variant is accessible at `/<variant>` e.g. `/savings`. UTM links typically look like:

```
https://yourapp.com/savings?utm_source=facebook&utm_medium=cpc&utm_campaign=solar-q1&lp_variant=savings
```

### 5. Homepage content

Edit `src/app/page.tsx` directly — update the headline, subheadline, value props, and FAQ items.

### 6. Legal pages

Edit the three files under `src/app/(legal)/`. The placeholder text must be reviewed by a solicitor before going live, especially:
- `privacy/page.tsx` — the section on sharing data with third-party Buyers
- `terms/page.tsx` — the introducer disclaimer and limitation of liability

Search for `[COMPANY ADDRESS]` and `[PRIVACY EMAIL]` and replace with real values.

---

## Form Flow

```
/apply
  Step 1  →  Email + Mobile entered
                ↓ duplicate check (scoped to this campaign only)
             New: OTP sent to email → user enters code → email verified
             Duplicate: OTP sent to email on record → user enters code → resumes existing submission
  Step 2  →  Personal details (title, name, DOB)
  Step 3  →  Address (postcode lookup via Ideal Postcodes)
  Step 4  →  Terms acceptance → Submit
                ↓
             Shortlink generated → /r/[code] → /status/[submissionId]
```

### Duplicate detection

Email and phone uniqueness is enforced **per campaign**, not globally. The same email address can submit to a `solar-panels` deployment and a `car-finance` deployment without triggering the duplicate flow — they are treated as separate leads.

Within a single campaign, a duplicate is detected if either the email address **or** the mobile number already exists. The user is shown:

> "The information you provided has already been registered. Enter the password we sent to the associated email below to resume your submission."

An OTP is sent to the email on record and the user picks up where they left off.

---

## Variant Tracking

Every browser gets a `VariantSession` record (keyed by a random `browserId` stored in `localStorage`).

- **`formVariant`** — assigned once, sticky. URL param `?form_variant=X` overrides.
- **`lpVariants`** — array, grows as the user visits landing pages. Timestamped.
- `firstLpVariant` on `Submission` records the LP that brought them in.

---

## Admin Dashboard

**URL:** `/admin` (requires login)

The admin has two main sections accessible via the top navigation:

### Submissions

| Section | What it shows |
|---|---|
| Stats row | Total · Submitted · In Progress · Today |
| Filter tabs | All / In Progress / Submitted / Qualified / Exported |
| Submissions table | Date · Name · Email · Status · Variant · UTM Source · Step progress |
| Export CSV | Downloads all submissions; marks `submitted` rows as `exported` |
| Funnel sidebar | Drop-off count at each form step |
| UTM sidebar | Top traffic sources |
| Referrer sidebar | Top referring domains |
| Submission detail | Full record + status/notes editing |

### Erasure Requests

**URL:** `/admin/erasure`

Manages UK GDPR right-to-erasure requests submitted via `/privacy/erasure`.

| Section | What it shows |
|---|---|
| Warning banner | Shown when pending requests exceed 0 (30-day legal deadline reminder) |
| Filter tabs | Pending · Completed · Not found · All |
| Requests table | Received date · Email · Reason · Status · Records anonymised · Third parties notified · Processed date · Action |

**Processing a request:**

1. Click **Process** on a pending row.
2. Tick the confirmation checkbox once you have notified any third-party lead buyers (required by UK GDPR Article 19).
3. Add optional notes (e.g. which buyers were notified and when).
4. Click **Confirm & anonymise data** — this irreversibly replaces all PII on matching `Submission` rows with `[REDACTED]`.

**What gets anonymised:** email, mobile, name, date of birth, address, IP address, user agent, OTP hashes, additional data fields, and the shortlink ID. UTM/referrer data is retained as it is not personally identifiable.

**What is not deleted:** the `Submission` row shell (for audit integrity) and the `ConsentLog` rows (immutable audit trail). The `ErasureRequest` record is also retained as proof of compliance.

**Statuses:**
- `pending` — received, not yet processed
- `completed` — data anonymised, request processed
- `not_found` — no matching submission existed for that email in this campaign

---

## Consent & GDPR

Cookie consent uses **GTM Consent Mode v2**:

- Defaults: analytics and marketing denied until user chooses
- User choice stored in `localStorage` (key: `lg_consent`) and in the `ConsentLog` table (immutable audit trail)
- Three categories: **Necessary** (always on), **Analytics**, **Marketing**

The `ConsentLog` table is append-only. Each row has a unique `consentId` derived from a hash of the user agent + timestamp + consent flags, so duplicate consent events are silently ignored.

---

## GTM Data Layer Events

| Event | When fired |
|---|---|
| `page_view` | On every page load (includes `lp_variant`, `form_variant`) |
| `form_start` | When `/apply` mounts |
| `form_step_complete` | On completing each step (includes `step` number) |
| `email_otp_sent` | After OTP email is dispatched |
| `email_otp_verified` | After successful OTP entry |
| `form_submit` | On final submission |
| `consent_update` | When user saves cookie preferences |

---

## Deployment (Vercel)

1. Push to GitHub
2. Import the repo in Vercel
3. Add all environment variables from `.env.example` in the Vercel dashboard
4. The build command is set in `vercel.json`: `prisma generate && next build`
5. After first deploy, run the admin seed script against the production URL:

```bash
ADMIN_EMAIL=you@example.com ADMIN_PASSWORD=yourpassword \
BETTER_AUTH_URL=https://yourapp.vercel.app \
  npx tsx --env-file=.env.local scripts/create-admin.ts
```

Then visit `https://yourapp.vercel.app/admin` — better-auth redirects to login automatically.

---

## Building Custom Landing Pages

There are two approaches depending on how much control you need.

### Option A — Content variant (quick)

Add a new entry to `LP_CONTENT` in `src/app/(landing)/[lpVariant]/page.tsx` and register it in `config.ts`. Good for pages that share the same layout but have different headlines, subheadlines, and FAQs.

```ts
// src/lib/config.ts
lpVariants: ['home', 'savings', 'solar-panels'],

// src/app/(landing)/[lpVariant]/page.tsx
const LP_CONTENT = {
  'solar-panels': {
    headline: 'Cut your energy bill with solar',
    subheadline: 'Find out in 2 minutes if solar panels are right for your home.',
    ctaText: 'Get My Free Quote',
    faqItems: [
      { question: 'How much could I save?', answer: 'Most households save £400–£800 per year.' },
    ],
  },
}
```

The page is then live at `/solar-panels` and all LP variant tracking is automatic.

### Option B — Fully custom landing page (full control)

Create a dedicated static route when you need a unique layout — different sections, custom imagery, testimonials, etc.

```
src/app/solar-panels/page.tsx   ← your custom page
```

Pass `lpVariant` through to any CTA links so tracking still works:

```tsx
// src/app/solar-panels/page.tsx
import LandingCTA from '@/components/landing/LandingCTA'

export default function SolarPanelsPage() {
  return (
    <>
      <Header />
      <main>
        {/* Fully custom sections */}
        <section className="...">
          <h1>Cut your energy bill with solar</h1>
          {/* Custom imagery, testimonials, trust badges, etc. */}
        </section>

        {/* Reuse shared CTA component — passes lp_variant to /apply */}
        <LandingCTA lpVariant="solar-panels" ctaText="Get My Free Quote" />
      </main>
      <Footer />
    </>
  )
}
```

Add `"solar-panels"` to `lpVariants` in `config.ts` so it appears in the admin LP breakdown.

You can mix and match — use shared components (`LandingHero`, `LandingFAQ`, `LandingCTA`) for the repeated parts and write custom JSX for anything unique.

---

## Building Custom Forms

### Option A — Extra fields on the default form (simplest)

The `Submission` model has an `additionalData` JSON column for campaign-specific fields. Add an extra step or extra fields to an existing step that writes to it.

For example, adding a "property type" question to Step 2:

```ts
// In Step2Personal.tsx, extend the Zod schema:
const schema = z.object({
  title: z.enum([...]),
  firstName: z.string().min(1),
  // ...existing fields...
  propertyType: z.enum(['detached', 'semi-detached', 'terraced', 'flat']),
})
```

Then in `src/app/api/submission/route.ts`, save it to `additionalData`:

```ts
if (body.step === 'personal') {
  const { id, propertyType, ...personalData } = parsed.data
  await prisma.submission.update({
    where: { id },
    data: {
      ...personalData,
      additionalData: { propertyType },  // stored as JSON
    },
  })
}
```

### Option B — New form variant (separate flow)

Use this when you want a completely different number of steps, different field set, or different UX from the default.

**1. Register the variant in `config.ts`:**

```ts
formVariants: [
  { id: 'default', weight: 0.7, steps: 4 },
  { id: 'short',   weight: 0.3, steps: 2 },  // ← new variant
],
```

**2. Create the form page:**

```
src/app/apply/short/page.tsx
```

Copy `src/app/apply/page.tsx` as your starting point and adapt the step logic. The key things to keep:
- Call `assignFormVariant()` on mount and push `form_start` to the data layer
- Use `getStoredSubmissionId()` / `setStoredSubmissionId()` for resume support
- Post to `/api/submission` with the same step-based structure
- Push `form_step_complete` on each step and `form_submit` on completion

**3. Create step components:**

```
src/components/form/short/StepDetails.tsx    ← combined single-page form
src/components/form/short/StepConfirm.tsx    ← terms + submit
```

**4. Link to it:**

The variant is auto-assigned based on weight, or forced via URL param:

```
https://yourapp.com/apply/short?form_variant=short
```

Once assigned it's sticky — the user will always see the short form on this device.

**5. Capture extra fields:**

Any fields beyond the standard schema go into `additionalData` (see Option A above). The admin CSV export includes this column as a JSON string, which you can parse in Excel or Google Sheets.

### Custom field types reference

| Field type | Zod schema | HTML input |
|---|---|---|
| Text | `z.string().min(1)` | `type="text"` |
| Email | `z.string().email()` | `type="email"` |
| Phone | `z.string().min(10).max(15)` | `type="tel"` |
| Date | `z.string()` then `new Date(value)` | `type="date"` |
| Select / dropdown | `z.enum(['a', 'b', 'c'])` | `<select>` |
| Yes / No | `z.boolean()` | `type="checkbox"` or two radio buttons |
| Number | `z.coerce.number().min(0)` | `type="number"` |
| Long text | `z.string().max(1000)` | `<textarea>` |

All form fields use `react-hook-form` with Zod validation via `zodResolver`. See the existing step components for examples.

---

## Forking for a New Campaign

1. Create a new repo from this one (GitHub: "Use this template" or manual fork)
2. Update `NEXT_PUBLIC_APP_NAME` and brand tokens
3. Edit homepage and landing page content
4. Update legal pages with correct company details
5. Set up a new PostgreSQL database
6. Deploy to Vercel with new env vars
7. Create admin user via the seed script
