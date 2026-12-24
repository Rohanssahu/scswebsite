import { COMPANY_ROUTES } from './companyRoutes';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  ALL_ROUTES,
  NOT_FOUND_SEO,
  ROUTE_SEO,
  canonicalFor,
  indexableRoutes,
  isDynamicPattern,
  matchRouteSeo,
  prerenderRoutes,
  type RouteSeo,
} from './registry';
import { CONTACT, FOUNDER, FOUNDING_YEAR, POSITIONING, SITE_ORIGIN } from './site';
import { FOUNDER_ID, ORGANIZATION_ID } from './jsonld';
import { serviceBreadcrumb } from '@/content/services';
import { SERVICE_CONTENT } from '@/content/services/all';
import { LOCATIONS_HUB_PATH, locationBreadcrumb, locationsHubBreadcrumb } from '@/content/locations';
import { LOCATION_CONTENT, locationsHub } from '@/content/locations/all';

const APP_SOURCE = readFileSync(new URL('../App.tsx', import.meta.url), 'utf8');

/**
 * Every `path="…"` the router registers, as react-router patterns. In App.tsx
 * the attribute appears only on <Route> elements, several of which span lines,
 * so this matches the attribute rather than the opening tag.
 */
function routerPaths(): string[] {
  const declared = [...APP_SOURCE.matchAll(/\bpath="([^"]+)"/g)].map((m) => m[1]);
  // `/admin` is a layout route whose children are declared relatively.
  return declared.map((path) => (path.startsWith('/') || path === '*' ? path : `/admin/${path}`));
}

