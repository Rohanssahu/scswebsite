/**
 * The founder and company story rendered on `/about`.
 *
 * Every sentence here is owner-verified. The company story is written once so
 * the About page and the dedicated founder profile can share its verified
 * facts without inventing a second version.
 *
 * The prose is English-only, the way `@/content/locations/siteBlocks` and the
 * service and location copy already are. It is deliberately not duplicated per
 * locale or per market: there is one company, one founder and one founding
 * story, and a translated or country-specific variant would be a second version
 * of a fact that has only one true form.
 *
 * Verified facts, and the boundaries around them:
 *   - The company was founded in Indore, Madhya Pradesh, India, in 2022.
 *   - "more than eight years" and "over four years" describe Rohan Sahu's own
 *     career, not the company's trading history. The company has been operating
 *     since 2022 and no line here may suggest otherwise.
 *   - 150+ projects were "contributed to or delivered" — the wording is exact,
 *     because not every one of them was an independently owned SCS Softwares
 *     product.
 *
 * Education is supplied for this profile and names are aligned with the
 * institution records linked from the Education section. Awards,
 * certifications, headcount, offices outside Indore, media coverage, and
 * personal profiles remain deliberately absent. Company-reported financial
 * estimates live on the official company financial overview page, not in About
 * copy or Person data.
 */

import { FOUNDER, FOUNDING_LOCATION, FOUNDING_YEAR } from '@/seo/site';

export interface FounderFact {
  label: string;
  value: string;
}

export interface FounderReason {
  title: string;
  body: string;
}

export const founderExpertise = [
  {
    title: 'Mobile application development',
    body: 'Planning and delivering mobile product experiences connected to APIs, administrative tools and real operating workflows.',
  },
  {
    title: 'Full-stack software development',
    body: 'Connecting user interfaces, backend services and the integrations required to make a complete product usable.',
  },
  {
    title: 'Artificial intelligence and machine learning',
    body: 'Working on AI and machine-learning capabilities as part of software products, assistants and business workflows.',
  },
  {
    title: 'Software architecture and technical leadership',
    body: 'Turning requirements into an implementation plan and coordinating engineering, deployment, maintenance and product improvement.',
  },
  {
    title: 'Business and technology consulting',
    body: 'Clarifying users, constraints and priorities to plan software, AI adoption, workflow automation and digital transformation around an agreed business outcome.',
  },
] as const;

/** Education supplied for the founder profile, with institution names aligned to public records. */
export const founderEducation = {
  degree: 'B.Tech in Computer Science and Engineering (CSE)',
  college: 'Shreejee Institute of Technology and Management',
  collegeLocation: 'Khargone, Madhya Pradesh',
  university: 'Rajiv Gandhi Proudyogiki Vishwavidyalaya (RGPV), Bhopal',
  school: 'HSS Boys Ojhar (Government Higher Secondary School for Boys)',
  schoolLocation: 'Ojhar (Ozar), Barwani, Madhya Pradesh',
  sources: [
    {
      label: 'RGPV institutional listing',
      href: 'https://www.rgpv.ac.in/%5CCDN%5CPubContent%5CAdvertisement%5CAISHE%202025-26011226041819.pdf#page=7',
    },
    {
      label: 'Ministry of Education school listing',
      href: 'https://dsel.education.gov.in/sites/default/files/2021-09/pab_mp_21.pdf',
    },
  ],
} as const;

export const founderVision = {
  objectives: [
    'Build an internationally recognized software development and technology company originating from Indore.',
    'Develop innovative, affordable and scalable technology solutions and products for real-world business and consumer problems.',
    'Help startups, small businesses and enterprises adopt artificial intelligence and digital technologies.',
    'Create technology employment and professional growth opportunities for skilled individuals in India.',
    'Establish long-term technology partnerships with domestic and international companies.',
    "Contribute to India's growing technology and startup ecosystem.",
  ],
  /** Founder-approved statement for publication on the profile. */
  proposedStatement:
    'My vision is to build technology that solves real-world problems, empowers businesses, and creates meaningful opportunities. I want to contribute to India\'s technology ecosystem by building innovative products, developing talented teams, and establishing a globally trusted software company from Indore.',
} as const;

export const founderInterests = [
  {
    title: 'Artificial intelligence and automation',
    body: 'Applying AI and automation to practical business workflows, customer experiences and digital products.',
  },
  {
    title: 'Software products and platforms',
    body: 'Building mobile applications, web platforms and scalable software around real operating needs.',
  },
  {
    title: 'Technology consulting and transformation',
    body: 'Helping organizations assess opportunities, plan software delivery and adopt digital technologies.',
  },
] as const;

