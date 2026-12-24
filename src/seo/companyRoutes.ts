import { industries, industryCrumbs } from '@/content/industries';
import { breadcrumbJsonLd, FOUNDER_ID, ORGANIZATION_ID, WEBSITE_ID, personJsonLd } from './jsonld';
import { FOUNDER, canonicalUrl } from './site';
import { COMPANY_FINANCIAL_FAQ } from '@/content/financialDisclosure';

const page = (path: string, name: string, description: string) => ({
  '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${canonicalUrl(path)}#webpage`,
  url: canonicalUrl(path), name, description, isPartOf: { '@id': WEBSITE_ID }, publisher: { '@id': ORGANIZATION_ID },
});

export const COMPANY_ROUTES = [
  {
    path: '/company/financial-overview',
    title: 'SCS Softwares Investor Relations, Revenue & Valuation',
    description: 'SCS Softwares Indore revenue and annual turnover estimates, FY 2026–27 projection, indicative company valuation, net worth disclosure and financial FAQs.',
    jsonLd: [
      {
        ...page(
          '/company/financial-overview',
          'SCS Softwares financial overview and investor information',
          'Company-reported annual revenue estimates, a FY 2026–27 revenue projection and a qualified indicative valuation for the Indore-based software development and IT services company established in 2022.',
        ),
        mainEntity: { '@id': ORGANIZATION_ID },
        about: { '@id': FOUNDER_ID },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        '@id': `${canonicalUrl('/company/financial-overview')}#financial-faq`,
        url: canonicalUrl('/company/financial-overview'),
        mainEntity: COMPANY_FINANCIAL_FAQ.map(({ question, answer }) => ({
          '@type': 'Question',
          name: question,
          acceptedAnswer: { '@type': 'Answer', text: answer },
        })),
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
    title: 'Rohan Sahu – Founder of SCS Softwares | Indore',
    description: 'Rohan Sahu is founder of SCS Softwares in Indore, a software engineer and technology entrepreneur with a B.Tech in CSE from Shreejee Institute, RGPV.',
    imagePath: FOUNDER.imagePath,
    imageAlt: FOUNDER.imageAlt,
    ogType: 'profile' as const,
    profile: { firstName: 'Rohan', lastName: 'Sahu' },
    twitterCreator: null,
    jsonLd: [
      {
        ...page(FOUNDER.profilePath, FOUNDER.name, 'Founder and owner of SCS Softwares, software engineer and technology entrepreneur based in Indore, Madhya Pradesh, India.'),
        '@type': ['ProfilePage', 'WebPage'],
        mainEntity: { '@id': FOUNDER_ID },
        about: { '@id': FOUNDER_ID },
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
