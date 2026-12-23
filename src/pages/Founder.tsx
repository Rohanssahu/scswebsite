import { Link } from 'react-router-dom';
import CompanyLayout, { companySecondary } from '@/components/CompanyLayout';
import { founderExpertise, founderSection } from '@/content/founder';
import { FOUNDER, FOUNDING_LOCATION, FOUNDING_YEAR } from '@/seo/site';

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: FOUNDER.name, path: FOUNDER.profilePath },
];

export default function Founder() {
  return (
    <CompanyLayout
      eyebrow="Founder / SCS Softwares"
      title={FOUNDER.name}
      intro="Founder of SCS Softwares. Software developer, entrepreneur and technical lead based in Indore, Madhya Pradesh, India."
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
            <h2 id="founder-intro-heading">Software developer, entrepreneur and technical lead.</h2>
            <p>
              Rohan Sahu founded SCS Softwares in {FOUNDING_YEAR} in {FOUNDING_LOCATION.label}. He works
              across mobile application development, full-stack software, software architecture and
              business and technology consulting.
            </p>
            <p>
              Rohan has more than eight years of experience in software development and over four years
              working directly with freelance and international clients. At SCS Softwares, he helps
              translate business requirements into an implementation plan and leads development,
              deployment, maintenance and product improvements.
            </p>
            <div className="company-actions">
              <Link to="/contact" className={companySecondary}>Discuss a project ↗</Link>
              <Link to="/about" className="text-sm font-semibold">Read the SCS Softwares company story ↗</Link>
              <Link to="/company/financial-overview" className="text-sm font-semibold">Company financial overview ↗</Link>
            </div>
          </div>
        </div>

        <dl className="company-wrap company-cards mt-10" aria-label="Verified professional experience">
          {founderSection.trackRecord.map((fact) => (
            <div className="company-card" key={fact.label}>
              <dt>{fact.label}</dt>
              <dd className="mt-2 text-2xl font-bold text-gray-900">{fact.value}</dd>
            </div>
          ))}
        </dl>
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

      <section id="mr-bike-doctor" className="company-section border-t border-gray-200" aria-labelledby="founder-project-heading">
        <div className="company-wrap">
          <p className="company-eyebrow">Documented software project</p>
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
    </CompanyLayout>
  );
}