describe('route metadata', () => {
  it('registers every route the router serves', () => {
    for (const path of routerPaths()) {
      expect(ROUTE_SEO[path], `no SEO entry for router path "${path}"`).toBeDefined();
    }
    // The /admin index route has no `path` attribute of its own.
    expect(ROUTE_SEO['/admin']).toBeDefined();
  });

  it('serves no route the router does not know', () => {
    const known = new Set([...routerPaths(), '/admin']);
    for (const route of ALL_ROUTES) {
      expect(known.has(route.routePattern), `registry has orphan route "${route.routePattern}"`).toBe(true);
    }
  });

  it('gives every route a non-empty title and description', () => {
    for (const route of ALL_ROUTES) {
      expect(route.title.length, route.routePattern).toBeGreaterThan(10);
      expect(route.description.length, route.routePattern).toBeGreaterThan(40);
    }
  });

  it('gives every route a unique title', () => {
    const titles = ALL_ROUTES.map((route) => route.title);
    expect(new Set(titles).size).toBe(titles.length);
  });

  it('gives every route a unique description', () => {
    const descriptions = ALL_ROUTES.map((route) => route.description);
    expect(new Set(descriptions).size).toBe(descriptions.length);
  });

  it('keeps indexable titles and descriptions inside search-result limits', () => {
    for (const route of indexableRoutes()) {
      expect(route.title.length, `${route.routePattern} title`).toBeLessThanOrEqual(75);
      expect(route.description.length, `${route.routePattern} description`).toBeLessThanOrEqual(190);
    }
  });

  it('carries complete Open Graph and Twitter metadata everywhere', () => {
    for (const route of ALL_ROUTES) {
      expect(route.og.title).toBeTruthy();
      expect(route.og.description).toBeTruthy();
      expect(route.og.siteName).toBe('SCS Softwares');
      expect(route.og.image.startsWith(`${SITE_ORIGIN}/images/`)).toBe(true);
      expect(route.og.imageAlt).toBeTruthy();
      expect(route.twitter.card).toBe('summary_large_image');
      expect(route.twitter.title).toBeTruthy();
      expect(route.twitter.description).toBeTruthy();
      expect(route.twitter.site).toBe('@scssoftwares');
    }
  });

  it('uses the agreed positioning line as the homepage description', () => {
    expect(ROUTE_SEO['/'].description).toBe(POSITIONING);
  });

  it('never claims a foreign office or a guaranteed result', () => {
    const forbidden = [
      /\boffices? in (?:the )?(?:USA|UK|Canada|Australia|Germany|Netherlands|Singapore|UAE|Turkey|Dubai|London|New York)/i,
      /\bguarantee/i,
      /\b\d+\+? (?:happy )?clients\b/i,
      /\b\d+% satisfaction/i,
      /\b\d+\+ years\b/i,
      /\b(?:award-winning|no\.?\s?1|#1)\b/i,
    ];
    for (const route of ALL_ROUTES) {
      for (const pattern of forbidden) {
        expect(route.title, route.routePattern).not.toMatch(pattern);
        expect(route.description, route.routePattern).not.toMatch(pattern);
      }
    }
  });
});

describe('canonical discipline', () => {
  it('puts every canonical on the single production origin', () => {
    for (const route of ALL_ROUTES) {
      if (route.canonical === null) continue;
      expect(route.canonical.startsWith(`${SITE_ORIGIN}/`)).toBe(true);
      expect(route.canonical).not.toContain('www.');
      expect(route.canonical).not.toContain('github.io');
    }
  });

  it('self-canonicalises every static route that advertises a canonical', () => {
    for (const route of ALL_ROUTES) {
      if (route.canonical === null) continue; // covered by the null-canonical test below
      if (isDynamicPattern(route.routePattern) || route.indexability === 'redirect') continue;
      expect(route.canonical).toBe(
        route.canonicalPath === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${route.canonicalPath}`,
      );
    }
  });

  it('points the legacy consultation path at its replacement', () => {
    const route = ROUTE_SEO['/consultation-form'];
    expect(route.indexability).toBe('redirect');
    expect(route.redirectTo).toBe('/contact');
    expect(route.canonical).toBe(`${SITE_ORIGIN}/contact`);
  });

  it('forwards every migrated gig path to its canonical service page', () => {
    const migrations: [string, string][] = [
      ['/gig/web-development', '/services/web-application-development'],
      ['/gig/mobile-development', '/services/mobile-app-development'],
      ['/gig/ui-ux-design', '/services/ui-ux-design'],
      ['/gig/cloud-solutions', '/services/cloud-solutions'],
      ['/gig/devops-services', '/services/devops-engineering'],
      ['/gig/digital-marketing', '/services/digital-marketing'],
    ];
    for (const [from, to] of migrations) {
      const route = ROUTE_SEO[from];
      expect(route.indexability, from).toBe('redirect');
      expect(route.robots, from).toBe('noindex,follow');
      expect(route.prerender, from).toBe(true);
      expect(route.redirectTo, from).toBe(to);
      expect(route.canonical, from).toBe(`${SITE_ORIGIN}${to}`);
      // Still routable, still absent from the sitemap.
      expect(indexableRoutes().map((r) => r.canonicalPath)).not.toContain(from);
    }
  });

  it('keeps commercial landing pages focused and sends overlapping labels to one canonical page', () => {
    const aliases: [string, string][] = [
      ['/request-a-quote', '/contact'],
      ['/staff-augmentation', '/hire-developers'],
      ['/dedicated-development-team', '/hire-developers'],
      ['/white-label-development', '/vendor-partnership'],
      ['/startup-mvp-development', '/services/saas-development'],
    ];
    for (const [from, to] of aliases) {
      expect(ROUTE_SEO[from].indexability, from).toBe('redirect');
      expect(ROUTE_SEO[from].robots, from).toBe('noindex,follow');
      expect(ROUTE_SEO[from].canonical, from).toBe(`${SITE_ORIGIN}${to}`);
    }
    for (const path of [
      '/software-outsourcing',
      '/vendor-partnership',
      '/hire-developers',
      '/hire-react-native-developers',
      '/case-studies',
    ]) {
      expect(ROUTE_SEO[path].indexability, path).toBe('indexable');
      expect(ROUTE_SEO[path].canonical, path).toBe(`${SITE_ORIGIN}${path}`);
    }
  });

  it('emits no canonical where a single document answers many URLs', () => {
    for (const pattern of ['*', '/ai-consultation/:meetingReference', '/admin', '/admin/login', '/admin/leads/:id']) {
      expect(ROUTE_SEO[pattern].canonical, pattern).toBeNull();
    }
    expect(canonicalFor('/ai-consultation/ABC123')).toBeNull();
    expect(canonicalFor('/anything-unknown')).toBeNull();
  });

  it('resolves a live pathname to its canonical regardless of slash or query', () => {
    expect(canonicalFor('/about/')).toBe(`${SITE_ORIGIN}/about`);
    expect(canonicalFor('/project-analysis?method=manual')).toBe(`${SITE_ORIGIN}/project-analysis`);
    expect(canonicalFor('/')).toBe(`${SITE_ORIGIN}/`);
  });
});

describe('noindex routes', () => {
  const noindex = (path: string): RouteSeo => matchRouteSeo(path);

  it('blocks the whole admin dashboard', () => {
    for (const path of ['/admin', '/admin/', '/admin/login', '/admin/leads/42', '/admin/anything/deep']) {
      expect(noindex(path).robots, path).toBe('noindex,nofollow');
    }
  });

  it('blocks every AI consultation room', () => {
    for (const path of ['/ai-consultation', '/ai-consultation/ABC123', '/ai-consultation/ABC123/extra']) {
      expect(noindex(path).robots, path).toBe('noindex,nofollow');
    }
  });

  it('blocks the session-scoped analysis result and the job application form', () => {
    expect(noindex('/project-analysis/result').robots).toBe('noindex,nofollow');
    expect(noindex('/project-analysis/result').indexability).toBe('noindex-session');
    expect(noindex('/ApplicationForm').robots).toBe('noindex,nofollow');
    expect(noindex('/ApplicationForm').indexability).toBe('noindex-private');
  });

  it('falls back to noindex,nofollow for an unknown route', () => {
    for (const path of ['/nope', '/blogs', '/QRMenuDetailsPage', '/a/b/c']) {
      expect(noindex(path), path).toBe(NOT_FOUND_SEO);
      expect(noindex(path).robots).toBe('noindex,nofollow');
    }
  });

  it('forwards the old /BlogPage placeholder to the real /insights section', () => {
    // It used to be an empty page held out of the index. Now that /insights
    // exists it must forward there — noindex so the stub itself is dropped,
    // follow so the link is passed on, and canonical pointing at the
    // destination rather than back at itself.
    const blog = ROUTE_SEO['/BlogPage'];
    expect(blog.robots).toBe('noindex,follow');
    expect(blog.indexability).toBe('redirect');
    expect(blog.redirectTo).toBe('/insights');
    expect(blog.canonical).toBe('https://scssoftwares.com/insights');
    expect(ROUTE_SEO['/insights'].indexability).toBe('indexable');
  });

  it('leaves the analysis start page indexable, unlike its result page', () => {
    expect(noindex('/project-analysis').robots).toBe('index,follow');
  });

  it('uses index,follow for every public page and nothing else', () => {
    for (const route of ALL_ROUTES) {
      if (route.indexability === 'indexable') expect(route.robots, route.routePattern).toBe('index,follow');
      else expect(route.robots, route.routePattern).not.toBe('index,follow');
    }
  });
});

describe('sitemap route matching', () => {
  it('includes only indexable, prerendered, index,follow routes', () => {
    for (const route of indexableRoutes()) {
      expect(route.indexability).toBe('indexable');
      expect(route.robots).toBe('index,follow');
      expect(route.prerender).toBe(true);
    }
  });

  it('excludes every private, session, redirect and placeholder route', () => {
    const paths = indexableRoutes().map((route) => route.canonicalPath);
    for (const excluded of [
      '/admin',
      '/admin/login',
      '/gig/web-development',
      '/gig/mobile-development',
      '/gig/ui-ux-design',
      '/gig/cloud-solutions',
      '/gig/devops-services',
      '/gig/digital-marketing',
      '/ai-consultation/:meetingReference',
      '/project-analysis/result',
      '/ApplicationForm',
      '/BlogPage',
      '/consultation-form',
      '/*',
    ]) {
      expect(paths).not.toContain(excluded);
    }
  });

  it('matches the known set of public URLs exactly', () => {
    expect(indexableRoutes().map((route) => route.canonicalPath).sort()).toEqual(
      [
        '/',
        ...COMPANY_ROUTES.map(route => route.path),
        '/PrivacyPolicy',
        '/ProductDetailsPage',
        '/TermsAndConditions',
        '/about',
        '/careers',
        '/case-studies',
        '/contact',
        '/hire-developers',
        '/hire-react-native-developers',
        '/insights',
        '/insights/ai-voice-agent-production-checklist',
        '/insights/how-to-estimate-an-ai-app-project',
        '/products',
        '/products/mr-bike-doctor',
        '/project-analysis',
        '/services',
        '/services/ai-automation-integration',
        '/services/ai-development',
        '/services/ai-video-consultation-agents',
        '/services/ai-voice-agent-development',
        '/services/cloud-solutions',
        '/services/conversational-ai-development',
        '/services/custom-software-development',
        '/services/devops-engineering',
        '/services/digital-marketing',
        '/services/machine-learning-development',
        '/services/mobile-app-development',
        '/services/saas-development',
        '/services/software-modernization',
        '/services/ui-ux-design',
        '/services/web-application-development',
        '/software-outsourcing',
        '/vendor-partnership',
        '/locations',
        '/locations/united-states',
        '/locations/united-kingdom',
        '/locations/united-arab-emirates',
        '/locations/canada',
        '/locations/australia',
        '/locations/singapore',
        '/locations/germany',
        '/locations/netherlands',
        '/locations/turkey',
      ].sort(),
    );
  });

  it('lists no duplicate canonical URLs', () => {
    const canonicals = indexableRoutes().map((route) => route.canonical);
    expect(new Set(canonicals).size).toBe(canonicals.length);
  });

  it('never prerenders a dynamic pattern', () => {
    for (const route of prerenderRoutes()) {
      expect(isDynamicPattern(route.routePattern), route.routePattern).toBe(false);
    }
  });

  it('prerenders every indexable route', () => {
    for (const route of ALL_ROUTES) {
      if (route.indexability === 'indexable') expect(route.prerender, route.routePattern).toBe(true);
    }
  });
});

describe('structured data', () => {
  it('defines the SCS Organization and WebSite on the homepage only', () => {
    expect(ROUTE_SEO['/'].jsonLd.map((node) => node['@type'])).toEqual(['Organization', 'WebSite']);
    for (const route of ALL_ROUTES) {
      if (route.routePattern === '/') continue;
      expect(route.jsonLd.some((node) => node['@id'] === ORGANIZATION_ID), route.routePattern).toBe(false);
      expect(route.jsonLd.some((node) => node['@id'] === `${SITE_ORIGIN}/#website`), route.routePattern).toBe(false);
    }
  });

  it('leaves no indexable page under /gig — they are all forwarding stubs now', () => {
    const gigRoutes = ALL_ROUTES.filter((route) => route.canonicalPath.startsWith('/gig/'));
    expect(gigRoutes).toHaveLength(6);
    for (const route of gigRoutes) {
      expect(route.indexability, route.canonicalPath).toBe('redirect');
      expect(route.jsonLd, route.canonicalPath).toHaveLength(0);
      expect(route.redirectTo?.startsWith('/services/'), route.canonicalPath).toBe(true);
    }
  });

  it('puts a Service and a BreadcrumbList node on each canonical service page', () => {
    const servicePages = ALL_ROUTES.filter((route) => route.canonicalPath.startsWith('/services/'));
    expect(servicePages).toHaveLength(SERVICE_CONTENT.length);
    expect(SERVICE_CONTENT).toHaveLength(15);
    for (const route of servicePages) {
      expect(route.jsonLd.map((node) => node['@type']), route.canonicalPath).toEqual(['Service', 'BreadcrumbList']);
      expect(route.jsonLd[0].url).toBe(route.canonical);
    }
  });

  it('matches every Service node to the page copy it describes', () => {
    for (const service of SERVICE_CONTENT) {
      const route = ROUTE_SEO[service.path];
      expect(route.title).toBe(service.metaTitle);
      expect(route.description).toBe(service.metaDescription);
      const node = route.jsonLd[0] as { name: string; serviceType: string; description: string };
      expect(node.name).toBe(service.serviceName);
      expect(node.serviceType).toBe(service.serviceType);
      expect(node.description).toBe(service.metaDescription);
    }
  });

  it('gives every BreadcrumbList the same trail the page renders, ending on itself', () => {
    for (const service of SERVICE_CONTENT) {
      const crumbs = serviceBreadcrumb(service);
      const node = ROUTE_SEO[service.path].jsonLd[1] as {
        itemListElement: { position: number; name: string; item: string }[];
      };
      expect(node.itemListElement).toHaveLength(crumbs.length);
      node.itemListElement.forEach((element, index) => {
        expect(element.position).toBe(index + 1);
        expect(element.name).toBe(crumbs[index].name);
        expect(element.item).toBe(
          crumbs[index].path === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${crumbs[index].path}`,
        );
      });
      expect(node.itemListElement[0].name).toBe('Home');
      expect(node.itemListElement.at(-1)?.item).toBe(ROUTE_SEO[service.path].canonical);
    }
  });

  it('emits a BreadcrumbList only where a visible breadcrumb trail is rendered', () => {
    // The three hubs and every page under them render a trail; nothing else
    // does. Google requires the markup to describe a trail the reader can see,
    // so this list and the components that render `<Breadcrumbs>` must agree.
    for (const route of ALL_ROUTES) {
      const hasBreadcrumb = route.jsonLd.some((node) => node['@type'] === 'BreadcrumbList');
      const rendersTrail =
        COMPANY_ROUTES.some(page => page.path === route.canonicalPath) ||
        route.canonicalPath === '/services' ||
        route.canonicalPath.startsWith('/services/') ||
        route.canonicalPath === '/locations' ||
        route.canonicalPath.startsWith('/locations/') ||
        route.canonicalPath === '/insights' ||
        route.canonicalPath === '/case-studies' ||
        route.canonicalPath === '/software-outsourcing' ||
        route.canonicalPath === '/vendor-partnership' ||
        route.canonicalPath === '/hire-developers' ||
        route.canonicalPath === '/hire-react-native-developers' ||
        route.canonicalPath === '/products/mr-bike-doctor' ||
        route.canonicalPath.startsWith('/insights/');
      expect(hasBreadcrumb, route.routePattern).toBe(rendersTrail);
    }
  });

  it('gives the services hub a BreadcrumbList but no Service node', () => {
    const hub = ROUTE_SEO['/services'];
    expect(hub.indexability).toBe('indexable');
    expect(hub.prerender).toBe(true);
    expect(hub.jsonLd.map((node) => node['@type'])).toEqual(['BreadcrumbList']);
    const trail = hub.jsonLd[0] as { itemListElement: { name: string; item: string }[] };
    expect(trail.itemListElement.map((item) => item.name)).toEqual(['Home', 'Services']);
    expect(trail.itemListElement.at(-1)?.item).toBe(hub.canonical);
  });

  it('routes every service breadcrumb through the hub', () => {
    for (const service of SERVICE_CONTENT) {
      const trail = ROUTE_SEO[service.path].jsonLd[1] as { itemListElement: { name: string; item: string }[] };
      expect(trail.itemListElement.map((item) => item.name), service.path).toEqual([
        'Home',
        'Services',
        service.navLabel,
      ]);
      expect(trail.itemListElement[1].item).toBe(ROUTE_SEO['/services'].canonical);
    }
  });

  it('contains no rating, review, award or headcount claim', () => {
    // Property names and @type values only: a description may legitimately use
    // the English word "review" (a security review is a service we perform),
    // but the markup must never carry a `review` or `aggregateRating` node.
    const forbidden = ['aggregateRating', 'review', 'reviews', 'award', 'awards', 'numberOfEmployees', 'hasCredential'];
    const walk = (node: unknown, where: string): void => {
      if (Array.isArray(node)) {
        node.forEach((child, index) => walk(child, `${where}[${index}]`));
        return;
      }
      if (!node || typeof node !== 'object') return;
      for (const [key, value] of Object.entries(node as Record<string, unknown>)) {
        expect(forbidden, `${where}.${key}`).not.toContain(key.toLowerCase().replace(/^@/, ''));
        if (key === '@type') {
          expect(
            ['AggregateRating', 'Review', 'Rating'].includes(String(value)),
            `${where} declares @type ${String(value)}`,
          ).toBe(false);
        }
        walk(value, `${where}.${key}`);
      }
    };
    for (const route of ALL_ROUTES) walk(route.jsonLd, route.routePattern);
  });

  it('uses only the public contact details', () => {
    const organization = ROUTE_SEO['/'].jsonLd[0] as {
      email: string;
      foundingDate: string;
      address: { addressLocality: string; addressCountry: string };
    };
    expect(organization.email).toBe(CONTACT.email);
    expect(organization).not.toHaveProperty('telephone');
    expect(organization.address.addressLocality).toBe('Indore');
    expect(organization.address.addressCountry).toBe('IN');
    expect(organization.foundingDate).toBe('2022');
  });

  it('states one founding date and one founding location, everywhere', () => {
    expect(FOUNDING_YEAR).toBe(2022);
    const organization = ROUTE_SEO['/'].jsonLd[0] as {
      foundingDate: string;
      foundingLocation: {
        '@type': string;
        name: string;
        address: { addressLocality: string; addressRegion: string; addressCountry: string };
      };
    };
    expect(organization.foundingDate).toBe(String(FOUNDING_YEAR));
    expect(organization.foundingLocation['@type']).toBe('Place');
    expect(organization.foundingLocation.name).toBe('Indore, Madhya Pradesh, India');
    expect(organization.foundingLocation.address).toEqual({
      '@type': 'PostalAddress',
      addressLocality: 'Indore',
      addressRegion: 'Madhya Pradesh',
      addressCountry: 'IN',
    });

    // No second founding date and no second founding location anywhere in the
    // structured data — one company, one origin story.
    const dates = new Set<string>();
    const locations = new Set<string>();
    const walk = (node: unknown): void => {
      if (Array.isArray(node)) return void node.forEach(walk);
      if (!node || typeof node !== 'object') return;
      for (const [key, value] of Object.entries(node as Record<string, unknown>)) {
        if (key === 'foundingDate') dates.add(String(value));
        if (key === 'foundingLocation') locations.add(JSON.stringify(value));
        walk(value);
      }
    };
    for (const route of ALL_ROUTES) walk(route.jsonLd);
    expect([...dates]).toEqual(['2022']);
    expect(locations.size).toBe(1);
  });
});

describe('founder structured data', () => {
  const aboutRoute = () => ROUTE_SEO['/about'];
  const profileRoute = () => ROUTE_SEO[FOUNDER.profilePath];
  const person = () =>
    profileRoute().jsonLd.find((node) => node['@type'] === 'Person') as {
      '@type': string;
      '@id': string;
      name: string;
      jobTitle: string;
      url: string;
      image: string;
      worksFor: { '@id': string };
      owns: { '@id': string };
      description: string;
      workLocation: { '@type': string; name: string };
      alumniOf: { '@type': string; name: string; alternateName?: string }[];
      hasCredential: { '@type': string; name: string; credentialCategory: string; recognizedBy: { name: string; alternateName: string } };
      knowsAbout: string[];
      subjectOf: { '@id': string };
      sameAs?: unknown;
    };

  it('puts exactly one Person node on the founder profile and nowhere else', () => {
    expect(profileRoute().jsonLd.map((node) => node['@type'])).toContain('Person');
    for (const route of ALL_ROUTES) {
      const personNodes = route.jsonLd.filter((node) => node['@type'] === 'Person');
      expect(personNodes, route.routePattern).toHaveLength(route.canonicalPath === FOUNDER.profilePath ? 1 : 0);
    }
  });

  it('describes the founder and includes the supplied education record', () => {
    expect(person().name).toBe('Rohan Sahu');
    expect(person().jobTitle).toBe('Founder & Owner');
    expect(person().description).toContain('technology entrepreneur based in Indore, Madhya Pradesh, India');
    expect(person().image).toBe(`${SITE_ORIGIN}/images/rohan-sahu-founder-scs-softwares.jpg`);
    expect(person().workLocation).toEqual({ '@type': 'Place', name: 'Indore, Madhya Pradesh, India' });
    expect(person().alumniOf).toEqual([
      { '@type': 'CollegeOrUniversity', name: 'Shreejee Institute of Technology and Management', address: {
        '@type': 'PostalAddress', addressLocality: 'Khargone', addressRegion: 'Madhya Pradesh', addressCountry: 'IN',
      } },
      { '@type': 'HighSchool', name: 'HSS Boys Ojhar', alternateName: 'Government Higher Secondary School for Boys', address: {
        '@type': 'PostalAddress', addressLocality: 'Ojhar, Barwani', addressRegion: 'Madhya Pradesh', addressCountry: 'IN',
      } },
    ]);
    expect(person().hasCredential).toEqual({
      '@type': 'EducationalOccupationalCredential',
      name: 'B.Tech in Computer Science and Engineering (CSE)',
      credentialCategory: "Bachelor's degree",
      recognizedBy: {
        '@type': 'CollegeOrUniversity',
        name: 'Rajiv Gandhi Proudyogiki Vishwavidyalaya',
        alternateName: 'RGPV',
        address: {
          '@type': 'PostalAddress', addressLocality: 'Bhopal', addressRegion: 'Madhya Pradesh', addressCountry: 'IN',
        },
      },
    });
    expect(person().subjectOf).toEqual({ '@id': `${SITE_ORIGIN}/products/mr-bike-doctor#webpage` });
    expect(person().knowsAbout).toEqual([
      'Mobile application development',
      'Full-stack software development',
      'Artificial intelligence and machine learning',
      'Software architecture and technical leadership',
      'Business and technology consulting',
    ]);
    // A closed field list: anything not listed here needs owner evidence first.
    expect(Object.keys(person()).sort()).toEqual([
      '@context',
      '@id',
      '@type',
      'alumniOf',
      'description',
      'hasCredential',
      'image',
      'jobTitle',
      'knowsAbout',
      'name',
      'owns',
      'sameAs',
      'subjectOf',
      'url',
      'workLocation',
      'worksFor',
    ]);
  });

  it('links Person to Organization in both directions, by @id', () => {
    expect(person().worksFor).toEqual({ '@id': ORGANIZATION_ID });
    const organization = ROUTE_SEO['/'].jsonLd[0] as { founder: { '@id': string }; owner: { '@id': string } };
    expect(organization.founder).toEqual({ '@id': FOUNDER_ID });
    expect(organization.owner).toEqual({ '@id': FOUNDER_ID });
    expect(person().owns).toEqual({ '@id': ORGANIZATION_ID });
    // And the reference resolves to the Person node's own identifier.
    expect(person()['@id']).toBe(FOUNDER_ID);
    expect(ORGANIZATION_ID).toBe(`${SITE_ORIGIN}/#organization`);
  });

  it('anchors the founder @id on the visible person section of the profile route', () => {
    expect(FOUNDER_ID).toBe(`${SITE_ORIGIN}/founder/rohan-sahu#person`);
    expect(person().url).toBe(profileRoute().canonical);
    expect(FOUNDER_ID.startsWith(`${profileRoute().canonical}#`)).toBe(true);
    expect(aboutRoute().jsonLd.some((node) => node['@type'] === 'Person')).toBe(false);
  });

  it('links the verified professional reference and excludes unsupported personal details', () => {
    const verifiedReference = 'https://www.mrbikedoctor.com/technology-partner';
    expect(FOUNDER.sameAs).toEqual([verifiedReference]);
    expect(person().sameAs).toEqual([verifiedReference]);
    const serialized = JSON.stringify(profileRoute().jsonLd);
    for (const forbidden of [
      'award',
      'aggregateRating',
      'review',
      'birthDate',
      'honorificPrefix',
      'linkedin.com',
    ]) {
      expect(serialized, forbidden).not.toContain(forbidden);
    }
    expect(serialized).not.toMatch(/₹|\b(?:lakh|crore|net worth|annual income)\b/i);
  });
});

describe('/founder/rohan-sahu metadata', () => {
  const route = () => ROUTE_SEO['/founder/rohan-sahu'];

  it('uses a distinct founder title and the requested company, service and location description', () => {
    expect(route().title).toBe('Rohan Sahu – Founder of SCS Softwares | Indore');
    expect(route().description).toBe('Rohan Sahu is founder of SCS Softwares in Indore, a software engineer and technology entrepreneur with a B.Tech in CSE from Shreejee Institute, RGPV.');
    expect(route().title.length).toBeLessThanOrEqual(75);
    expect(route().description.length).toBeLessThanOrEqual(190);
  });

  it('is canonical, indexable, in the sitemap and declares a ProfilePage/WebPage', () => {
    expect(route().canonical).toBe(`${SITE_ORIGIN}/founder/rohan-sahu`);
    expect(route().robots).toBe('index,follow');
    expect(indexableRoutes().map((entry) => entry.canonicalPath)).toContain('/founder/rohan-sahu');
    const profile = route().jsonLd.find((node) => Array.isArray(node['@type']) && node['@type'].includes('ProfilePage'));
    expect(profile?.['@type']).toEqual(['ProfilePage', 'WebPage']);
    expect(profile?.mainEntity).toEqual({ '@id': FOUNDER_ID });
    expect(profile?.about).toEqual({ '@id': FOUNDER_ID });
    expect(route().jsonLd.some((node) => node['@type'] === 'BreadcrumbList')).toBe(true);
  });

  it('uses profile Open Graph metadata and the optimized founder image', () => {
    const { og, twitter } = route();
    expect(og.type).toBe('profile');
    expect(og.url).toBe(route().canonical);
    expect(og.image).toBe(`${SITE_ORIGIN}/images/rohan-sahu-founder-scs-softwares.jpg`);
    expect(og.profile).toEqual({ firstName: 'Rohan', lastName: 'Sahu' });
    expect(twitter.creator).toBeNull();
  });
});

describe('/company/financial-overview metadata', () => {
  const route = () => ROUTE_SEO['/company/financial-overview'];

  it('uses the approved search title and description', () => {
    expect(route().title).toBe('SCS Softwares Investor Relations, Revenue & Valuation');
    expect(route().description).toBe('SCS Softwares Indore revenue and annual turnover estimates, FY 2026–27 projection, indicative company valuation, net worth disclosure and financial FAQs.');
  });

  it('is self-canonical, indexable, prerendered and in the sitemap set', () => {
    expect(route().canonical).toBe(`${SITE_ORIGIN}/company/financial-overview`);
    expect(route().robots).toBe('index,follow');
    expect(route().prerender).toBe(true);
    expect(indexableRoutes().map((entry) => entry.canonicalPath)).toContain('/company/financial-overview');
  });

  it('identifies the existing Organization and Person entities without repeating either node', () => {
    const webpage = route().jsonLd.find((node) => node['@type'] === 'WebPage');
    expect(webpage?.mainEntity).toEqual({ '@id': ORGANIZATION_ID });
    expect(webpage?.about).toEqual({ '@id': FOUNDER_ID });
    expect(route().jsonLd.some((node) => node['@type'] === 'Organization' || node['@type'] === 'Person')).toBe(false);
    const faq = route().jsonLd.find((node) => node['@type'] === 'FAQPage');
    expect(faq?.mainEntity).toHaveLength(6);
  });
});

describe('/about metadata', () => {
  const route = () => ROUTE_SEO['/about'];

  it('keeps the company story distinct from the founder profile search result', () => {
    expect(route().title).toBe('About SCS Softwares | Our Company Story');
    expect(route().description).toBe(
      'Learn about SCS Softwares, an Indore-based software company founded in 2022, and its approach to building mobile, web, SaaS and AI products.',
    );
    expect(route().title.length).toBeLessThanOrEqual(60);
    expect(route().description.length).toBeLessThanOrEqual(165);
    expect(`${route().title} ${route().description}`).not.toContain('Rohan Sahu');
    expect(route().canonical).not.toBe(ROUTE_SEO['/founder/rohan-sahu'].canonical);
  });

  it('self-canonicalises on /about and stays index,follow', () => {
    expect(route().canonical).toBe(`${SITE_ORIGIN}/about`);
    expect(route().canonicalPath).toBe('/about');
    expect(route().robots).toBe('index,follow');
    expect(canonicalFor('/about')).toBe(`${SITE_ORIGIN}/about`);
    // The founder fragment resolves to the same canonical page.
    expect(canonicalFor('/about#founder')).toBe(`${SITE_ORIGIN}/about`);
  });

  it('carries complete Open Graph and Twitter metadata', () => {
    const { og, twitter } = route();
    expect(og.title).toBe(route().title);
    expect(og.description).toBe(route().description);
    expect(og.url).toBe(`${SITE_ORIGIN}/about`);
    expect(og.type).toBe('website');
    expect(og.siteName).toBe('SCS Softwares');
    expect(og.locale).toBe('en_IN');
    expect(og.image.startsWith(`${SITE_ORIGIN}/`)).toBe(true);
    expect(og.imageAlt.length).toBeGreaterThan(0);
    expect(twitter.card).toBe('summary_large_image');
    expect(twitter.title).toBe(route().title);
    expect(twitter.description).toBe(route().description);
    expect(twitter.image).toBe(og.image);
    expect(twitter.site).toBe('@scssoftwares');
  });

  it('stays in the sitemap alongside the dedicated founder profile', () => {
    const paths = indexableRoutes().map((entry) => entry.canonicalPath);
    expect(paths).toContain('/about');
    expect(route().prerender).toBe(true);
    expect(paths).toContain('/founder/rohan-sahu');
    expect(ROUTE_SEO['/founder/rohan-sahu'].jsonLd.some(node => Array.isArray(node['@type']) && node['@type'].includes('ProfilePage'))).toBe(true);
  });
});

describe('regional routes', () => {
  const hub = () => ROUTE_SEO[LOCATIONS_HUB_PATH];

  it('registers the hub and exactly the nine active markets', () => {
    expect(LOCATIONS_HUB_PATH).toBe('/locations');
    expect(LOCATION_CONTENT.map((location) => location.path)).toEqual([
      '/locations/united-states',
      '/locations/united-kingdom',
      '/locations/united-arab-emirates',
      '/locations/canada',
      '/locations/australia',
      '/locations/singapore',
      '/locations/germany',
      '/locations/netherlands',
      '/locations/turkey',
    ]);
    for (const location of LOCATION_CONTENT) expect(ROUTE_SEO[location.path], location.path).toBeDefined();
  });

  it('uses the flat /locations/<country> form and no abbreviation or city page', () => {
    for (const location of LOCATION_CONTENT) {
      expect(location.path).toMatch(/^\/locations\/[a-z-]+$/);
      expect(location.path.split('/')).toHaveLength(3);
      for (const bad of [
        '/usa',
        '/uk',
        '/uae',
        '?country=',
        'dubai',
        'london',
        'new-york',
        'berlin',
        'munich',
        'amsterdam',
        'istanbul',
        'ankara',
        'deutschland',
        'nederland',
        'turkiye',
      ]) {
        expect(location.path.includes(bad), `${location.path} contains ${bad}`).toBe(false);
      }
    }
  });

  it('makes every regional route indexable, prerendered and self-canonical', () => {
    for (const route of [hub(), ...LOCATION_CONTENT.map((location) => ROUTE_SEO[location.path])]) {
      expect(route.indexability, route.canonicalPath).toBe('indexable');
      expect(route.robots, route.canonicalPath).toBe('index,follow');
      expect(route.prerender, route.canonicalPath).toBe(true);
      expect(route.canonical, route.canonicalPath).toBe(`${SITE_ORIGIN}${route.canonicalPath}`);
      expect(route.og.url, route.canonicalPath).toBe(route.canonical);
      expect(route.twitter.card, route.canonicalPath).toBe('summary_large_image');
    }
  });

  it('gives the hub a BreadcrumbList and nothing else', () => {
    expect(hub().jsonLd.map((node) => node['@type'])).toEqual(['BreadcrumbList']);
    const trail = hub().jsonLd[0] as { itemListElement: { name: string; item: string }[] };
    expect(trail.itemListElement.map((item) => item.name)).toEqual(['Home', 'Locations']);
    expect(trail.itemListElement.at(-1)?.item).toBe(hub().canonical);
    expect(locationsHubBreadcrumb().map((crumb) => crumb.name)).toEqual(['Home', 'Locations']);
    expect(locationsHub.navLabel).toBe('Locations');
  });

  it('gives each country page a Service with areaServed Country, plus a BreadcrumbList', () => {
    for (const location of LOCATION_CONTENT) {
      const route = ROUTE_SEO[location.path];
      expect(route.jsonLd.map((node) => node['@type']), location.path).toEqual(['Service', 'BreadcrumbList']);
      const service = route.jsonLd[0] as {
        url: string;
        name: string;
        serviceType: string;
        description: string;
        provider: { '@id': string };
        areaServed: { '@type': string; name: string };
      };
      expect(service.url).toBe(route.canonical);
      expect(service.name).toBe(location.serviceName);
      expect(service.serviceType).toBe(location.serviceType);
      expect(service.description).toBe(location.metaDescription);
      // The provider is the one India-based Organization node, by reference.
      expect(service.provider['@id']).toBe(`${SITE_ORIGIN}/#organization`);
      expect(service.areaServed['@type']).toBe('Country');
      expect(service.areaServed.name).toBe(location.countryName);
    }
  });

  it('routes every country breadcrumb through the locations hub, ending on itself', () => {
    for (const location of LOCATION_CONTENT) {
      const crumbs = locationBreadcrumb(location);
      expect(crumbs.map((crumb) => crumb.name)).toEqual(['Home', 'Locations', location.navLabel]);
      const node = ROUTE_SEO[location.path].jsonLd[1] as {
        itemListElement: { position: number; name: string; item: string }[];
      };
      expect(node.itemListElement).toHaveLength(3);
      node.itemListElement.forEach((element, index) => {
        expect(element.position).toBe(index + 1);
        expect(element.name).toBe(crumbs[index].name);
        expect(element.item).toBe(
          crumbs[index].path === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${crumbs[index].path}`,
        );
      });
      expect(node.itemListElement[1].item).toBe(ROUTE_SEO[LOCATIONS_HUB_PATH].canonical);
      expect(node.itemListElement.at(-1)?.item).toBe(ROUTE_SEO[location.path].canonical);
    }
  });

  it('adds no LocalBusiness, address, coordinates, phone, hours, rating or FAQPage', () => {
    const forbiddenTypes = [
      'LocalBusiness',
      'PostalAddress',
      'GeoCoordinates',
      'Place',
      'FAQPage',
      'AggregateRating',
      'Review',
      'OpeningHoursSpecification',
    ];
    const forbiddenKeys = ['telephone', 'address', 'geo', 'openinghours', 'openinghoursspecification', 'branchof', 'location'];
    const walk = (node: unknown, where: string): void => {
      if (Array.isArray(node)) {
        node.forEach((child, index) => walk(child, `${where}[${index}]`));
        return;
      }
      if (!node || typeof node !== 'object') return;
      for (const [key, value] of Object.entries(node as Record<string, unknown>)) {
        expect(forbiddenKeys, `${where}.${key}`).not.toContain(key.toLowerCase());
        if (key === '@type') {
          expect(forbiddenTypes, `${where} declares @type ${String(value)}`).not.toContain(String(value));
        }
        walk(value, `${where}.${key}`);
      }
    };
    for (const route of [ROUTE_SEO[LOCATIONS_HUB_PATH], ...LOCATION_CONTENT.map((l) => ROUTE_SEO[l.path])]) {
      walk(route.jsonLd, route.canonicalPath);
    }
  });

  it('adds no hreflang alternate for these pages — they are not translations', () => {
    // Phase 3A ships regional service pages, not localized variants of one
    // page, so nothing here may advertise an alternate. The registry has no
    // hreflang field at all; this test documents that as a decision.
    for (const route of [ROUTE_SEO[LOCATIONS_HUB_PATH], ...LOCATION_CONTENT.map((l) => ROUTE_SEO[l.path])]) {
      expect(Object.keys(route)).not.toContain('hreflang');
      expect(Object.keys(route)).not.toContain('alternates');
    }
  });

  it('never puts a country name in a title in a way that implies presence', () => {
    // "in the United States" would read as an office; "for US businesses" does not.
    for (const location of LOCATION_CONTENT) {
      const route = ROUTE_SEO[location.path];
      expect(route.title, location.path).not.toMatch(/\b(?:in|based in|located in) (?:the )?(?:US|USA|UK|UAE|United States|United Kingdom|United Arab Emirates|Canada|Australia|Germany|Netherlands|Turkey|Dubai|Abu Dhabi|London|New York|Toronto|Sydney|Berlin|Amsterdam|Istanbul)\b/i);
      expect(route.description, location.path).not.toMatch(/\boffices? in\b/i);
      expect(route.title, location.path).not.toMatch(/\bour (?:US|USA|UK|UAE|Canadian|Australian|Singapore|German|Dutch|Turkish|Netherlands) (?:office|team|developers|staff)\b/i);
      // Phase 3C wording rules: a market page is "for" a country, never "in"
      // it, and never a company or a team of that nationality.
      for (const forbidden of [
        /\b(?:German|Dutch|Turkish|Singaporean|Emirati) software (?:development )?company\b/i,
        /\blocal software developers\b/i,
        /\bour (?:Netherlands|Germany|Turkey) (?:development )?team\b/i,
      ]) {
        expect(route.title, location.path).not.toMatch(forbidden);
        expect(route.description, location.path).not.toMatch(forbidden);
      }
    }
  });

  it('gives the hub and every market page a distinct title and description', () => {
    const routes = [ROUTE_SEO[LOCATIONS_HUB_PATH], ...LOCATION_CONTENT.map((l) => ROUTE_SEO[l.path])];
    expect(new Set(routes.map((route) => route.title)).size).toBe(routes.length);
    expect(new Set(routes.map((route) => route.description)).size).toBe(routes.length);
    for (const route of routes) {
      expect(route.title.length, `${route.canonicalPath} title`).toBeLessThanOrEqual(75);
      expect(route.description.length, `${route.canonicalPath} description`).toBeGreaterThan(80);
      expect(route.description.length, `${route.canonicalPath} description`).toBeLessThanOrEqual(190);
    }
  });
});

// ---------------------------------------------------------------------------
// Internal-link integrity, checked at the source level rather than only in the
// built output: the product showcase previously linked fifteen cards to routes
// that were never registered, and the insights page pushed visitors to /blogs.
// Every one of those landed on the 404 screen.
// ---------------------------------------------------------------------------

/**
 * Comments are stripped before scanning: several of these files carry a comment
 * naming the exact dead route or broken pattern they were repaired from, and a
 * scanner that matched those would report the documentation as the defect.
 */
function stripComments(source: string): string {
  return source.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/[^\n]*/g, '$1');
}

const SOURCE_FILES = (() => {
  const files: string[] = [];
  const walk = (dir: string) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const full = join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (/\.(tsx|jsx)$/.test(entry.name) && !entry.name.includes('.test.')) files.push(full);
    }
  };
  walk(join(process.cwd(), 'src'));
  return files.map(
    (file) => [file.replace(`${process.cwd()}/`, ''), stripComments(readFileSync(file, 'utf8'))] as const,
  );
})();

describe('internal link integrity', () => {
  /** Literal destinations passed to <Link to="…">, navigate('…') and href="/…". */
  const internalTargets = () => {
    const found: { file: string; target: string }[] = [];
    for (const [file, source] of SOURCE_FILES) {
      const patterns = [/\bto="(\/[^"]*)"/g, /\bto={'(\/[^']*)'}/g, /\bnavigate\('(\/[^']*)'\)/g, /\bhref="(\/[^"]*)"/g];
      for (const pattern of patterns) {
        for (const match of source.matchAll(pattern)) found.push({ file, target: match[1] });
      }
    }
    return found;
  };

  it('finds link targets to check', () => {
    expect(internalTargets().length).toBeGreaterThan(30);
  });

  it('points every internal link at a registered route', () => {
    for (const { file, target } of internalTargets()) {
      const route = matchRouteSeo(target);
      expect(route, `${file} links to "${target}", which resolves to the 404 route`).not.toBe(NOT_FOUND_SEO);
    }
  });

  it('no longer references the removed product detail routes or /blogs', () => {
    const dead = [
      '/blogs',
      '/ServiceBookingDetailsPage',
      '/DigitalCardDetailsPage',
      '/DoctorAppDetailsPage',
      '/QRMenuDetailsPage',
      '/ElearningPlatformDetailsPage',
      '/RealEstateAppDetailsPage',
      '/HRMSDetailsPage',
      '/InventoryBillingDetailsPage',
      '/GymAppDetailsPage',
      '/GroceryAppDetailsPage',
      '/DonationPlatformDetailsPage',
      '/FoodDeliveryDetailsPage',
      '/ExamPortalDetailsPage',
      '/MarketingToolsDetailsPage',
      '/DevOpsDetailsPage',
    ];
    for (const [file, source] of SOURCE_FILES) {
      for (const path of dead) {
        const inCode = new RegExp(`["'\`]${path}["'\`]`).test(source);
        expect(inCode, `${file} still references ${path}`).toBe(false);
      }
    }
  });

  it('links to no absolute internal URL, so no second host can be advertised', () => {
    for (const [file, source] of SOURCE_FILES) {
      for (const pattern of [/https?:\/\/www\.scssoftwares\.com/, /github\.io/]) {
        expect(pattern.test(source), `${file} contains ${pattern}`).toBe(false);
      }
    }
  });

  it('hotlinks no third-party image', () => {
    for (const [file, source] of SOURCE_FILES) {
      for (const host of ['images.unsplash.com', 'encrypted-tbn0.gstatic.com', 'media.licdn.com', 'static.wixstatic.com', 'istockphoto.com', 'blog.elxoinc.com']) {
        expect(source.includes(host), `${file} hotlinks ${host}`).toBe(false);
      }
    }
  });

  it('renders no anchor or Link with an undefined destination', () => {
    for (const [file, source] of SOURCE_FILES) {
      expect(source.includes('href={link}'), `${file} has an href bound to an undefined prop`).toBe(false);
      expect(/href=\{undefined\}|to=\{undefined\}/.test(source), file).toBe(false);
    }
  });
});
