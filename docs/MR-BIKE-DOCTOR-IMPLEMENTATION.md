# SCS Softwares implementation report

Review date: 12 December 2026. Repository: `D:\mr-bike\scswebsite`; branch: `main`; framework: React 18, TypeScript, Vite, Tailwind CSS and React Router. Existing public content is prerendered to independent HTML documents for GitHub Pages. Git history remains separate from Mr Bike Doctor.

## Delivered

- Mr Bike Doctor is the first featured client project on `/products` and in the homepage portfolio. All 16 existing products and the category filters remain available.
- `/products/mr-bike-doctor` contains the introduction, business objectives, customer and service partner apps, website/app booking distinction, tracking, pickup/drop, OTP, payments/notifications, administrative/backend scope, confirmed website stack, maintenance, gallery and technical leadership.
- The project is labelled as client work. SCS Softwares and Rohan Sahu handle software development, technical management and maintenance; physical servicing remains with the client business and its partners.
- Website stack claims come from the client repository. Mobile/backend frameworks, database and hosting details remain undisclosed, as explicitly requested. No project metrics, testimonials, delivery dates or financial outcomes were invented.
- Crawlable links lead to the verified client website (`https://www.mrbikedoctor.com/`), its technology-partner page, SCS contact/services and founder information.
- The route is included in the central SEO registry, lazy loading, prerendering and generated sitemap. It has a unique title/description, canonical, original project social image, visible breadcrumbs and connected Organization/WebSite/WebPage/SoftwareApplication/BreadcrumbList entities. Existing SCS Organization and Rohan Sahu Person IDs are reused.
- `public/llms.txt` describes the public company/project relationship and disclosure boundaries.

## Manual enquiries; live assistance paused

The owner's later instruction temporarily disabled AI/live-agent and call-booking acquisition:

- `src/config/publicExperience.ts` holds `LIVE_ASSISTANCE_ENABLED = false` and the manual enquiry destination `/contact`.
- The floating Buddy widget is not mounted. `/project-analysis` displays the existing manual contact form. `/schedule-call`, `/consultation-form` and AI meeting-room routes lead to the manual enquiry form.
- Public call buttons were removed. Homepage AI/estimation/meeting promotional sections are gated off. Header/mobile navigation and translated requirement labels direct visitors to manual submission.
- `/schedule-call` is now a noindex forwarding page and is excluded from the sitemap. Existing agent, estimator and scheduling implementations remain in source for future work.
- Contact validation, EmailJS/Supabase submission paths and business logic were retained. No real test enquiry/email was sent.

## Images and privacy

Nine independent project assets are stored in `public/images/projects/mr-bike-doctor/`: eight WebP images and the existing service illustration SVG. They occupy **156,765 bytes**, compared with **3,188,952 bytes** for the unique source files, approximately 95% smaller. No image is loaded across repositories at runtime.

The images include the brand logo, original customer/partner banners, customer home/sign-in/support and partner sign-in. The customer home source already has personal fields redacted. Garage earnings, profiles, payment/booking records and internal admin screens were excluded. Banner resolution was preserved rather than artificially enlarged; 320/512-pixel responsive alternatives, intrinsic dimensions, alt text and appropriate lazy loading are supplied.

See `mr-bike-doctor-assets.json` for every source/output filename, dimensions and byte counts.

## Files

Core additions: `src/content/mrBikeDoctor.ts`, `src/components/projects/MrBikeDoctorFeatured.tsx`, `src/pages/MrBikeDoctorCaseStudy.tsx`, `src/seo/mrBikeDoctor.ts`, `src/config/publicExperience.ts`, `public/llms.txt`, the nine project images, and this report/asset manifest.

Integration changes: `src/App.tsx`, `src/pages/Index.tsx`, `src/pages/ProductShowcase.tsx`, `src/components/Header.tsx`, `src/routes/contentRoutes.ts`, `src/seo/registry.ts` and `scripts/prerender.mjs` (stable generated line endings on Windows).

Manual-only call-entry changes also affect the public About, Contact, product details, analysis result, service/location/insight layouts and hubs, and the English/Arabic/Urdu locale files. Relevant route, metadata, CTA and generated-output test expectations were updated.

Concurrent company/industry/founder work supplied through another editor was preserved. Its homepage/layout, company routes, industry content and test updates are included in the current working-tree snapshot; they were not discarded to restore an earlier homepage. The tracked `dist/` tree contains regenerated HTML, sitemap, copied images and hashed assets. `review/changed-files.txt` inventories the final working-tree paths, including that concurrent work.

## Verification

Final command and browser outcomes are recorded in `review/verification-summary.md`. Browser screenshots and machine-readable viewport results are in `review/`. Tests cover metadata, entity references, physical prerendered routes, preserved products/filters, manual enquiry entry, image loading and responsive layout. The existing deployed-output verifier also checks assets, internal links, secret patterns, sitemap, canonical hosts and bundle budgets.

## Deployment and indexing after approval

Publishing update: the owner subsequently authorized pushing all remaining SCS changes to `main`. The hold described below records the earlier review snapshot; source publishing is recorded in Git history. A source-branch push alone does not deploy the separate `gh-pages` branch.

**This assistant did not run commit, push or deployment commands.** The owner stopped publishing while concurrent editing was being reconciled. A parallel editor staged SCS work and pushed Mr Bike Doctor commit `03737c3`; that editor's changes/history were preserved. No SCS publishing action was taken here.

GitHub Pages configuration was inspected read-only: repository `Rohanssahu/scswebsite`, source branch `gh-pages`, root directory, custom domain `scssoftwares.com`. Pushing `main` alone does not publish that Pages source.

After review, rebuild with the existing production public environment configuration, run `npm test`, `npm run lint`, `npm run verify:dist` and `git diff --check`, then use the existing approved Pages publishing process (`gh-pages -d dist`). Preserve `dist/CNAME`. Before changing lead integration configuration, verify the existing public Supabase/Turnstile values or the existing EmailJS fallback; this work does not introduce credentials or replace submission infrastructure.

After both sites are published, check the new case-study URL, reciprocal technology-partner links and project images for HTTP 200 responses. In the verified Google Search Console domain property, submit `https://scssoftwares.com/sitemap.xml`, inspect `/products/mr-bike-doctor` and `/products`, and request indexing. Check Google's selected canonical after recrawling. No rankings or indexing dates are guaranteed.

No further mobile/backend disclosure is needed: those details are intentionally withheld. Administrative screenshots remain excluded unless separately approved and privacy-reviewed.
