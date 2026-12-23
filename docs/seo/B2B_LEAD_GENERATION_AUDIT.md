# SCS Softwares B2B lead generation audit

Audit date: 23 December 2026
Scope: repository routes, SEO registry, homepage, enquiry handling, analytics and the public production crawl.

## Findings

| Area | Current state | Action |
| --- | --- | --- |
| Homepage conversion | The English hero described project requirements and linked to contact and products. It did not give vendor partners or developer hiring a direct path. Three generic portfolio cards described ecommerce, healthcare and fintech work without public project evidence. | Use a B2B technology partner message, add dedicated consultation, hiring and partnership CTAs, and remove unsupported portfolio examples. |
| Service SEO | Custom software, mobile apps, SaaS, AI voice agents and the Indore market already have canonical, prerendered service pages. Nine international market pages already explain remote delivery. | Keep those as authoritative service and location pages; do not create thin keyword-swapped copies. |
| B2B engagement SEO | No dedicated outsourcing, partner or developer hiring routes were registered. | Add three pages for distinct buying intents and one focused React Native hiring page. Route overlapping staff augmentation, dedicated team and white-label URLs to the relevant canonical page. |
| Enquiry delivery | Contact and consultation flows use the `submit-lead` Supabase Edge Function with server-side Turnstile verification, honeypot checks, rate limiting, atomic lead persistence and Resend owner alerts. Contact has a legacy EmailJS fallback when the secure configuration is absent. An admin lead dashboard already exists. | Reuse this pipeline for B2B forms, make route-specific required fields enforceable server-side and add privacy-safe campaign attribution to persisted metadata. |
| Lead stages | The dashboard supports New, Contacted, Qualified, Proposal sent and terminal `hired` / `closed` states. | Present the terminal stages as Won / Lost so the pipeline fits project and vendor enquiries as well as hiring. |
| Analytics | GA4 is consent-gated; route views and coarse acquisition source are tracked. Existing conversion event names do not cover the requested B2B funnel, and UTM context is not stored with a lead. | Add the requested privacy-safe event names and store sanitized first-touch UTM values, landing path and referrer hostname on the lead. |
| Case studies | Mr Bike Doctor already has a detailed public project page, original screenshots and links to client-operated references. No client-confirmed business outcome metrics are published. | Add a case-study index around this project. Keep outcomes factual and do not add unsupported impact numbers or testimonials. |

## Keyword and page map

The page labels below reflect observed intent and likely relative competition, not measured search volume. Exact monthly demand and organic keyword difficulty require a Google Ads Keyword Planner account and a market-specific seed export (and should be checked against Search Console once available). Google describes Keyword Planner as a source for search estimates and bid costs; Google Trends is relative interest, not volume. See [Google Ads Keyword Planner](https://support.google.com/google-ads/answer/7337243?hl=en-IN) and [Google Search Central's Trends guidance](https://developers.google.com/search/docs/monitor-debug/trends-start).

| Keyword group | Authoritative page | Demand / competition / intent (directional) |
| --- | --- | --- |
| Software Development Outsourcing Company India; IT Outsourcing Company India; Offshore Software Development Company; Software Development Vendor India; Software Outsourcing Partner for Companies | `/software-outsourcing` | Established category demand; high generic competition; high commercial intent. |
| Technology Partner for Startups; White Label Software Development Company | `/vendor-partnership` | Lower-volume, specific B2B intent; medium to high competition; high commercial intent. |
| Hire Dedicated Software Developers India; Hire Remote Mobile App Developers; Hire Contract Software Developers; IT Staff Augmentation Services; Dedicated Development Team India | `/hire-developers` | Established hiring demand; high competition on broad terms and stronger qualification on role / engagement modifiers; very high transactional intent. |
| Hire React Native Developers | `/hire-react-native-developers` | Narrower role-specific demand; high competition on the exact hire phrase; very high transactional intent. |
| Custom Software Development Company | `/services/custom-software-development` | Established demand; high competition; high commercial intent. |
| Mobile App Development Company India | `/services/mobile-app-development` | Established demand; high competition; high commercial intent. |
| AI Voice Agent Development Company | `/services/ai-voice-agent-development` | Emerging, more specific demand; moderate competition; high commercial intent. |
| AI Interview Software Development | `/services/ai-development` | Niche / uncertain demand and intent; moderate competition. Do not create a separate page until a genuine service offer and supporting examples are confirmed. |
| Startup MVP Development Services; SaaS Application Development Company | `/services/saas-development` | Established product-building demand; high competition; high commercial intent. |
| Software Development Company in Indore; Mobile App Development Company in Indore; IT Outsourcing Company Indore; Hire Software Developers in Indore | `/locations/indore` | Local demand is smaller but geographically qualified; local competition is more attainable; high intent. |
| Country-qualified outsourcing and development searches | Existing `/locations/*` pages for markets SCS serves remotely | Market-level competition varies. Keep country pages only where the existing page explains a real remote engagement context. |
| Request a quote | `/contact` | Transactional; route `/request-a-quote` forwards to this shared, validated enquiry destination. |
| Public project proof | `/case-studies` → existing Mr Bike Doctor project | Branded / proof intent; use the real client project and no invented outcome figures. |

## Measurement and deployment notes

- Search Console query and page reports should be reviewed after the new pages have been crawled. They provide first-party impression, click and query data for this domain.
- Keyword Planner results should be exported for India, US, UK, UAE, Canada, Australia and Singapore separately before committing to volume or difficulty claims.
- Form UI, build-time prerendering, server-side validation tests and analytics event allowlists can be verified from this workspace. Production email delivery and database persistence require a controlled submission against the configured Supabase project; they are not claimed verified by a local test.
- Off-page work: request appropriate client approval for a public reference or link, maintain accurate Google Business Profile information for the Indore office, and earn relevant partner / directory links. Do not buy generic links or publish unsupported client claims.
