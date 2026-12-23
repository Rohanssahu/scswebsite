import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import FinancialOverview from './FinancialOverview';

const html = renderToStaticMarkup(<MemoryRouter><FinancialOverview /></MemoryRouter>);
const text = html.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&ndash;/g, '–').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();

describe('/company/financial-overview', () => {
  it('renders the three approved periods with clear estimate and projection labels', () => {
    expect(text).toContain('FY 2022–23 Estimated ₹1 lakh – ₹10 lakh');
    expect(text).toContain('FY 2023–24 Estimated ₹20 lakh – ₹40 lakh');
    expect(text).toContain('FY 2026–27 Projected ₹50 lakh – ₹2 crore');
    expect(html).toContain('<table');
    expect(html).toContain('<caption');
  });

  it('separates estimates, projections, actual revenue and net profit', () => {
    expect(text).toContain('None is an audited or independently verified financial figure');
    expect(text).toContain('Actual annual revenue Not publicly disclosed');
    expect(text).toContain('Net profit Not publicly disclosed');
    expect(text).toContain('Company net worth Not publicly disclosed');
    expect(text).toContain('Indicative company valuation Above ₹2 crore');
    expect(text).toContain('projection rather than revenue already earned');
    expect(text).not.toMatch(/audited revenue of ₹|actual revenue of ₹|net profit of ₹/i);
  });

  it('states the valuation basis and distinguishes the management estimate from an independent valuation', () => {
    expect(text).toContain('indicative management estimate above ₹2 crore');
    expect(text).toContain('50+ clients and 150+ mobile, web and AI/ML projects');
    expect(text).toContain('not a fair market value, audited figure or independently verified valuation');
    expect(html).toContain('https://www.mrbikedoctor.com/technology-partner');
  });

  it('answers revenue, turnover, valuation, net-worth, audit and growth questions consistently', () => {
    for (const phrase of ['annual revenue?', 'annual turnover?', 'company valuation?', 'net worth?', 'financial figures audited?', 'financial growth in Indore?']) {
      expect(text).toContain(phrase);
    }
    expect(text).toContain('do not establish audited or realized growth');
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
