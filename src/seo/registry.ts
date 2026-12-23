import { COMPANY_ROUTES } from './companyRoutes';
/**
 * THE centralized, typed SEO registry.
 *
 * One entry per route the router can serve. Everything downstream reads from
 * here and nothing else:
 *   - the client `<Seo>` component (per-route document head)
 *   - `scripts/prerender.mjs` (build-time physical HTML + <head> injection)
 *   - `sitemap.xml` generation (indexable ∩ successfully prerendered)
 *   - the metadata/canonical/noindex/sitemap unit tests
 *
 * Adding a route to `App.tsx` without adding it here fails `registry.test.ts`.
 *
 * Phase 3B note: this module reads the two *metadata manifests*
 * (`@/content/services` and `@/content/locations`), never a page's body copy.
 * That is what lets the service and regional pages be split into route-level
 * chunks while their titles, descriptions, canonicals, JSON-LD and sitemap
 * entries stay available synchronously to every route.
 */

import {
  DEFAULT_SHARE_IMAGE,
  DEFAULT_SHARE_IMAGE_ALT,
  CONTACT,
  POSITIONING,
  SITE_NAME,
  TWITTER_HANDLE,
  canonicalUrl,
  assetUrl,
  normalizeCanonicalPath,
} from './site';
import {
  articleJsonLd,
  breadcrumbJsonLd,
  contactPageJsonLd,
  insightsHubJsonLd,
  organizationJsonLd,
  regionalServiceJsonLd,
  serviceJsonLd,
  webSiteJsonLd,
  type JsonLd,
} from './jsonld';
import { SERVICE_META, hubBreadcrumb, serviceBreadcrumb, servicesHubMeta } from '@/content/services';
import {
  LOCATION_META,
  locationBreadcrumb,
  locationsHubMeta,
  locationsHubBreadcrumb,
} from '@/content/locations';
import {
  INSIGHT_META,
  insightBreadcrumb,
  insightsHubBreadcrumb,
  insightsHubMeta,
} from '@/content/insights';
import { mrBikeDoctor, projectBreadcrumbs } from '@/content/mrBikeDoctor';
import { mrBikeDoctorJsonLd } from './mrBikeDoctor';

export type RobotsDirective = 'index,follow' | 'noindex,follow' | 'noindex,nofollow';

/**
 * Why a route is or is not indexable. Drives the sitemap and documents intent
 * so a later change cannot silently flip a private route into the index.
 */
export type Indexability =
  /** Public marketing/content page — belongs in the index and the sitemap. */
  | 'indexable'
  /** Public but no standalone search value (thin/placeholder/legal duplicate). */
  | 'noindex-utility'
  /** Staff-only or per-visitor private surface. */
  | 'noindex-private'
  /** Depends on a session/reference that only one visitor holds. */
  | 'noindex-session'
  /** A legacy path kept alive purely to forward to its replacement. */
  | 'redirect'
  /** The catch-all for paths the router does not know. */
  | 'not-found';

export interface OpenGraphMeta {
  title: string;
  description: string;
  type: 'website' | 'article' | 'profile';
  /** Absent for routes with no canonical (catch-all, private dynamic routes). */
  url: string | null;
  siteName: string;
  image: string;
  imageAlt: string;
  locale: string;
  profile?: { firstName: string; lastName: string };
}

export interface TwitterMeta {
  card: 'summary' | 'summary_large_image';
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  site: string;
  creator: string | null;
}

