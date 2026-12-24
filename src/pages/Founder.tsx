import { Link } from 'react-router-dom';
import CompanyLayout, { companySecondary } from '@/components/CompanyLayout';
import { founderEducation, founderExpertise, founderInterests, founderSection, founderVision } from '@/content/founder';
import { CONTACT, FOUNDER, FOUNDING_LOCATION, FOUNDING_YEAR } from '@/seo/site';

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: FOUNDER.name, path: FOUNDER.profilePath },
];

export default function Founder() {
  return (
    <CompanyLayout
      eyebrow="Founder / SCS Softwares"
      title="Rohan Sahu – Technology Entrepreneur in Indore"
      intro="Founder and owner of SCS Softwares, software developer and technology entrepreneur based in Indore, Madhya Pradesh, India, with a documented technical role for Mr Bike Doctor."
      crumbs={crumbs}
    >
      <section id={FOUNDER.personIdFragment} className="company-section" aria-labelledby="founder-intro-heading">
        <div className="company-wrap company-founder">
          <img
            className="company-portrait"
            src={FOUNDER.imagePath}
            width={FOUNDER.imageWidth}
            height={FOUNDER.imageHeight}
            alt={FOUNDER.imageAlt}
            loading="eager"
            decoding="async"
          />
          <div>
            <p className="company-eyebrow">Based in {FOUNDING_LOCATION.label}</p>
            <h2 id="founder-intro-heading">Founder and owner. Technology entrepreneur and software developer.</h2>
            <p>
              Rohan Sahu founded and owns SCS Softwares, established in {FOUNDING_YEAR} in {FOUNDING_LOCATION.label}. He works
              across mobile application development, full-stack software, software architecture and
              business and technology consulting.
            </p>
            <p>
              Rohan has more than eight years of experience in software development and over four years
              working directly with freelance and international clients. At SCS Softwares, he helps
              translate business requirements into an implementation plan and leads development,
              deployment, maintenance and product improvements.
            </p>
            <p>
              His work at SCS Softwares spans software development, mobile applications and AI solutions,
              with delivery based in Indore and projects supported for clients in India and overseas.
            </p>
            <div className="company-actions">
              <Link to="/contact" className={companySecondary}>Discuss a project ↗</Link>
              <Link to="/about" className="text-sm font-semibold">Read the SCS Softwares company story ↗</Link>
              <Link to="/company/financial-overview" className="text-sm font-semibold">Company revenue estimates and valuation ↗</Link>
              <Link to="/locations/indore" className="text-sm font-semibold">SCS Softwares in Indore ↗</Link>
              <Link to="/insights" className="text-sm font-semibold">Technical writing by Rohan Sahu ↗</Link>
            </div>
          </div>
        </div>

        <dl className="company-wrap company-cards mt-10" aria-label="Professional experience and company-reported portfolio">
          {founderSection.trackRecord.map((fact) => (
            <div className="company-card" key={fact.label}>
              <dt>{fact.label}</dt>
              <dd className="mt-2 text-2xl font-bold text-gray-900">{fact.value}</dd>
            </div>
          ))}
        </dl>
        <p className="company-wrap mt-6 text-sm text-gray-600">
          SCS Softwares reports the founder’s experience and portfolio figures shown here. The client-operated{' '}
          <a className="font-semibold underline underline-offset-4" href="https://www.mrbikedoctor.com/technology-partner" rel="noopener noreferrer" target="_blank">
            Mr Bike Doctor technology-partner page
          </a>{' '}independently confirms the project relationship and Rohan Sahu’s technical role.
        </p>
      </section>

      <section className="company-section border-t border-gray-200" aria-labelledby="founder-about-heading">
        <div className="company-wrap company-two-col">
          <div>
            <p className="company-eyebrow">About Rohan Sahu</p>
            <h2 id="founder-about-heading">Software engineering shaped around real business needs.</h2>
          </div>
          <div>
            <p>
              Based in Indore, Rohan brings software engineering and product thinking together to
              develop digital platforms and business solutions. His work spans mobile applications,
              web platforms, artificial intelligence, business automation and technology consulting.
            </p>
            <p>
              At SCS Softwares, he works with clients to understand their goals, plan the right
              technical approach and guide delivery from development through ongoing improvement.
            </p>
          </div>
        </div>
      </section>

      <section className="company-section border-t border-gray-200" aria-labelledby="founder-education-heading">
        <div className="company-wrap">
          <p className="company-eyebrow">Education</p>
          <h2 id="founder-education-heading">Rohan Sahu’s education and qualification.</h2>
          <div className="company-two-col mt-8">
            <article className="company-card">
              <p className="company-eyebrow">Degree</p>
              <h3>{founderEducation.degree}</h3>
              <p>
                <strong>College:</strong> {founderEducation.college}, {founderEducation.collegeLocation}
              </p>
              <p>
                <strong>University:</strong> {founderEducation.university}
              </p>
            </article>
            <article className="company-card">
              <p className="company-eyebrow">School</p>
              <h3>{founderEducation.school}</h3>
              <p>{founderEducation.schoolLocation}</p>
            </article>
          </div>
          <div className="company-actions mt-6" aria-label="Education institution records">
            {founderEducation.sources.map((source) => (
              <a
                className="text-sm font-semibold underline underline-offset-4"
                href={source.href}
                key={source.href}
                rel="noopener noreferrer"
                target="_blank"
              >
                {source.label} ↗
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="company-section border-t border-gray-200" aria-labelledby="founder-expertise-heading">
        <div className="company-wrap">
          <p className="company-eyebrow">Professional expertise</p>
          <h2 id="founder-expertise-heading">Product thinking connected to software delivery.</h2>
          <div className="company-cards mt-8">
            {founderExpertise.map((area) => (
              <article className="company-card" key={area.title}>
                <h3>{area.title}</h3>
                <p>{area.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="company-section border-t border-gray-200" aria-labelledby="founder-journey-heading">
        <div className="company-wrap company-two-col">
          <div>
            <p className="company-eyebrow">Entrepreneurial journey</p>
            <h2 id="founder-journey-heading">Building SCS Softwares in Indore.</h2>
          </div>
          <div>
            <p>
              Rohan founded SCS Softwares to help clients carry software ideas from requirements and
              product design through engineering, testing, deployment and post-launch support. The
              company is based in Indore, Madhya Pradesh, India, and began in {FOUNDING_YEAR}.
            </p>
            <p>
              The full founding story explains the delivery gap that led to the company and the
              commitments that guide its work.
            </p>
            <Link to="/about#founder" className="font-semibold text-pink-700 underline underline-offset-4">
              Read why Rohan Sahu founded SCS Softwares ↗
            </Link>
          </div>
        </div>
      </section>

      <section className="company-section border-t border-gray-200" aria-labelledby="founder-vision-heading">
        <div className="company-wrap">
          <p className="company-eyebrow">Founder vision</p>
          <h2 id="founder-vision-heading">Technology company ambitions from Indore.</h2>
          <p className="mt-5 max-w-3xl text-gray-600">
            Rohan’s long-term objectives are focused on making useful technology more accessible,
            growing opportunities for skilled people in India and building durable partnerships.
          </p>
          <ul className="company-cards mt-8 list-none p-0">
            {founderVision.objectives.map((objective) => (
              <li className="company-card" key={objective}>{objective}</li>
            ))}
          </ul>
          <blockquote className="company-note mt-8 max-w-4xl">
            <p className="company-eyebrow">Founder vision statement</p>
            <p className="text-base leading-relaxed">“{founderVision.proposedStatement}”</p>
          </blockquote>
        </div>
      </section>

      <section className="company-section border-t border-gray-200" aria-labelledby="founder-interests-heading">
        <div className="company-wrap">
          <p className="company-eyebrow">Business and technology interests</p>
          <h2 id="founder-interests-heading">Practical products, AI and digital transformation.</h2>
          <div className="company-cards mt-8">
            {founderInterests.map((interest) => (
              <article className="company-card" key={interest.title}>
                <h3>{interest.title}</h3>
                <p>{interest.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="company-section border-t border-gray-200" aria-labelledby="founder-financial-heading">
        <div className="company-wrap company-two-col">
          <div>
            <p className="company-eyebrow">Public information</p>
            <h2 id="founder-financial-heading">Personal income and net worth FAQ</h2>
          </div>
          <div className="space-y-4">
            <article className="company-card">
              <h3 className="font-semibold text-gray-900">What is Rohan Sahu’s annual income?</h3>
              <p>
                Rohan Sahu’s actual personal earnings have not been publicly disclosed. No documented
                business assessment of his compensation, owner withdrawals or profit distributions, or
                other personal income supports publishing an annual personal-income estimate. The{' '}
                <Link to="/company/financial-overview" className="font-semibold text-pink-700 underline underline-offset-4">
                  company financial overview
                </Link>{' '}
                reports SCS Softwares’ revenue estimates, a future revenue projection and a separate
                management valuation estimate; those are company figures, not Rohan’s personal earnings.
                The{' '}
                <a className="font-semibold text-pink-700 underline underline-offset-4" href="https://indasaccess.icai.org/Volume-III/AS/asb.html?a=110" rel="noopener noreferrer" target="_blank">
                  ICAI Accounting Standard (AS) 9
                </a>{' '}
                describes revenue as an enterprise inflow, while the{' '}
                <a className="font-semibold text-pink-700 underline underline-offset-4" href="https://www.incometax.gov.in/iec/foportal/help/individual-business-profession" rel="noopener noreferrer" target="_blank">
                  Income Tax Department’s individual filing guidance
                </a>{' '}
                lists multiple income heads for individuals. These references and company disclosures
                provide context only; they do not verify or establish his personal income.
              </p>
            </article>
            <article className="company-card">
              <h3 className="font-semibold text-gray-900">What is Rohan Sahu’s personal net worth?</h3>
              <p>
                Rohan Sahu’s personal net worth, assets and liabilities have not been publicly disclosed.
                SCS Softwares’ management valuation estimate is a company-level figure; it does not
                establish Rohan’s personal assets, liabilities, ownership stake value or net worth. No
                public personal balance sheet or personal net-worth assessment is available.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section id="mr-bike-doctor" className="company-section border-t border-gray-200" aria-labelledby="founder-project-heading">
        <div className="company-wrap">
          <p className="company-eyebrow">Professional association · documented software project</p>
          <h2 id="founder-project-heading">Technical management for Mr Bike Doctor.</h2>
          <div className="company-two-col mt-8">
            <div>
              <p>
                Mr Bike Doctor identifies SCS Softwares as the development and technical maintenance
                partner for its digital platform. Rohan Sahu leads technical management.
              </p>
              <p>
                The documented software scope includes customer and service partner mobile apps, the
                website, backend and API management, booking systems, an admin dashboard,
                infrastructure maintenance and software updates.
              </p>
            </div>
            <div>
              <p>
                This is a technology contribution. Mr Bike Doctor is the client business; SCS Softwares
                and Rohan Sahu are not represented as its business owners. Physical servicing and garage
                operations are handled by the client and its service partners.
              </p>
              <div className="company-actions">
                <Link to="/products/mr-bike-doctor" className={companySecondary}>View the Mr Bike Doctor case study ↗</Link>
                <a className="text-sm font-semibold underline underline-offset-4" href="https://www.mrbikedoctor.com/technology-partner">
                  Read the client’s technology partner information ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="company-section border-t border-gray-200" aria-labelledby="founder-contact-heading">
        <div className="company-wrap company-two-col">
          <div>
            <p className="company-eyebrow">Business contact</p>
            <h2 id="founder-contact-heading">Discuss software projects and technology partnerships.</h2>
          </div>
          <div>
            <p>
              For software development projects, business enquiries or technology partnerships with
              SCS Softwares, contact the team in Indore.
            </p>
            <div className="company-actions">
              <a className={companySecondary} href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              <Link to="/contact" className="text-sm font-semibold">Business enquiry form ↗</Link>
              <Link to="/project-analysis" className="text-sm font-semibold">Discuss a software development project ↗</Link>
            </div>
          </div>
        </div>
      </section>
    </CompanyLayout>
  );
}
