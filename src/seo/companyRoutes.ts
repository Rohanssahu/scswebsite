import { industries, industryCrumbs } from '@/content/industries';
import { breadcrumbJsonLd, FOUNDER_ID, ORGANIZATION_ID, WEBSITE_ID } from './jsonld';
import { canonicalUrl } from './site';

const page = (path: string, name: string, description: string) => ({
  '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${canonicalUrl(path)}#webpage`,
  url: canonicalUrl(path), name, description, isPartOf: { '@id': WEBSITE_ID }, publisher: { '@id': ORGANIZATION_ID },
});

export const COMPANY_ROUTES = [
  { path: '/founder/rohan-sahu', title: 'Rohan Sahu | Founder, Software Developer & Technical Lead',
    description: 'Meet Rohan Sahu, founder of SCS Softwares in Indore and technical management lead for the Mr Bike Doctor digital platform.',
    jsonLd: [
      { ...page('/founder/rohan-sahu', 'Rohan Sahu', 'Founder, software developer and technical lead at SCS Softwares.'), '@type': 'ProfilePage', mainEntity: { '@id': FOUNDER_ID } },
      breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }, { name: 'Rohan Sahu', path: '/founder/rohan-sahu' }]),
    ] },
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
