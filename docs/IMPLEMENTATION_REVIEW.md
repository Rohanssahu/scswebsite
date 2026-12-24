# SCS Softwares implementation review

## Scope and design

The original homepage layout, orange–pink–purple palette, navigation, estimator and consultation tools are preserved following the owner's correction. Mr Bike Doctor remains in the lower homepage portfolio section and the Products catalogue. No client artwork is used in the homepage hero.

Added `/founder/rohan-sahu`, `/locations/indore`, `/industries` and fifteen industry solution pages. Existing fifteen service pages, nine international market pages, product catalogue and two engineering articles are preserved. Industry pages describe proposed workflows and explicitly distinguish these from delivered client work. No new unverifiable specialist service claim, testimonial, overseas office or client outcome was added.

Founder content uses the supplied professional role and the documented Mr Bike Doctor contribution. The existing owner-supplied photograph is reused. The Person entity is defined on `/founder/rohan-sahu#person`; the Organization and ProfilePage reference that identity.

Contact enquiries now accept optional phone/WhatsApp, business location, budget and timeline, passed to the existing validated lead backend and included in legacy email delivery. Existing Turnstile, server validation, honeypot and rate limiting remain. The EmailJS fallback has honeypot protection but does not provide equivalent server-side anti-spam controls; production should use the Supabase/Turnstile flow. No live enquiry was sent during automated checks.

Starting prices are configurable in `src/content/pricing.ts`; no amount is published without both a positive amount and explicit approval flag. The existing preliminary estimator and its shared commercial policy remain unchanged. Financial proposals live only in ignored `.review/owner-review.md`, never in public assets or application imports.

## SEO and integration

New routes join the existing registry, pre-rendering, canonical, Open Graph, Twitter, sitemap and breadcrumb systems. The Indore page has a City-scoped Service node referencing the existing Organization. Industry pages have WebPage and BreadcrumbList data. The founder ProfilePage references the established Person. No fake rating or price Offer is emitted.

Optional `VITE_SEARCH_CONSOLE_VERIFICATION` and `VITE_BING_SITE_VERIFICATION` produce ownership verification tags only when configured. Existing GA4 consent and safe conversion wrappers are reused. Contact submissions, quote CTA clicks and configured WhatsApp clicks are measurable; the WhatsApp link appears only with a valid owner-supplied number. Tracking IDs and verification tokens were not invented.

International delivery remains remote from Indore, with existing original country-specific content. No duplicate city pages, unsupported overseas addresses or misleading hreflang were created. Existing `llms.txt` is supplementary, and makes no guarantee of search or AI recommendations.

The repository already had pre-rendering, sitemap generation, legacy forwarding pages, noindex private routes and bundle checks. Its static host uses client/meta-refresh forwarding for old routes, rather than true server redirects. A host with redirect configuration would be needed for HTTP 301 redirects. Dynamic routes may use the static 404 shell; verify production status behaviour separately from Vite preview.

## Publication and indexing

1. Confirm the public contact information and pending evidence in the private owner-review file. Company-reported estimates are presented on the financial overview page and in `llms.txt`; they are separate from the founder’s personal finances. No personal income or net-worth estimate is published without founder-specific documentation.
2. Configure the existing public Supabase/Turnstile/GA4 settings and server-side secrets using the setup documents. A GitHub Pages build serves static output; environment values must be available when building.
3. Verify the apex domain `scssoftwares.com` in Search Console, preferably through DNS. If using HTML verification, set the supplied public verification token and rebuild. Verify Bing with its supplied token or DNS.
4. Submit `https://scssoftwares.com/sitemap.xml`. Inspect the homepage, Indore page, founder profile, main service pages and Mr Bike Doctor case study. Request indexing after confirming crawlable HTML and canonical URLs. Submission does not guarantee indexing or ranking.
5. Confirm the real Business Profile's eligibility, name, address/service area, phone and categories. Use one accurate profile; remote-only availability must not be represented as a foreign office.
6. Test a designated real enquiry, backend persistence, owner alert, Turnstile rejection, consent behaviour and configured WhatsApp destination. Mark `contact_submitted` and other agreed completed actions as GA4 key events; distinguish clicks from submitted leads.

Official references checked for the implementation: [Google sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap), [Google AI search guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), [Business Profile representation rules](https://support.google.com/business/answer/3038177).

### Founder profile indexing

After the reviewed build is published, use the verified `scssoftwares.com` Domain property in Google Search Console:

1. Open **URL Inspection** and enter `https://scssoftwares.com/founder/rohan-sahu`.
2. Select **Test live URL**. Confirm the page is reachable, indexable, renders the founder text and photograph, and declares `https://scssoftwares.com/founder/rohan-sahu` as its canonical.
3. Confirm the sitemap lists `/founder/rohan-sahu`, then select **Request indexing** for the profile URL.
4. Check **Pages** and Search Console performance reports over the following weeks. A request is not a guarantee of indexing, rankings or a knowledge panel.

## 90-day organic growth plan

| Period | Work | Evidence to review |
| --- | --- | --- |
| Days 1–30 | Confirm business information and capabilities; verify Search Console/Bing; submit sitemap; test enquiry capture; review mobile performance and index coverage. | Indexed canonical pages, crawl errors, baseline non-brand impressions, form delivery and consent-respecting conversions. |
| Days 31–60 | Owner-review two practical articles: app cost drivers in India and local shop website planning. Add real examples and link to relevant services. Collect permission and evidence for the next case study. Improve Indore content from real enquiry questions. | Query relevance, engaged visits, qualified enquiries, article-to-service navigation and genuine evidence gathered. |
| Days 61–90 | Publish approved case material and a service-booking engineering article; refine pages receiving impressions but few useful visits. Build accurate business citations and pursue relevant editorial relationships. Expand a market only when original content and delivery evidence justify it. | Qualified leads by landing page, crawl/index trends, observed performance and changes against the first-month baseline. |

Articles need a truthful author/reviewer and actual publication date. Do not assign founder authorship without review. No rankings, traffic or revenue results are guaranteed.

## Validation and file inventory

Measured build, test, browser, performance and file results are recorded in `docs/IMPLEMENTATION_RESULTS.md`. Local raw logs and screenshots are in ignored `.review/`. This report distinguishes pre-existing work from this implementation; the repository already contained uncommitted Mr Bike Doctor files and generated output when work began.