export interface RouteSeo {
  /** react-router path pattern, exactly as registered in App.tsx. */
  routePattern: string;
  /** Canonical, normalized path. Equal to routePattern for static routes. */
  canonicalPath: string;
  /**
   * Absolute canonical URL on the one production origin, or `null` when the
   * route must not advertise one: the catch-all (a single HTML file answers
   * many unknown URLs, so any canonical would be a lie) and the private
   * dynamic routes (noindex already, and their URLs carry a per-visitor
   * reference that does not belong in the head).
   */
  canonical: string | null;
  title: string;
  description: string;
  robots: RobotsDirective;
  indexability: Indexability;
  /** True when the build emits a physical HTML file for this path. */
  prerender: boolean;
  /** Sitemap priority; only read for indexable routes. */
  priority: number;
  og: OpenGraphMeta;
  twitter: TwitterMeta;
  /** Truthful structured data for this route, if any. */
  jsonLd: JsonLd[];
  /** Set only for `indexability: 'redirect'` entries. */
  redirectTo?: string;
}

interface RouteSpec {
  imagePath?: string;
  imageAlt?: string;
  profile?: { firstName: string; lastName: string };
  twitterCreator?: string | null;
  path: string;
  title: string;
  description: string;
  robots: RobotsDirective;
  indexability: Indexability;
  prerender: boolean;
  priority?: number;
  ogType?: OpenGraphMeta['type'];
  jsonLd?: JsonLd[];
  redirectTo?: string;
  /** Overrides for share cards when the page title is too long for one. */
  shareTitle?: string;
  /**
   * Explicit canonical target. Defaults to the route's own path; `null` omits
   * the canonical entirely. A redirect route points at its destination.
   */
  canonical?: string | null;
}

