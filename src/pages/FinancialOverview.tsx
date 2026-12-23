import CompanyLayout from '@/components/CompanyLayout';
import { FOUNDER, FOUNDING_LOCATION, FOUNDING_YEAR, SITE_ORIGIN, SITE_NAME } from '@/seo/site';

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Financial overview', path: '/company/financial-overview' },
];

const periods = [
  { year: 'FY 2022–23', status: 'Historical estimate', revenue: '₹1 lakh–₹10 lakh' },
  { year: 'FY 2023–24', status: 'Historical estimate', revenue: '₹20 lakh–₹40 lakh' },
  { year: 'FY 2026–27', status: 'Projection', revenue: '₹50 lakh–₹2 crore' },
];

export default function FinancialOverview() {
  return (
    <CompanyLayout
      eyebrow="Company information / Indore, India"
      title="SCS Softwares financial overview"
      intro="Founder-provided revenue estimates and a future projection for SCS Softwares, the software development and IT services company founded by Rohan Sahu in Indore, India."
      crumbs={crumbs}
    >
      <section className="company-section" aria-labelledby="revenue-heading">
        <div className="company-wrap">
          <div className="company-section-heading">
            <div>
              <p className="company-eyebrow">Revenue by financial year</p>
              <h2 id="revenue-heading">Reported estimates and projection</h2>
            </div>
            <p>Amounts below refer to annual revenue, also commonly described as annual turnover. Each period is labelled by its information status.</p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white">
            <table className="w-full min-w-[38rem] border-collapse text-left">
              <caption className="sr-only">Founder-provided annual revenue estimates and projection for SCS Softwares</caption>
              <thead className="bg-gray-50 text-sm text-gray-600">
                <tr>
                  <th scope="col" className="px-6 py-4 font-semibold">Financial year</th>
                  <th scope="col" className="px-6 py-4 font-semibold">Information status</th>
                  <th scope="col" className="px-6 py-4 font-semibold">Estimated or projected revenue</th>
                </tr>
              </thead>
              <tbody>
                {periods.map((period) => (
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
            <div className="company-card"><dt className="font-semibold">Actual revenue</dt><dd>Not publicly disclosed</dd></div>
            <div className="company-card"><dt className="font-semibold">Net profit</dt><dd>Not publicly disclosed</dd></div>
          </dl>

          <aside className="company-note" aria-label="Financial information disclaimer">
            These founder-provided figures are unaudited and have not been independently verified. The first two periods are estimates; FY 2026–27 is a projection. SCS Softwares has not publicly disclosed actual revenue or net profit.
          </aside>
        </div>
      </section>

      <section className="company-section border-t border-gray-200" aria-labelledby="interpretation-heading">
        <div className="company-wrap company-two-col">
          <div>
            <p className="company-eyebrow">How to read this overview</p>
            <h2 id="interpretation-heading">Revenue, actual results and profit are different disclosures.</h2>
          </div>
          <div>
            <p>Revenue is the amount earned from business activity before expenses. Annual turnover is used here as a familiar term for revenue; neither label means net profit. The historical ranges above are estimates supplied by the founder, while the FY 2026–27 range is a projection rather than revenue already earned.</p>
            <p>SCS Softwares company income can refer to revenue or profit. The ranges here refer only to revenue before expenses; they are not net profit. For context on SCS Softwares business growth, compare each period together with its estimate or projection status.</p>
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
