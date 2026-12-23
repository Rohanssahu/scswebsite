import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import Founder from './Founder';
import { founderExpertise, founderSection } from '@/content/founder';
import { FOUNDER, FOUNDING_LOCATION, FOUNDING_YEAR } from '@/seo/site';

const html = renderToStaticMarkup(<MemoryRouter><Founder /></MemoryRouter>);
const text = html.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();

describe('/founder/rohan-sahu profile', () => {
  it('renders one crawlable profile heading, person fragment and optimized founder photograph', () => {
    expect(html.match(/<h1[\s>]/g) ?? []).toHaveLength(1);
    expect(html).toContain('<h1>Rohan Sahu – Technology Entrepreneur in Indore</h1>');
    expect(html).toContain(`id="${FOUNDER.personIdFragment}"`);
    expect(html).toContain(`src="${FOUNDER.imagePath}"`);
    expect(html).toContain(`alt="${FOUNDER.imageAlt}"`);
    expect(html).toContain('width="768"');
    expect(html).toContain('height="768"');
  });

  it('states the founder identity, location and professional experience with clear source context', () => {
    for (const phrase of [
      'Rohan Sahu',
      'Founder and owner of SCS Softwares',
      'software developer and technology entrepreneur',
      FOUNDING_LOCATION.label,
      `in ${FOUNDING_YEAR}`,
      'more than eight years of experience in software development',
      'over four years working directly with freelance and international clients',
      'SCS Softwares reports the founder’s experience and portfolio figures shown here',
    ]) {
      expect(text.toLowerCase()).toContain(phrase.toLowerCase());
    }
  });

  it('renders the same experience figures and technical areas used by structured data', () => {
    for (const fact of founderSection.trackRecord) expect(text).toContain(fact.value);
    for (const area of founderExpertise) expect(text).toContain(area.title);
    expect(text).toContain('business and technology consulting');
    expect(text).toContain('Artificial intelligence and machine learning');
  });

  it('describes the documented Mr Bike Doctor contribution without claiming business ownership', () => {
    expect(text).toContain('Mr Bike Doctor');
    expect(text).toContain('Rohan Sahu leads technical management');
    expect(text).toContain('Mr Bike Doctor is the client business');
    expect(text).toContain('are not represented as its business owners');
    expect(html).toContain('href="/products/mr-bike-doctor"');
    expect(html).toContain('href="https://www.mrbikedoctor.com/technology-partner"');
  });

  it('answers personal financial questions without inventing figures or conflating company disclosures', () => {
    expect(text).toContain('Personal financial information.');
    expect(text).toContain('No documented assessment supports publishing an estimate of Rohan Sahu’s personal annual income');
    expect(text).toContain('His actual personal earnings and net worth have not been publicly disclosed or independently verified');
    expect(text).toContain('Company revenue and valuation are separate business figures');
    expect(text).not.toMatch(/₹|\b(?:lakh|crore)\b/i);
  });

  it('links to the company story, local profile, writing and contact pages', () => {
    expect(html).toContain('href="/about"');
    expect(html).toContain('href="/about#founder"');
    expect(html).toContain('href="/contact"');
    expect(html).toContain('href="/company/financial-overview"');
    expect(html).toContain('href="/locations/indore"');
    expect(html).toContain('href="/insights"');
  });
});