export const founderSection = {
  eyebrow: 'Founder & company story',

  /** The visible H2. `/about` keeps its single H1 in the hero above this. */
  heading: `Meet ${FOUNDER.name}, ${FOUNDER.jobTitle}`,

  /** Rendered as real HTML text next to the photograph, not baked into it. */
  name: FOUNDER.name,
  jobTitle: FOUNDER.jobTitle,
  imageSrc: FOUNDER.imagePath,
  imageAlt: FOUNDER.imageAlt,
  imageWidth: FOUNDER.imageWidth,
  imageHeight: FOUNDER.imageHeight,

  /** The one founding line, assembled from the single founding-year constant. */
  origin: `Founded in ${FOUNDING_LOCATION.city} in ${FOUNDING_YEAR}`,
  originDetail: `SCS Softwares was founded in ${FOUNDING_LOCATION.label}.`,

  /**
   * The founder's own record. Written in words rather than as "8+ years" so a
   * reader cannot mistake a personal career length for the company's age — the
   * confusion this whole section exists to remove.
   */
  credentials: [
    'More than eight years in software development',
    'Over four years working directly with freelance and international clients',
  ],

  story: [
    'SCS Softwares was founded in Indore, India, in 2022 by Rohan Sahu, a software professional with more than eight years of experience in technology and over four years of experience working directly with freelance and international clients.',
    'The company was created after Rohan repeatedly observed the same gap in software delivery: clients often had promising ideas and genuine market requirements, but many development teams failed to understand the complete business vision or carry the product through to a production-ready launch. As a result, projects frequently stopped after planning, UI/UX design or frontend development without becoming reliable products that real customers could use.',
    'SCS Softwares was founded to bridge that gap. Its approach connects product understanding, requirements analysis, design, engineering, AI capabilities, testing, deployment and post-launch improvement as one continuous delivery process.',
    'The company has worked with more than 50 clients and contributed to or delivered over 150 mobile, web and AI/ML projects. During the past three years, it has continued supporting clients through long-term development, SaaS delivery, product launches, performance improvements and ongoing product growth.',
    'Today, Rohan leads SCS Softwares with a product-first mindset and a skilled delivery team focused on turning practical ideas into scalable, production-ready software designed for real markets.',
  ],

  /**
   * The two counts the owner has verified, in the one phrasing the site uses.
   * `scripts/verify-dist.mjs` reads these exact strings when it decides which
   * client/project figures are supported, so a different number appearing
   * anywhere still fails the build.
   */
  trackRecord: [
    { label: 'Clients served', value: '50+ clients' },
    { label: 'Mobile, web and AI/ML projects delivered or contributed to', value: '150+ projects' },
    { label: 'Founded in Indore, Madhya Pradesh, India', value: String(FOUNDING_YEAR) },
  ] satisfies FounderFact[],

  whyHeading: 'Why SCS Softwares was founded',
  whyIntro:
    'Three commitments came out of those years of client work, and they still decide how a project runs here.',
  reasons: [
    {
      title: 'Understand the business before writing code',
      body: 'Requirements, users and commercial goals come first. We would rather spend the first week agreeing what the product has to achieve than discover in month three that the build answers the wrong question.',
    },
    {
      title: 'Deliver production-ready products, not incomplete prototypes',
      body: 'A design file, a clickable demo or a frontend with nothing behind it is not a product. Work continues through engineering, testing and deployment until real customers can use it.',
    },
    {
      title: 'Support products after launch through long-term partnerships',
      body: 'Launch is where the real feedback starts. We stay on for the fixes, the performance work and the next set of features, which is why most of our client relationships run for years rather than one release.',
    },
  ] satisfies FounderReason[],

  ctaText:
    'If you are weighing up an idea or an existing product, the quickest way to start is a free project analysis — or write to us and we will read it properly.',
  primaryCta: { label: 'Get a free project analysis', path: '/project-analysis' },
  secondaryCta: { label: 'Contact the team', path: '/contact' },
} as const;

/**
 * The one-line pointer the homepage renders under its "why us" block.
 *
 * It states the founding fact and links through; it does not repeat the story,
 * and it does not stuff "founder" into the anchor text. `/about` is the page
 * that should rank for the founder queries, so the link exists to pass a
 * reader — and a crawler — to it, not to compete with it.
 */
export const homeFounderLink = {
  sentence: `${founderSection.name} founded SCS Softwares in ${FOUNDING_LOCATION.city} in ${FOUNDING_YEAR}, and still leads delivery here.`,
  linkLabel: 'Rohan Sahu — Founder of SCS Softwares',
  path: FOUNDER.profilePath,
} as const;

/** The two owner-verified counts, for the build-time honesty scan. */
export const VERIFIED_COUNT_CLAIMS = ['50+ clients', '150+ projects'] as const;
