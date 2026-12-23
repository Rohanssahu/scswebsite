import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import FinancialOverview from './FinancialOverview';

const html = renderToStaticMarkup(<MemoryRouter><FinancialOverview /></MemoryRouter>);
const text = html.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&ndash;/g, '–').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();

describe('/company/financial-overview', () => {
  it('renders the three approved periods with clear estimate and projection labels', () => {
    expect(text).toContain('FY 2022–23 Historical estimate ₹1 lakh–₹10 lakh');
    expect(text).toContain('FY 2023–24 Historical estimate ₹20 lakh–₹40 lakh');
    expect(text).toContain('FY 2026–27 Projection ₹50 lakh–₹2 crore');
    expect(html).toContain('<table');
    expect(html).toContain('<caption');
  });

  it('separates estimates, projections, actual revenue and net profit', () => {
    expect(text).toContain('unaudited and have not been independently verified');
    expect(text).toContain('Actual revenue Not publicly disclosed');
    expect(text).toContain('Net profit Not publicly disclosed');
    expect(text).toContain('has not publicly disclosed actual revenue or net profit');
    expect(text).toContain('projection rather than revenue already earned');
    expect(text).not.toMatch(/audited revenue of ₹|actual revenue of ₹|net profit of ₹/i);
  });

  it('identifies the company, founder, founding year, location, industry and official site', () => {
    for (const phrase of [
      'SCS Softwares',
      'Rohan Sahu',
      '2022',
      'Indore, Madhya Pradesh, India',
      'Software Development and IT Services',
      'scssoftwares.com',
    ]) {
      expect(text).toContain(phrase);
    }
  });
});
