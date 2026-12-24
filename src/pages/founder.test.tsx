import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import Founder from './Founder';
import { founderEducation, founderExpertise, founderInterests, founderSection, founderVision } from '@/content/founder';
import { CONTACT, FOUNDER, FOUNDING_LOCATION, FOUNDING_YEAR } from '@/seo/site';

const html = renderToStaticMarkup(<MemoryRouter><Founder /></MemoryRouter>);
const text = html.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/&#x27;|&#39;/g, "'").replace(/\s+/g, ' ').trim();
const normalizeApostrophes = (value: string) => value.replace(/[’‘]/g, "'");
const llmsText = normalizeApostrophes(readFileSync(new URL('../../public/llms.txt', import.meta.url), 'utf8'));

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

  it('renders the requested education and institution records without personal dates or grades', () => {
    for (const phrase of [
      founderEducation.degree,
      founderEducation.college,
      founderEducation.university,
      founderEducation.school,
      founderEducation.schoolLocation,
      ...founderEducation.sources.map(({ label }) => label),
    ]) {
      expect(text).toContain(phrase);
    }
    expect(text).not.toMatch(/\b(?:CGPA|grade point|marks|date of birth|age)\b/i);
    expect(text).not.toMatch(/\b(?:admission|graduation|passing) (?:year|in 20\d{2})\b/i);
  });

  it('states future founder objectives and business technology interests', () => {
    for (const objective of founderVision.objectives) expect(text).toContain(objective);
    expect(text).toContain(founderVision.proposedStatement);
    for (const interest of founderInterests) {
      expect(text).toContain(interest.title);
      expect(text).toContain(interest.body);
    }
    expect(text).toContain('Professional association · documented software project');
  });

  it('keeps founder identity, education and future vision discoverable in llms.txt', () => {
    for (const phrase of [
      'Rohan Sahu is the founder and owner of SCS Softwares',
      founderEducation.degree,
      founderEducation.college,
      founderEducation.university,
      founderEducation.school,
      founderVision.proposedStatement,
      'These are entrepreneurial objectives, not claims of completed milestones.',
    ]) {
      expect(llmsText).toContain(normalizeApostrophes(phrase));
    }
  });

  it('describes the documented Mr Bike Doctor contribution without claiming business ownership', () => {
    expect(text).toContain('Mr Bike Doctor');
    expect(text).toContain('Rohan Sahu leads technical management');
    expect(text).toContain('Mr Bike Doctor is the client business');
    expect(text).toContain('are not represented as its business owners');
    expect(html).toContain('href="/products/mr-bike-doctor"');
    expect(html).toContain('href="https://www.mrbikedoctor.com/technology-partner"');
  });

  it('answers personal income and net worth questions without treating company figures as personal finances', () => {
    expect(text).toContain('Personal income and net worth FAQ');
    expect(text).toContain('What is Rohan Sahu’s annual income?');
    expect(text).toContain('actual personal earnings have not been publicly disclosed');
    expect(text).toContain('No documented business assessment of his compensation, owner withdrawals or profit distributions');
    expect(text).toContain('company figures, not Rohan’s personal earnings');
    expect(text).toContain('provide context only; they do not verify or establish his personal income');
    expect(text).toContain('What is Rohan Sahu’s personal net worth?');
    expect(text).toContain('personal net worth, assets and liabilities have not been publicly disclosed');
    expect(text).toContain('does not establish Rohan’s personal assets, liabilities, ownership stake value or net worth');
    expect(text).not.toMatch(/₹|\b(?:lakh|crore)\b/i);
    expect(html).toContain('href="https://indasaccess.icai.org/Volume-III/AS/asb.html?a=110"');
    expect(html).toContain('href="https://www.incometax.gov.in/iec/foportal/help/individual-business-profession"');
  });

  it('keeps personal financial disclosures consistent with llms.txt', () => {
    const profileText = normalizeApostrophes(text);
    for (const statement of [
      'actual personal earnings have not been publicly disclosed',
      'No documented business assessment of his compensation, owner withdrawals or profit distributions, or other personal income supports publishing an annual personal-income estimate.',
      'These references and company disclosures provide context only; they do not verify or establish his personal income.',
      "Rohan Sahu's personal net worth, assets and liabilities have not been publicly disclosed.",
      "SCS Softwares' management valuation estimate is a company-level figure; it does not establish Rohan's personal assets, liabilities, ownership stake value or net worth.",
    ]) {
      expect(profileText).toContain(statement);
      expect(llmsText).toContain(statement);
    }
  });

  it('links to the company story, local profile, writing and contact pages', () => {
    expect(html).toContain('href="/about"');
    expect(html).toContain('href="/about#founder"');
    expect(html).toContain('href="/contact"');
    expect(html).toContain('href="/company/financial-overview"');
    expect(html).toContain('href="/locations/indore"');
    expect(html).toContain('href="/insights"');
    expect(html).toContain(`href="mailto:${CONTACT.email}"`);
    expect(text).toContain('technology partnerships');
  });
});