function buildRoute(spec: RouteSpec): RouteSeo {
  const canonicalPath = normalizeCanonicalPath(spec.path);
  const canonical =
    spec.canonical === null ? null : canonicalUrl(spec.canonical ?? canonicalPath);
  const shareTitle = spec.shareTitle ?? spec.title;
  return {
    routePattern: spec.path,
    canonicalPath,
    canonical,
    title: spec.title,
    description: spec.description,
    robots: spec.robots,
    indexability: spec.indexability,
    prerender: spec.prerender,
    priority: spec.priority ?? 0.5,
    og: {
      title: shareTitle,
      description: spec.description,
      type: spec.ogType ?? 'website',
      url: canonical,
      siteName: SITE_NAME,
      image: spec.imagePath ? assetUrl(spec.imagePath) : DEFAULT_SHARE_IMAGE,
      imageAlt: spec.imageAlt ?? DEFAULT_SHARE_IMAGE_ALT,
      locale: 'en_IN',
      ...(spec.profile ? { profile: spec.profile } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: shareTitle,
      description: spec.description,
      image: spec.imagePath ? assetUrl(spec.imagePath) : DEFAULT_SHARE_IMAGE,
      imageAlt: spec.imageAlt ?? DEFAULT_SHARE_IMAGE_ALT,
      site: TWITTER_HANDLE,
      creator: spec.twitterCreator === undefined ? TWITTER_HANDLE : spec.twitterCreator,
    },
    jsonLd: spec.jsonLd ?? [],
    ...(spec.redirectTo ? { redirectTo: normalizeCanonicalPath(spec.redirectTo) } : {}),
  };
}

/**
 * The `/services` hub. It lists every service and is the middle crumb in every
 * service page's `Home › Services › Service Name` trail, so it carries a
 * BreadcrumbList but no Service node — it describes no single service.
 */
const SERVICES_HUB_ROUTE: RouteSpec = {
  path: servicesHubMeta.path,
  title: servicesHubMeta.metaTitle,
  description: servicesHubMeta.metaDescription,
  shareTitle: servicesHubMeta.shareTitle,
  robots: 'index,follow',
  indexability: 'indexable',
  prerender: true,
  priority: 0.9,
  jsonLd: [breadcrumbJsonLd(hubBreadcrumb())],
};

/**
 * Every canonical service page: the software-development group, the AI group,
 * and the supporting design, cloud, delivery and growth pages.
 *
 * Title, description, Service JSON-LD and the BreadcrumbList all come from the
 * same content module the page body renders, so the metadata and the visible
 * page cannot describe different things.
 */
const CANONICAL_SERVICE_ROUTES: RouteSpec[] = SERVICE_META.map((service) => ({
  path: service.path,
  title: service.metaTitle,
  description: service.metaDescription,
  shareTitle: service.shareTitle,
  robots: 'index,follow',
  indexability: 'indexable',
  prerender: true,
  priority: service.priority,
  jsonLd: [
    serviceJsonLd({
      name: service.serviceName,
      serviceType: service.serviceType,
      description: service.metaDescription,
      path: service.path,
    }),
    breadcrumbJsonLd(serviceBreadcrumb(service)),
  ],
}));

/**
 * Every old `/gig/*` service URL, kept alive so existing links and bookmarks
 * still resolve. Nothing on the site links to them any more.
 *
 * Each one prerenders to the same forwarding stub `/consultation-form` uses: a
 * 200 response carrying `noindex,follow`, a canonical pointing at the
 * replacement, a meta refresh for clients without JavaScript, and a script
 * redirect for everyone else. They are excluded from the sitemap because
 * `indexableRoutes()` only accepts `indexability: 'indexable'`.
 */
const LEGACY_SERVICE_REDIRECTS: RouteSpec[] = [
  {
    path: '/gig/mobile-development',
    title: 'Mobile App Development Has Moved | SCS Softwares',
    description:
      'Our mobile app development service now lives at /services/mobile-app-development. You are being forwarded to the new page.',
    robots: 'noindex,follow',
    indexability: 'redirect',
    prerender: true,
    redirectTo: '/services/mobile-app-development',
    canonical: '/services/mobile-app-development',
  },
  {
    path: '/gig/web-development',
    title: 'Web Development Has Moved | SCS Softwares',
    description:
      'Our web development service now lives at /services/web-application-development. You are being forwarded to the new page.',
    robots: 'noindex,follow',
    indexability: 'redirect',
    prerender: true,
    redirectTo: '/services/web-application-development',
    canonical: '/services/web-application-development',
  },
  {
    path: '/gig/ui-ux-design',
    title: 'UI/UX Design Has Moved | SCS Softwares',
    description:
      'Our UI/UX design service now lives at /services/ui-ux-design. You are being forwarded to the new page.',
    robots: 'noindex,follow',
    indexability: 'redirect',
    prerender: true,
    redirectTo: '/services/ui-ux-design',
    canonical: '/services/ui-ux-design',
  },
  {
    path: '/gig/cloud-solutions',
    title: 'Cloud Solutions Has Moved | SCS Softwares',
    description:
      'Our cloud service now lives at /services/cloud-solutions. You are being forwarded to the new page.',
    robots: 'noindex,follow',
    indexability: 'redirect',
    prerender: true,
    redirectTo: '/services/cloud-solutions',
    canonical: '/services/cloud-solutions',
  },
  {
    path: '/gig/devops-services',
    title: 'DevOps Services Has Moved | SCS Softwares',
    description:
      'Our DevOps service now lives at /services/devops-engineering. You are being forwarded to the new page.',
    robots: 'noindex,follow',
    indexability: 'redirect',
    prerender: true,
    redirectTo: '/services/devops-engineering',
    canonical: '/services/devops-engineering',
  },
  {
    path: '/gig/digital-marketing',
    title: 'Digital Marketing Has Moved | SCS Softwares',
    description:
      'Our digital marketing support service now lives at /services/digital-marketing. You are being forwarded to the new page.',
    robots: 'noindex,follow',
    indexability: 'redirect',
    prerender: true,
    redirectTo: '/services/digital-marketing',
    canonical: '/services/digital-marketing',
  },
];

/**
 * The `/locations` hub. It explains that SCS Softwares is in Indore, India,
 * that international delivery is remote, and that a market page describes
 * service availability rather than a physical presence. Like the services hub
 * it carries a BreadcrumbList and nothing else: it describes no single service
 * and — deliberately — claims no location, so there is no Service node and no
 * LocalBusiness anywhere near it.
 */
const LOCATIONS_HUB_ROUTE: RouteSpec = {
  path: locationsHubMeta.path,
  title: locationsHubMeta.metaTitle,
  description: locationsHubMeta.metaDescription,
  shareTitle: locationsHubMeta.shareTitle,
  robots: 'index,follow',
  indexability: 'indexable',
  prerender: true,
  priority: 0.8,
  jsonLd: [breadcrumbJsonLd(locationsHubBreadcrumb())],
};

/**
 * The regional landing pages: one per active market.
 *
 * Each carries a Service node whose `areaServed` is a schema.org `Country` and
 * whose `provider` references the one India-based Organization node, plus the
 * `Home › Locations › Country` BreadcrumbList that matches the trail the page
 * renders. No hreflang: these are separate regional service pages, not
 * translations of one localized page.
 */
const LOCATION_ROUTES: RouteSpec[] = LOCATION_META.map((location) => ({
  path: location.path,
  title: location.metaTitle,
  description: location.metaDescription,
  shareTitle: location.shareTitle,
  robots: 'index,follow',
  indexability: 'indexable',
  prerender: true,
  priority: location.priority,
  jsonLd: [
    regionalServiceJsonLd({
      name: location.serviceName,
      serviceType: location.serviceType,
      description: location.metaDescription,
      path: location.path,
      countryName: location.countryName,
    }),
    breadcrumbJsonLd(locationBreadcrumb(location)),
  ],
}));

/**
 * The `/insights` hub. A `CollectionPage` and its breadcrumb — it describes no
 * single service and publishes no article of its own.
 */
const INSIGHTS_HUB_ROUTE: RouteSpec = {
  path: insightsHubMeta.path,
  title: insightsHubMeta.metaTitle,
  description: insightsHubMeta.metaDescription,
  shareTitle: insightsHubMeta.shareTitle,
  robots: 'index,follow',
  indexability: 'indexable',
  prerender: true,
  priority: 0.6,
  jsonLd: [
    insightsHubJsonLd({
      path: insightsHubMeta.path,
      name: insightsHubMeta.navLabel,
      description: insightsHubMeta.metaDescription,
    }),
    breadcrumbJsonLd(insightsHubBreadcrumb()),
  ],
};

/**
 * Every published article.
 *
 * `ogType` is `article` here rather than `website` — these are the only pages
 * on the site for which that is true.
 *
 * The `Article` node's `author` is a reference to the founder `Person` defined
 * on `/about`, and the page renders that same person's name, title and
 * photograph in a visible byline. Both halves of that claim have to stay true
 * together: never add an article whose `author` is someone who did not write
 * it, and never emit this markup for a page with no visible byline.
 */
const INSIGHT_ROUTES: RouteSpec[] = INSIGHT_META.map((insight) => ({
  path: insight.path,
  title: insight.metaTitle,
  description: insight.metaDescription,
  shareTitle: insight.shareTitle,
  robots: 'index,follow',
  indexability: 'indexable',
  prerender: true,
  priority: insight.priority,
  ogType: 'article',
  jsonLd: [
    articleJsonLd({
      headline: insight.navLabel,
      description: insight.metaDescription,
      path: insight.path,
      datePublished: insight.datePublished,
      dateModified: insight.dateModified,
    }),
    breadcrumbJsonLd(insightBreadcrumb(insight)),
  ],
}));

const ROUTE_SPECS: RouteSpec[] = [
  ...COMPANY_ROUTES.map(route => ({ ...route, robots: 'index,follow' as const, indexability: 'indexable' as const, prerender: true, priority: 0.7 })),
  {
    path: '/',
    title: 'SCS Softwares | Software, Apps & Website Development in Indore',
    description: POSITIONING,
    shareTitle: 'SCS Softwares — AI, Mobile & Custom Software Development',
    robots: 'index,follow',
    indexability: 'indexable',
    prerender: true,
    priority: 1.0,
    jsonLd: [organizationJsonLd(), webSiteJsonLd()],
  },
  {
    path: '/software-outsourcing',
    title: 'Software Development Outsourcing in India | SCS Softwares',
    description: 'Outsource custom software, mobile, web and SaaS development to an India-based team. Agree scope, reviews, engagement model and handover before work starts.',
    robots: 'index,follow',
    indexability: 'indexable',
    prerender: true,
    priority: 0.85,
    jsonLd: [
      serviceJsonLd({ name: 'Software Development Outsourcing', serviceType: 'Software Development Outsourcing', description: 'Remote software development outsourcing from Indore, India, for custom software, mobile, web, SaaS and AI projects.', path: '/software-outsourcing' }),
      breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Software outsourcing', path: '/software-outsourcing' }]),
    ],
  },
  {
    path: '/vendor-partnership',
    title: 'Software Vendor & White-Label Development Partner | SCS Softwares',
    description: 'Discuss software delivery, white-label development, staff augmentation or a long-term technology partnership with SCS Softwares in India.',
    robots: 'index,follow',
    indexability: 'indexable',
    prerender: true,
    priority: 0.85,
    jsonLd: [
      serviceJsonLd({ name: 'Software Vendor Partnership', serviceType: 'Software Development Partnership', description: 'White-label software development, project delivery and engineering capacity for agencies, IT companies, startups and enterprise teams.', path: '/vendor-partnership' }),
      breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Vendor partnership', path: '/vendor-partnership' }]),
    ],
  },
  {
    path: '/hire-developers',
    title: 'Hire Dedicated Software Developers in India | SCS Softwares',
    description: 'Enquire about remote contract developers, dedicated software developers, staff augmentation or a development team from SCS Softwares in India.',
    robots: 'index,follow',
    indexability: 'indexable',
    prerender: true,
    priority: 0.85,
    jsonLd: [
      serviceJsonLd({ name: 'Dedicated Software Developer Hiring', serviceType: 'Software Developer Hiring', description: 'Contract software developers, dedicated developers and staff augmentation for remote product teams.', path: '/hire-developers' }),
      breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Hire developers', path: '/hire-developers' }]),
    ],
  },
  {
    path: '/hire-react-native-developers',
    title: 'Hire React Native Developers in India | SCS Softwares',
    description: 'Discuss contract or dedicated React Native developers for an iOS and Android product, existing app, mobile feature or team augmentation need.',
    robots: 'index,follow',
    indexability: 'indexable',
    prerender: true,
    priority: 0.8,
    jsonLd: [
      serviceJsonLd({ name: 'React Native Developer Hiring', serviceType: 'React Native Development', description: 'Contract React Native developers for mobile product builds, app maintenance, features and team augmentation.', path: '/hire-react-native-developers' }),
      breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Hire developers', path: '/hire-developers' }, { name: 'Hire React Native developers', path: '/hire-react-native-developers' }]),
    ],
  },
  {
    path: '/case-studies',
    title: 'Software Development Case Study | SCS Softwares',
    description: 'Review a public software project by SCS Softwares: the Mr Bike Doctor customer and partner apps, website and platform workflows.',
    robots: 'index,follow',
    indexability: 'indexable',
    prerender: true,
    priority: 0.8,
    jsonLd: [breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Case studies', path: '/case-studies' }])],
  },
  {
    path: '/request-a-quote',
    title: 'Request a Software Development Quote | SCS Softwares',
    description: 'Continue to the SCS Softwares project enquiry form to share your software scope, service requirement and budget for a reviewed proposal.',
    robots: 'noindex,follow',
    indexability: 'redirect',
    prerender: true,
    redirectTo: '/contact',
    canonical: '/contact',
  },
  {
    path: '/staff-augmentation',
    title: 'Staff Augmentation Has Moved | SCS Softwares',
    description: 'Developer hiring, dedicated teams and staff augmentation are covered on the SCS Softwares developer hiring page.',
    robots: 'noindex,follow',
    indexability: 'redirect',
    prerender: true,
    redirectTo: '/hire-developers',
    canonical: '/hire-developers',
  },
  {
    path: '/dedicated-development-team',
    title: 'Dedicated Development Teams | SCS Softwares',
    description: 'Discuss a dedicated software development team on the SCS Softwares developer hiring page.',
    robots: 'noindex,follow',
    indexability: 'redirect',
    prerender: true,
    redirectTo: '/hire-developers',
    canonical: '/hire-developers',
  },
  {
    path: '/white-label-development',
    title: 'White-Label Software Development | SCS Softwares',
    description: 'Discuss white-label project delivery and vendor partnership on the SCS Softwares partner page.',
    robots: 'noindex,follow',
    indexability: 'redirect',
    prerender: true,
    redirectTo: '/vendor-partnership',
    canonical: '/vendor-partnership',
  },
  {
    path: '/startup-mvp-development',
    title: 'Startup MVP Development | SCS Softwares',
    description: 'Explore the SCS Softwares SaaS development page for product discovery, MVP builds and SaaS application development.',
    robots: 'noindex,follow',
    indexability: 'redirect',
    prerender: true,
    redirectTo: '/services/saas-development',
    canonical: '/services/saas-development',
  },
  {
    // Keep this company-story result distinct from Rohan's dedicated profile.
    // The Person node is defined on that profile, the single visible source for
    // his entity and name-focused search queries.
    path: '/about',
    title: 'About SCS Softwares | Our Company Story',
    description:
      'Learn about SCS Softwares, an Indore-based software company founded in 2022, and its approach to building mobile, web, SaaS and AI products.',
    robots: 'index,follow',
    indexability: 'indexable',
    prerender: true,
    priority: 0.8,
    jsonLd: [],
  },
  {
    path: '/contact',
    title: 'Contact SCS Softwares | Talk to Our India-Based Development Team',
    description:
      `Get in touch with SCS Softwares in Indore, India. Send us your project details through the contact form or email ${CONTACT.email}.`,
    robots: 'index,follow',
    indexability: 'indexable',
    prerender: true,
    priority: 0.8,
    jsonLd: [contactPageJsonLd('/contact')],
  },
  {
    path: '/products',
    title: 'Client Projects & Software Products | SCS Softwares',
    description:
      'Explore Mr Bike Doctor, a featured client project developed by SCS Softwares, Indore, alongside booking apps, business software and customisable products.',
    robots: 'index,follow',
    indexability: 'indexable',
    prerender: true,
    priority: 0.8,
  },
  {
    path: mrBikeDoctor.path,
    title: 'Mr Bike Doctor App Developer & Case Study | SCS Softwares Indore',
    description: 'Explore the Mr Bike Doctor platform developed and maintained by SCS Softwares, Indore, with technical management by Rohan Sahu: customer apps, partner workflows and website.',
    robots: 'index,follow',
    indexability: 'indexable',
    prerender: true,
    priority: 0.9,
    imagePath: `${mrBikeDoctor.assets}/mr-bike-doctor-platform-cover.webp`,
    imageAlt: 'Mr Bike Doctor original bike service platform banner',
    jsonLd: [...mrBikeDoctorJsonLd(), breadcrumbJsonLd(projectBreadcrumbs)],
  },
  {
    path: '/ProductDetailsPage',
    title: 'RoomJi — Room & Flat Booking App | SCS Softwares',
    description:
      'RoomJi is a room and flat booking app built by SCS Softwares in Indore, India: nearby property search, image galleries and online booking. We can tailor it to your brand.',
    robots: 'index,follow',
    indexability: 'indexable',
    prerender: true,
    priority: 0.6,
  },
  {
    path: '/project-analysis',
    title: 'Submit Project Requirements | SCS Softwares Indore',
    description:
      'Submit your software, mobile app or website requirements to SCS Softwares in Indore using our manual enquiry form. Our team will review your project.',
    robots: 'index,follow',
    indexability: 'indexable',
    prerender: true,
    priority: 0.9,
  },
  {
    path: '/schedule-call',
    title: 'Project Enquiry Form | SCS Softwares',
    description: 'Live consultation is temporarily paused. Continue to the manual project enquiry form to send your requirements to SCS Softwares.',
    robots: 'noindex,follow',
    indexability: 'redirect',
    prerender: true,
    redirectTo: '/contact',
    canonical: '/contact',
  },
  {
    path: '/careers',
    title: 'Careers at SCS Softwares | Developer & Design Jobs in Indore',
    description:
      'Open roles, internships and life inside the SCS Softwares office in Indore, India. See what we look for and how our hiring process works.',
    robots: 'index,follow',
    indexability: 'indexable',
    prerender: true,
    priority: 0.6,
  },
  SERVICES_HUB_ROUTE,
  ...CANONICAL_SERVICE_ROUTES,
  LOCATIONS_HUB_ROUTE,
  ...LOCATION_ROUTES,
  INSIGHTS_HUB_ROUTE,
  ...INSIGHT_ROUTES,
  {
    path: '/PrivacyPolicy',
    title: 'Privacy Policy | SCS Softwares',
    description:
      'How SCS Softwares collects, uses, stores and protects the information you send through this website, and how to contact us about your data.',
    robots: 'index,follow',
    indexability: 'indexable',
    prerender: true,
    priority: 0.3,
  },
  {
    path: '/TermsAndConditions',
    title: 'Terms and Conditions | SCS Softwares',
    description:
      'The terms that apply when you use the SCS Softwares website and the services offered through it, including user responsibilities and limits of liability.',
    robots: 'index,follow',
    indexability: 'indexable',
    prerender: true,
    priority: 0.3,
  },

  // ---- Public, prerendered, but deliberately kept out of the index ----
  {
    // Was an empty placeholder kept out of the index so it could not be crawled
    // as thin content. The real section now exists at `/insights`, so this
    // forwards there instead — the same 200 + noindex + canonical-to-the-target
    // stub the old `/gig/*` paths use, because GitHub Pages cannot emit a 301.
    path: '/BlogPage',
    title: 'Insights Have Moved | SCS Softwares',
    description:
      'The SCS Softwares insights section now lives at /insights. You are being forwarded to the new page.',
    robots: 'noindex,follow',
    indexability: 'redirect',
    prerender: true,
    redirectTo: '/insights',
    canonical: '/insights',
  },
  {
    path: '/ApplicationForm',
    title: 'Job Application Form | SCS Softwares',
    description:
      'Apply for a role at SCS Softwares. This form sends your details straight to our hiring team in Indore, India.',
    robots: 'noindex,nofollow',
    indexability: 'noindex-private',
    prerender: true,
  },
  {
    path: '/project-analysis/result',
    title: 'Your Project Analysis | SCS Softwares',
    description:
      'Your indicative project estimate. This result belongs to your browser session and is not a public page.',
    robots: 'noindex,nofollow',
    indexability: 'noindex-session',
    prerender: true,
  },
  {
    path: '/consultation-form',
    title: 'Book a Consultation | SCS Softwares',
    description: 'Send your requirements through the SCS Softwares manual enquiry form.',
    robots: 'noindex,follow',
    indexability: 'redirect',
    prerender: true,
    redirectTo: '/contact',
    // Point crawlers at the page that replaced this one, not back at itself.
    canonical: '/contact',
  },

  ...LEGACY_SERVICE_REDIRECTS,

  // ---- Dynamic / private: served by the 404.html SPA fallback ----
  {
    path: '/ai-consultation/:meetingReference',
    title: 'AI Video Consultation | SCS Softwares',
    description:
      'Your private AI video consultation room. Access needs the meeting reference that was issued to you.',
    robots: 'noindex,nofollow',
    indexability: 'noindex-session',
    prerender: false,
    canonical: null,
  },
  {
    path: '/admin',
    title: 'Admin | SCS Softwares',
    description: 'Internal SCS Softwares dashboard. Staff sign-in required.',
    robots: 'noindex,nofollow',
    indexability: 'noindex-private',
    prerender: false,
    canonical: null,
  },
  {
    path: '/admin/login',
    title: 'Admin Sign In | SCS Softwares',
    description: 'Internal SCS Softwares dashboard sign-in. Staff only.',
    robots: 'noindex,nofollow',
    indexability: 'noindex-private',
    prerender: false,
    canonical: null,
  },
  {
    path: '/admin/leads/:id',
    title: 'Lead Detail | SCS Softwares',
    description: 'Internal SCS Softwares lead record. Staff only.',
    robots: 'noindex,nofollow',
    indexability: 'noindex-private',
    prerender: false,
    canonical: null,
  },
  {
    path: '*',
    title: 'Page Not Found | SCS Softwares',
    description:
      'We could not find that page. Head back to the SCS Softwares homepage or tell us what you were looking for.',
    robots: 'noindex,nofollow',
    indexability: 'not-found',
    prerender: false,
    canonical: null,
  },
];

/** Every route, keyed by its react-router pattern. */
export const ROUTE_SEO: Record<string, RouteSeo> = Object.fromEntries(
  ROUTE_SPECS.map((spec) => [spec.path, buildRoute(spec)]),
);

export const ALL_ROUTES: RouteSeo[] = ROUTE_SPECS.map((spec) => ROUTE_SEO[spec.path]);

export const NOT_FOUND_SEO = ROUTE_SEO['*'];

/** Site-wide defaults, used for `index.html` and as the last-resort fallback. */
export const DEFAULT_SEO = ROUTE_SEO['/'];

/** Routes the build must emit a physical HTML file for. */
export function prerenderRoutes(): RouteSeo[] {
  return ALL_ROUTES.filter((route) => route.prerender);
}

/** Routes eligible for `sitemap.xml` before the prerender result is known. */
export function indexableRoutes(): RouteSeo[] {
  return ALL_ROUTES.filter(
    (route) => route.indexability === 'indexable' && route.robots === 'index,follow' && route.prerender,
  );
}

/** True for any pattern that contains a react-router parameter or wildcard. */
export function isDynamicPattern(pattern: string): boolean {
  return pattern.includes(':') || pattern.includes('*');
}

/**
 * Resolve the SEO record for a live pathname, including dynamic segments.
 * Falls back to the not-found record, which is `noindex,nofollow` — so an
 * unregistered path can never be served as indexable.
 */
export function matchRouteSeo(pathname: string): RouteSeo {
  const path = normalizeCanonicalPath(pathname);

  const exact = ALL_ROUTES.find((route) => !isDynamicPattern(route.routePattern) && route.canonicalPath === path);
  if (exact) return exact;

  if (path === '/ai-consultation' || path.startsWith('/ai-consultation/')) {
    return ROUTE_SEO['/ai-consultation/:meetingReference'];
  }
  if (path.startsWith('/admin/leads/')) return ROUTE_SEO['/admin/leads/:id'];
  if (path === '/admin' || path.startsWith('/admin/')) return ROUTE_SEO['/admin'];

  return NOT_FOUND_SEO;
}

/**
 * Canonical URL a live pathname should advertise, or `null` when it must not
 * advertise one (unknown paths and the private dynamic routes).
 */
export function canonicalFor(pathname: string): string | null {
  return matchRouteSeo(pathname).canonical;
}
