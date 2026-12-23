import { industries, industryCrumbs } from '@/content/industries';
import { breadcrumbJsonLd, FOUNDER_ID, ORGANIZATION_ID, WEBSITE_ID, personJsonLd } from './jsonld';
import { FOUNDER, canonicalUrl } from './site';

const page = (path: string, name: string, description: string) => ({
  '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${canonicalUrl(path)}#webpage`,
  url: canonicalUrl(path), name, description, isPartOf: { '@id': WEBSITE_ID }, publisher: { '@id': ORGANIZATION_ID },
});

export const COMPANY_ROUTES = [
  {
    path: '/company/financial-overview',
    title: 'SCS Softwares Revenue, Turnover & Company Financial Overview',
    description: "Explore SCS Softwares' founder-provided revenue estimates, projected annual turnover, business growth and company financial overview. Founded by Rohan Sahu in Indore, India.",
    jsonLd: [
      {
        ...page(
          '/company/financial-overview',
          'SCS Softwares financial overview',
          "Founder-provided revenue estimates and projections for SCS Softwares, the company founded by Rohan Sahu in Indore, India.",
        ),
        mainEntity: { '@id': ORGANIZATION_ID },
        about: { '@id': FOUNDER_ID },
      },
      breadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
        { name: 'Financial overview', path: '/company/financial-overview' },
      ]),
    ],
  },
  {
    path: FOUNDER.profilePath,
    title: 'Rohan Sahu – Founder of SCS Softwares | Software Developer & Entrepreneur',
    description: 'Meet Rohan Sahu, founder of SCS Softwares, an Indore-based software development company specializing in mobile applications, websites, custom software and digital technology solutions.',
    imagePath: FOUNDER.imagePath,
    imageAlt: FOUNDER.imageAlt,
    ogType: 'profile',
    profile: { firstName: 'Rohan', lastName: 'Sahu' },
    twitterCreator: null,
    jsonLd: [
      {
        ...page(FOUNDER.profilePath, FOUNDER.name, 'Founder, software developer, entrepreneur and technical lead at SCS Softwares in Indore, India.'),
        '@type': ['ProfilePage', 'WebPage'],
        mainEntity: { '@id': FOUNDER_ID },
      },
      personJsonLd(),
      breadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
        { name: FOUNDER.name, path: FOUNDER.profilePath },
      ]),
    ],
  },
  { path: '/locations/indore', title: 'Software & Website Development in Indore | SCS Softwares',
    description: 'Indore-based website, mobile app and custom software development for shops, service businesses and startups. Discuss your scope with SCS Softwares.',
    jsonLd: [
      page('/locations/indore', 'Software development in Indore', 'Website, mobile application and custom software services from Indore, India.'),
      { '@context': 'https://schema.org', '@type': 'Service', '@id': `${canonicalUrl('/locations/indore')}#service`, name: 'Software development in Indore', serviceType: 'Software development', provider: { '@id': ORGANIZATION_ID }, areaServed: { '@type': 'City', name: 'Indore' }, url: canonicalUrl('/locations/indore') },
      breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Locations', path: '/locations' }, { name: 'Indore', path: '/locations/indore' }]),
    ] },
  { path: '/industries', title: 'Industry Software & Website Solutions | SCS Softwares',
    description: 'Explore practical website, app and workflow software scopes for retail, hospitality, vehicle services, clinics, education and growing businesses.',
    jsonLd: [page('/industries', 'Industry solutions', 'Practical technology solution scopes organised around business workflows.'), breadcrumbJsonLd(industryCrumbs())] },
  ...industries.map(i => ({ path: `/industries/${i.slug}`, title: `${i.headline} | SCS Softwares`,
    description: `Software, apps and websites for ${i.name.toLowerCase()}. Plan features, integrations and delivery with SCS Softwares, Indore.`,
    jsonLd: [page(`/industries/${i.slug}`, i.headline, i.approach), breadcrumbJsonLd(industryCrumbs(i))],
  })),
];
