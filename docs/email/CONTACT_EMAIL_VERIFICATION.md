# Contact email centralization — 23 December 2026

## Implementation

The sole public and internal enquiry recipient is **ScsSoftwaressales@gmail.com**. Its runtime definition is `supabase/functions/_shared/contact.ts`, imported by frontend contact details, translation interpolation, EmailJS parameters and Supabase functions. `CONTACT.supportEmail` remains a compatibility alias to the same value.

- All pages using the shared footer, contact details and Organization/ContactPage JSON-LD inherit the official address, including home, about, founder, services, careers, investors and legal pages. Email links wrap on narrow screens.
- `public/llms.txt` includes the address; production prerender regenerates that line from the shared configuration.
- Contact, application and business landing-page EmailJS fallback forms use `src/services/enquiryEmail.ts`.
- `submit-lead`, `voice-lead`, `consultation-meeting`, `consultation-agent` and `daily-analytics-report` use the same recipient. The old recipient environment setting is no longer read.
- Enquiry subjects identify projects, vendors, careers, hiring, outsourcing, consultation, quotation, investors, support and collaboration according to route/service/action. Reply-To uses the validated submitter email. Existing visitor estimate receipts remain addressed to the visitor; their Reply-To is the official company inbox.
- Leads and consultations are saved before notification delivery. Standard/finalized leads record pending/sent/failed notification state in the existing `lead_notifications` table. Booking delivery results are saved in the existing `consultation_events` meeting-created event. Missing credentials and delivery errors are reported. Voice notifications retain their existing retry mechanism and now refresh the recorded admin recipient.
- EmailJS failures propagate to the form error state without clearing the entered enquiry. Applications reject failed resume uploads instead of claiming success with no resume URL.
- No database schema change, deployment, push, production data modification or live test message was performed.

## Local verification

- Production build: **passed**, 79 prerendered routes.
- `npm run verify:dist`: **passed** (159 HTML documents; routes, links, metadata, sitemap, assets, secret scan and bundle checks).
- Targeted notification/form/validation tests: **189 passed across 7 files**.
- Targeted frontend ESLint: **passed**. The repository ESLint configuration excludes Supabase functions; their shared routing/delivery modules are covered by the targeted tests.
- Codebase and generated-output scan: **no obsolete company contact addresses**. All **143 rendered mailto links** target the official address. Built JSON-LD and llms.txt use the official address.
- No downloadable company brochure files were found in the repository/public assets.
- Full test run after build: 1,364 tests passed, five existing unrelated assertions failed (route counts, breadcrumb expectations, case-study availability and admin hiring status), and nine agent suites could not load incomplete Zod/LiveKit dependencies.
- Standard TypeScript command is blocked by existing duplicate `@types` directories named `dom-mediacapture-record 2`, `node 2` and `react 2`. The explicit-types check (`npx tsc --noEmit -p tsconfig.app.json --types node,react,react-dom`) passes.

## External configuration and remaining verification

**Local code routing is verified; live inbox delivery is not verified.** No Resend credentials, EmailJS administrative access or browser automation connection was available. Mobile wrapping was reviewed in code and prerender output; an interactive mobile viewport check remains outstanding.

Before release, update EmailJS service `service_fz97kyb`, template `template_shbutfo` using `emailjs-template.json` in this directory:

- Lock the dashboard **To Email** field to the official company address (do not allow a public caller to choose another recipient).
- Bind **Reply-To** to `{{reply_to}}`, **Subject** to `{{subject}}` and include the supplied message in the body.
- Clear any old CC/BCC destinations. Retain the verified sender/service account. The public EmailJS key is not a private credential.

After deployment is authorized, deploy the changed functions and frontend. Configure `RESEND_API_KEY` and a verified `EMAIL_FROM_ADDRESS` through Supabase secrets. The sender is separate from the enquiry recipient; do not set an unverified Gmail address as the Resend sender. No recipient secret is needed.

Then submit clearly labelled test enquiries through Contact, vendor/outsourcing/hiring/quotation pages, applications, standard consultations, AI bookings and finalized voice/AI consultations. Check actual receipt in the official inbox, subject category, Reply-To, saved records and mobile form behavior. For the EmailJS fallback, verify the dashboard template and inbox together; a successful API response alone does not establish inbox delivery.

Failures for standard/finalized leads and bookings are retained for operator follow-up; automatic retry for these paths is not implemented. Review `lead_notifications` pending/failed entries, booking `consultation_events.data.notification` and the saved enquiry records. Voice failures can use the existing authenticated retry action. Old queued records are not rewritten by this change; review them before manually retrying so they cannot be sent to an outdated destination.
