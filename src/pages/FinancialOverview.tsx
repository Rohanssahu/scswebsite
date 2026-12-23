import CompanyLayout from '@/components/CompanyLayout';
import { COMPANY_FINANCIAL_FAQ, COMPANY_FINANCIAL_PERIODS } from '@/content/financialDisclosure';
import { FOUNDER, FOUNDING_LOCATION, FOUNDING_YEAR, SITE_ORIGIN, SITE_NAME } from '@/seo/site';

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Financial overview', path: '/company/financial-overview' },
];

export default function FinancialOverview() {
  return (
    <CompanyLayout
      eyebrow="Company information / Indore, India"
      title="SCS Softwares financial overview and investor information"
      intro="SCS Softwares is an Indore-based software development and IT services company established in 2022. FY 2026–27 annual revenue is projected at ₹50 lakh – ₹2 crore. Its indicative valuation is estimated above ₹2 crore by management, subject to supporting financial information and independent verification. Audited financial figures are not publicly available."
      crumbs={crumbs}
    >
      <section className="company-section" aria-labelledby="revenue-heading">
        <div className="company-wrap">
          <div className="company-section-heading">
            <div>
              <p className="company-eyebrow">Revenue by financial year</p>
              <h2 id="revenue-heading">Company-reported financial estimates</h2>
            </div>
            <p>Amounts below refer to annual revenue, also commonly described as annual turnover. Each period is labelled by its information status.</p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white">
            <table className="w-full min-w-[38rem] border-collapse text-left">
              <caption className="sr-only">SCS Softwares annual revenue estimates and projection by financial year</caption>
              <thead className="bg-gray-50 text-sm text-gray-600">
                <tr>
                  <th scope="col" className="px-6 py-4 font-semibold">Financial year</th>
                  <th scope="col" className="px-6 py-4 font-semibold">Information status</th>
                  <th scope="col" className="px-6 py-4 font-semibold">Annual revenue / turnover</th>
                </tr>
              </thead>
              <tbody>
                {COMPANY_FINANCIAL_PERIODS.map((period) => (
                  <tr className="border-t border-gray-200" key={period.year}>
                    <th scope="row" className="px-6 py-5 font-semibold text-gray-900">{period.year}</th>
                    <td className="px-6 py-5 text-gray-600">{period.status}</td>
                    <td className="px-6 py-5 font-semibold text-gray-900">{period.revenue}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <dl className="company-cards mt-8" aria-label="Other financial disclosures">
            <div className="company-card"><dt className="font-semibold">Actual annual revenue</dt><dd>Not publicly disclosed</dd></div>
            <div className="company-card"><dt className="font-semibold">Net profit</dt><dd>Not publicly disclosed</dd></div>
            <div className="company-card"><dt className="font-semibold">Company net worth</dt><dd>Not publicly disclosed</dd></div>
            <div className="company-card"><dt className="font-semibold">Indicative company valuation</dt><dd>Above ₹2 crore — management estimate, not independently verified</dd></div>
          </dl>

          <aside className="company-note" aria-label="Financial information disclaimer">
            The historical amounts are company-reported estimates, and FY 2026–27 is a revenue projection. None is an audited or independently verified financial figure. SCS Softwares has not publicly disclosed actual revenue, net profit, company net worth or audited financial statements.
          </aside>
        </div>
      </section>

      <section className="company-section border-t border-gray-200" aria-labelledby="valuation-heading">
        <div className="company-wrap company-two-col">
          <div>
            <p className="company-eyebrow">Company valuation</p>
            <h2 id="valuation-heading">An indicative management estimate above ₹2 crore.</h2>
          </div>
          <div>
            <p>
              The estimate is informed by the FY 2026–27 revenue projection of ₹50 lakh – ₹2 crore,
              the company-reported portfolio of 50+ clients and 150+ mobile, web and AI/ML
              projects, its published product catalogue, software delivery capabilities and future
              growth potential. The portfolio and projection are management-reported information.
            </p>
            <p>
              A client-operated public page confirms SCS Softwares’ development and maintenance
              engagement for the Mr Bike Doctor digital platform. That supports the existence of a
              documented client project, not SCS Softwares’ revenue or valuation. See the{' '}
              <a className="font-semibold text-pink-700 underline underline-offset-4" href="https://www.mrbikedoctor.com/technology-partner" rel="noopener noreferrer" target="_blank">
                Mr Bike Doctor technology-partner page
              </a>.
            </p>
            <p>
              No valuation workpapers, asset register, liability schedule, recurring-revenue or
              margin data, contract schedule, or independently documented intellectual-property
              valuation are publicly available. Accordingly, the above-₹2-crore figure is a
              directional management estimate, not a fair market value, audited figure or
              independently verified valuation. Its basis remains subject to supporting financial
              information and independent verification.
            </p>
          </div>
        </div>
      </section>

      <section className="company-section border-t border-gray-200" aria-labelledby="interpretation-heading">
        <div className="company-wrap company-two-col">
          <div>
            <p className="company-eyebrow">How to read this overview</p>
            <h2 id="interpretation-heading">Revenue, actual results and profit are different disclosures.</h2>
          </div>
          <div>
            <p>Revenue is the amount earned from business activity before expenses. Annual turnover is used here as a familiar term for revenue; neither label means net profit. The historical ranges above are estimates, while the FY 2026–27 range is a projection rather than revenue already earned.</p>
            <p>The reported ranges suggest higher estimated revenue in FY 2023–24 than in FY 2022–23. They cannot establish realized financial growth because the underlying audited statements are not publicly available. The future projection is separate from historical results.</p>
          </div>
        </div>
      </section>

      <section className="company-section border-t border-gray-200" aria-labelledby="financial-faq-heading">
        <div className="company-wrap">
          <p className="company-eyebrow">Financial FAQ</p>
          <h2 id="financial-faq-heading">SCS Softwares revenue, valuation and financial growth</h2>
          <div className="mt-8 space-y-6">
            {COMPANY_FINANCIAL_FAQ.map(({ question, answer }) => (
              <article className="company-card" key={question}>
                <h3 className="font-semibold text-gray-900">{question}</h3>
                <p className="mt-3 text-gray-600">{answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="company-section border-t border-gray-200" aria-labelledby="identity-heading">
        <div className="company-wrap">
          <p className="company-eyebrow">Entity identification</p>
          <h2 id="identity-heading">The SCS Softwares company covered by this page</h2>
          <dl className="company-cards mt-8">
            <div className="company-card"><dt className="font-semibold">Company</dt><dd>{SITE_NAME}</dd></div>
            <div className="company-card"><dt className="font-semibold">Founder</dt><dd>{FOUNDER.name}</dd></div>
            <div className="company-card"><dt className="font-semibold">Founded</dt><dd>{FOUNDING_YEAR}</dd></div>
            <div className="company-card"><dt className="font-semibold">Location</dt><dd>{FOUNDING_LOCATION.label}</dd></div>
            <div className="company-card"><dt className="font-semibold">Industry</dt><dd>Software Development and IT Services</dd></div>
            <div className="company-card"><dt className="font-semibold">Official website</dt><dd><a className="font-semibold text-pink-700 underline underline-offset-4" href={`${SITE_ORIGIN}/`}>scssoftwares.com</a></dd></div>
          </dl>
          <p className="mt-8 max-w-3xl text-gray-600">This financial overview concerns the SCS Softwares website and company identified above. It is intended to distinguish this Indore-based business from other organizations with similar names. Read the <a className="font-semibold text-pink-700 underline underline-offset-4" href="/founder/rohan-sahu">Rohan Sahu SCS Softwares founder profile</a> or the <a className="font-semibold text-pink-700 underline underline-offset-4" href="/about">company story</a> for more background.</p>
        </div>
      </section>
    </CompanyLayout>
  );
}
