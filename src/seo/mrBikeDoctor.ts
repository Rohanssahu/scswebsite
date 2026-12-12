import { mrBikeDoctor as project } from '@/content/mrBikeDoctor';
import { FOUNDER_ID, ORGANIZATION_ID, WEBSITE_ID, type JsonLd } from './jsonld';
import { assetUrl, canonicalUrl } from './site';

/** Separate business, software creator and technical contributor, joined by stable IDs. */
export function mrBikeDoctorJsonLd(): JsonLd[] {
  const context = { '@context': 'https://schema.org' };
  return [
    { ...context, '@type': 'Organization', '@id': project.organizationId, name: project.name, url: project.website },
    { ...context, '@type': 'WebSite', '@id': project.websiteId, name: project.name, url: project.website, publisher: { '@id': project.organizationId }, creator: { '@id': ORGANIZATION_ID }, contributor: { '@id': FOUNDER_ID } },
    { ...context, '@type': 'WebPage', '@id': `${canonicalUrl(project.path)}#webpage`, url: canonicalUrl(project.path), name: project.title, description: project.description, isPartOf: { '@id': WEBSITE_ID }, publisher: { '@id': ORGANIZATION_ID }, about: [{ '@id': project.organizationId }, { '@id': project.customerAppId }, { '@id': project.partnerAppId }], contributor: { '@id': FOUNDER_ID }, image: assetUrl(`${project.assets}/mr-bike-doctor-platform-cover.webp`) },
    { ...context, '@type': 'SoftwareApplication', '@id': project.customerAppId, name: 'Mr Bike Doctor Customer', url: `${project.website}download#customer-app`, operatingSystem: 'Android', applicationCategory: 'LifestyleApplication', installUrl: project.customerStore, publisher: { '@id': project.organizationId }, creator: { '@id': ORGANIZATION_ID }, contributor: { '@id': FOUNDER_ID } },
    { ...context, '@type': 'SoftwareApplication', '@id': project.partnerAppId, name: 'Mr Bike Doctor Partner', url: `${project.website}download#partner-app`, operatingSystem: 'Android', applicationCategory: 'BusinessApplication', description: 'Service partner application, identified by the client website as an internal testing build.', publisher: { '@id': project.organizationId }, creator: { '@id': ORGANIZATION_ID }, contributor: { '@id': FOUNDER_ID } },
  ];
}
