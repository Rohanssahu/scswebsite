import { useRef, useState, type FormEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Globe2,
  Handshake,
  Loader2,
  Send,
  ShieldCheck,
  Users,
} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HoneypotField from '@/components/forms/HoneypotField';
import TurnstileWidget, { type TurnstileWidgetHandle } from '@/components/forms/TurnstileWidget';
import { isLeadCaptureReady } from '@/services/supabaseClient';
import { buildContactRequest, LeadSubmissionError, submitLead } from '@/services/leadService';
import { trackConversion } from '@/utils/conversionAnalytics';
import { captureLeadAttribution } from '@/utils/leadAttribution';
import type { LeadAttribution } from '@/utils/leadAttribution';
import { CONTACT } from '@/seo/site';
import { mrBikeDoctor } from '@/content/mrBikeDoctor';

type BusinessPageKind = 'outsourcing' | 'vendor' | 'developers' | 'react-native';
type EngagementType =
  | 'Fixed-price project development'
  | 'Hourly development contract'
  | 'Monthly dedicated developer hiring'
  | 'Long-term outsourcing partnership'
  | 'White-label software development'
  | 'Staff augmentation'
  | 'Dedicated development team'
  | 'Contract developer';

interface BusinessPageContent {
  eyebrow: string;
  title: string;
  summary: string;
  audience: string;
  outcomes: string[];
  models: EngagementType[];
  services: { label: string; path: string }[];
  faqs: { question: string; answer: string }[];
  serviceOptions: string[];
  event: 'vendor_enquiry' | 'hire_developer_enquiry' | 'generate_lead';
  defaultService: string;
}

const COMMON_MODELS: EngagementType[] = [
  'Fixed-price project development',
  'Hourly development contract',
  'Monthly dedicated developer hiring',
  'Long-term outsourcing partnership',
  'White-label software development',
  'Staff augmentation',
];

const PAGES: Record<BusinessPageKind, BusinessPageContent> = {
  outsourcing: {
    eyebrow: 'Software development outsourcing from India',
    title: 'Software outsourcing with clear scope, steady delivery and code ownership.',
    summary:
      'Extend your delivery capacity or outsource a complete software build to an India-based engineering partner. Work is scoped in writing, reviewed in working software and handed over with the code and project assets.',
    audience: 'For product teams, startups and established companies that need dependable engineering capacity without creating another delivery layer.',
    outcomes: [
      'Agree the deliverables, assumptions, milestones and exclusions before development starts.',
      'Choose a project team or named developers for a defined period.',
      'Review a working build regularly and make changes against the agreed scope.',
      'Keep ownership of source code, design files and cloud accounts in your business.',
    ],
    models: COMMON_MODELS,
    services: [
      { label: 'Custom software development', path: '/services/custom-software-development' },
      { label: 'Mobile app development', path: '/services/mobile-app-development' },
      { label: 'Web application development', path: '/services/web-application-development' },
      { label: 'SaaS development', path: '/services/saas-development' },
      { label: 'AI and automation', path: '/services/ai-development' },
    ],
    faqs: [
      { question: 'How does software outsourcing with SCS Softwares work?', answer: 'We first review your goals, existing systems, users, constraints and budget. We then propose a written scope or developer engagement, agree a review cadence and begin after the working arrangement is clear.' },
      { question: 'Can you work with an existing in-house team?', answer: 'Yes. The engagement can cover a discrete build, a defined engineering role or extra capacity alongside your team. Access, responsibilities, overlap hours and handover are agreed before work begins.' },
      { question: 'Who owns the source code?', answer: 'Code, designs and infrastructure ownership are documented in the project agreement. Handover and access expectations are agreed at the start of the engagement.' },
      { question: 'Do you work with international companies?', answer: 'SCS Softwares is based in Indore, India and delivers international projects remotely. Working hours, communication and commercial terms are agreed directly for each engagement.' },
    ],
    serviceOptions: ['Custom software development', 'Mobile application development', 'Web and SaaS development', 'AI and workflow automation', 'Engineering capacity'],
    event: 'generate_lead',
    defaultService: 'Custom software development',
  },
  vendor: {
    eyebrow: 'Vendor partnership and white-label development',
    title: 'A software delivery partner for agencies, IT vendors and growing companies.',
    summary:
      'Add delivery capacity for client work, product development or a long-term technology partnership. Bring your existing process and client relationship; we will agree the scope, responsibilities, communication and delivery model together.',
    audience: 'For IT companies, digital agencies, startups and enterprise teams that need a reliable development partner or an additional engineering team.',
    outcomes: [
      'Support a clearly defined project or a continuing delivery relationship.',
      'Agree white-label responsibilities, client communication and approval steps up front.',
      'Add developers or a delivery team when your own capacity is constrained.',
      'Keep each workstream visible through regular reviews and documented handover.',
    ],
    models: COMMON_MODELS,
    services: [
      { label: 'Custom software development', path: '/services/custom-software-development' },
      { label: 'Mobile app development', path: '/services/mobile-app-development' },
      { label: 'Web application development', path: '/services/web-application-development' },
      { label: 'SaaS development', path: '/services/saas-development' },
      { label: 'DevOps engineering', path: '/services/devops-engineering' },
    ],
    faqs: [
      { question: 'Can SCS Softwares deliver work under our agency brand?', answer: 'White-label work can be discussed. Before starting, both teams should agree who communicates with the client, what can be disclosed, review and acceptance responsibilities, and how access and handover are handled.' },
      { question: 'Can you join an existing vendor or product team?', answer: 'Yes. Share your delivery process, technical environment, access requirements and the role or workstream you need covered. We will confirm fit and availability before proposing a start.' },
      { question: 'Which engagement models are available?', answer: 'Projects can be fixed-price after scope review, hourly, monthly for dedicated developers, staff augmentation or a longer-term outsourcing partnership.' },
      { question: 'How do you protect delivery continuity?', answer: 'The team, communication channel, review cadence, documentation and code handover are set out before work starts. We do not promise a specific result before reviewing the scope.' },
    ],
    serviceOptions: ['Custom software development', 'Mobile application development', 'Web and SaaS development', 'AI and workflow automation', 'White-label engineering capacity'],
    event: 'vendor_enquiry',
    defaultService: 'White-label engineering capacity',
  },
  developers: {
    eyebrow: 'Hire dedicated and contract software developers',
    title: 'Add software developers who fit your project and working model.',
    summary:
      'Hire dedicated developers in India for a defined project, contract period or staff augmentation need. Tell us the role, stack, expected overlap and duration so we can discuss a realistic fit and availability.',
    audience: 'For companies that need contract developers, remote mobile app engineers or a dedicated development team to extend existing capacity.',
    outcomes: [
      'Discuss the role, responsibilities, seniority and technical environment before matching.',
      'Choose contract, monthly dedicated developer, staff augmentation or team delivery.',
      'Agree expected overlap, reporting and review cadence with your team.',
      'Start with a defined work plan and make continuation decisions against reviewed work.',
    ],
    models: ['Monthly dedicated developer hiring', 'Contract developer', 'Staff augmentation', 'Dedicated development team', 'Hourly development contract'],
    services: [
      { label: 'Mobile app development', path: '/services/mobile-app-development' },
      { label: 'Custom software development', path: '/services/custom-software-development' },
      { label: 'Web application development', path: '/services/web-application-development' },
      { label: 'React Native developer hiring', path: '/hire-react-native-developers' },
    ],
    faqs: [
      { question: 'Can I hire one dedicated developer?', answer: 'You can enquire about an individual developer or a small team. The role, experience needed, start date and current availability must be confirmed before a match is offered.' },
      { question: 'Can developers work with our existing team?', answer: 'Yes. Share your tools, code review expectations, time-zone overlap and team responsibilities. We will discuss access and delivery expectations before an engagement begins.' },
      { question: 'What does staff augmentation include?', answer: 'Staff augmentation adds agreed engineering capacity to your team for a defined period. Your enquiry should describe the role, responsibilities, expected hours and how the developer will work with your team.' },
      { question: 'Can you provide a dedicated development team?', answer: 'A team can be discussed when the scope, required roles and duration are clear. Team composition and availability are confirmed as part of the proposal.' },
    ],
    serviceOptions: ['React Native developer', 'Mobile app developer', 'Frontend developer', 'Backend developer', 'Full-stack developer', 'QA / test engineer', 'DevOps engineer', 'Dedicated development team'],
    event: 'hire_developer_enquiry',
    defaultService: 'Dedicated development team',
  },
  'react-native': {
    eyebrow: 'Hire React Native developers',
    title: 'React Native developers for mobile products and existing apps.',
    summary:
      'Add contract or dedicated React Native development capacity for a new mobile product, an existing app or a specific release. Share your current stack, target platforms, integrations and team setup so the engagement can be scoped clearly.',
    audience: 'For product owners and engineering teams looking for remote React Native developers in India for iOS and Android work.',
    outcomes: [
      'Build cross-platform mobile features around your product requirements and API contracts.',
      'Extend an existing React Native app after reviewing its codebase and release setup.',
      'Integrate mobile workflows such as authentication, notifications, maps and payments where scope permits.',
      'Agree testing, store release responsibilities and handover before implementation.',
    ],
    models: ['Contract developer', 'Monthly dedicated developer hiring', 'Staff augmentation', 'Dedicated development team', 'Hourly development contract'],
    services: [
      { label: 'Mobile app development', path: '/services/mobile-app-development' },
      { label: 'Hire developers', path: '/hire-developers' },
      { label: 'Custom software development', path: '/services/custom-software-development' },
    ],
    faqs: [
      { question: 'Can you work on an existing React Native app?', answer: 'Yes. We first review the repository, dependencies, build process, release history and current issues. The review helps identify access needs and a safe first scope.' },
      { question: 'Can one React Native codebase support iOS and Android?', answer: 'React Native supports cross-platform development, but platform-specific requirements still need to be reviewed. The actual scope depends on device features, existing native modules, integrations and release requirements.' },
      { question: 'Can a React Native developer join our team?', answer: 'Contract or staff augmentation arrangements can be discussed. We confirm role fit, availability, expected overlap and responsibilities before any start date is agreed.' },
      { question: 'What information should I include?', answer: 'Share the app stage, iOS and Android targets, existing repository or architecture, required integrations, expected role and your budget range.' },
    ],
    serviceOptions: ['React Native app development', 'React Native app maintenance', 'Mobile feature development', 'React Native team augmentation'],
    event: 'hire_developer_enquiry',
    defaultService: 'React Native app development',
  },
};

const INPUT = 'w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:border-pink-500 focus:outline-none focus:ring-2 focus:ring-pink-100';
const LABEL = 'mb-2 block text-sm font-medium text-gray-700';
const ENGAGEMENTS: EngagementType[] = [
  'Fixed-price project development',
  'Hourly development contract',
  'Monthly dedicated developer hiring',
  'Long-term outsourcing partnership',
  'White-label software development',
  'Staff augmentation',
  'Dedicated development team',
  'Contract developer',
];
const BUDGETS = ['Under US$5,000', 'US$5,000–15,000', 'US$15,000–50,000', 'US$50,000–100,000', 'Over US$100,000', 'Not sure yet'];

function BusinessEnquiryForm({ content, route }: { content: BusinessPageContent; route: string }) {
  const { i18n } = useTranslation();
  const [loading, setLoading] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [honeypot, setHoneypot] = useState('');
  const [error, setError] = useState('');
  const [reference, setReference] = useState('');
  const turnstileRef = useRef<TurnstileWidgetHandle>(null);
  const [values, setValues] = useState({ name: '', company: '', email: '', country: '', service: content.defaultService, engagement: content.models[0], budget: '', description: '' });

  const update = (field: keyof typeof values, value: string) => setValues((current) => ({ ...current, [field]: value }));

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (loading || honeypot) return;
    setError('');
    setReference('');
    if (values.description.trim().length < 20) {
      setError('Please add at least 20 characters about the project or role you need.');
      return;
    }
    if (isLeadCaptureReady && !turnstileToken) {
      setError('Complete the human verification before submitting.');
      return;
    }
    setLoading(true);
    try {
      const attribution: LeadAttribution | null = captureLeadAttribution(window.location.pathname);
      const request = buildContactRequest(
        {
          name: values.name,
          email: values.email,
          company: values.company,
          country: values.country,
          service: values.service,
          budgetRange: values.budget,
          message: `Engagement type: ${values.engagement}\nProject or role description: ${values.description}`,
        },
        turnstileToken ?? 'emailjs-fallback-token',
        { route, language: i18n.language, engagementType: values.engagement, attribution: attribution ?? undefined },
        honeypot,
      );

      let receipt = '';
      if (isLeadCaptureReady) {
        const result = await submitLead(request);
        receipt = result.referenceCode;
      } else {
        // Same supported EmailJS fallback as the existing Contact page. When
        // the secure lead path is configured, it is always the only path used.
        const { sendEnquiryEmail } = await import('@/services/enquiryEmail');
        await sendEnquiryEmail(
          {
            ...values,
            service: `${values.service} — ${values.engagement}`,
            message: `Engagement type: ${values.engagement}\nBudget: ${values.budget}\nCountry: ${values.country}\n\n${values.description}`,
          },
          route,
        );
      }

      if (content.event !== 'generate_lead') trackConversion(content.event);
      trackConversion('generate_lead');
      if (content.event === 'generate_lead') trackConversion('quote_request');
      setReference(receipt || 'submitted');
      setValues({ name: '', company: '', email: '', country: '', service: content.defaultService, engagement: content.models[0], budget: '', description: '' });
    } catch (submitError) {
      if (submitError instanceof LeadSubmissionError) {
        setError(submitError.code === 'rate_limited' ? 'Too many requests. Please wait and try again.' : submitError.message);
      } else {
        setError(`We could not confirm delivery. Please retry or email us at ${CONTACT.email}.`);
      }
    } finally {
      turnstileRef.current?.reset();
      setLoading(false);
      if (isLeadCaptureReady) setTurnstileToken(null);
    }
  };

  return (
    <section id="enquiry" className="border-t border-gray-200 bg-white py-20" aria-labelledby="enquiry-heading">
      <div className="container mx-auto grid gap-10 px-4 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-pink-700">Start a conversation</p>
          <h2 id="enquiry-heading" className="mt-3 text-3xl font-bold text-gray-900 sm:text-4xl">Discuss your requirement</h2>
          <p className="mt-5 leading-relaxed text-gray-600">Share the essentials. The team will review your requirement and reply with a suitable next step. A proposal or start date is confirmed only after scope and availability are reviewed.</p>
          <p className="mt-6 text-sm text-gray-600">Prefer a general conversation first? <Link className="font-semibold text-pink-700 underline" to="/contact">Contact the team</Link> or email <a className="break-words font-semibold text-pink-700 underline" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-5 rounded-3xl border border-gray-200 bg-gray-50 p-6 sm:p-8" noValidate={false}>
          <HoneypotField value={honeypot} onChange={setHoneypot} />
          <div className="grid gap-5 sm:grid-cols-2">
            <div><label className={LABEL} htmlFor={`${route}-name`}>Full name *</label><input id={`${route}-name`} className={INPUT} autoComplete="name" maxLength={100} minLength={2} required value={values.name} onChange={(e) => update('name', e.target.value)} /></div>
            <div><label className={LABEL} htmlFor={`${route}-email`}>Business email *</label><input id={`${route}-email`} className={INPUT} type="email" autoComplete="email" maxLength={254} required value={values.email} onChange={(e) => update('email', e.target.value)} /></div>
            <div><label className={LABEL} htmlFor={`${route}-company`}>Company name *</label><input id={`${route}-company`} className={INPUT} autoComplete="organization" maxLength={150} required value={values.company} onChange={(e) => update('company', e.target.value)} /></div>
            <div><label className={LABEL} htmlFor={`${route}-country`}>Country *</label><input id={`${route}-country`} className={INPUT} autoComplete="country-name" maxLength={100} required placeholder="Country where your business is based" value={values.country} onChange={(e) => update('country', e.target.value)} /></div>
            <div><label className={LABEL} htmlFor={`${route}-service`}>Service requirement *</label><select id={`${route}-service`} className={INPUT} required value={values.service} onChange={(e) => update('service', e.target.value)}>{content.serviceOptions.map((option) => <option key={option}>{option}</option>)}</select></div>
            <div><label className={LABEL} htmlFor={`${route}-engagement`}>Engagement type *</label><select id={`${route}-engagement`} className={INPUT} required value={values.engagement} onChange={(e) => update('engagement', e.target.value)}>{ENGAGEMENTS.filter((option) => content.models.includes(option)).map((option) => <option key={option}>{option}</option>)}</select></div>
            <div className="sm:col-span-2"><label className={LABEL} htmlFor={`${route}-budget`}>Estimated project budget *</label><select id={`${route}-budget`} className={INPUT} required value={values.budget} onChange={(e) => update('budget', e.target.value)}><option value="">Choose a range</option>{BUDGETS.map((budget) => <option key={budget}>{budget}</option>)}</select></div>
            <div className="sm:col-span-2"><label className={LABEL} htmlFor={`${route}-description`}>Project or role description *</label><textarea id={`${route}-description`} className={INPUT} rows={6} minLength={20} maxLength={4500} required placeholder="What are you building or hiring for? Include the scope, role, current stack and expected timing." value={values.description} onChange={(e) => update('description', e.target.value)} /></div>
          </div>
          {isLeadCaptureReady && <TurnstileWidget ref={turnstileRef} onToken={setTurnstileToken} />}
          <p className="text-xs leading-relaxed text-gray-500">By submitting, you agree that SCS Softwares may store these details to respond to your enquiry. Read our <Link className="underline" to="/PrivacyPolicy">privacy policy</Link>.</p>
          {error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</p>}
          {reference && <p role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">Your enquiry was submitted. {reference !== 'submitted' && <>Reference: <strong>{reference}</strong>. </>}We will review the details and reply by email.</p>}
          <button disabled={loading} type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-pink-300/30 disabled:cursor-wait disabled:opacity-70">
            {loading ? <><Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Sending enquiry…</> : <><Send className="h-4 w-4" aria-hidden="true" /> Send enquiry</>}
          </button>
        </form>
      </div>
    </section>
  );
}

export default function BusinessLandingPage({ kind: forcedKind }: { kind?: BusinessPageKind } = {}) {
  const location = useLocation();
  const kind = forcedKind ?? (location.pathname === '/software-outsourcing'
    ? 'outsourcing'
    : location.pathname === '/vendor-partnership'
      ? 'vendor'
      : location.pathname === '/hire-react-native-developers'
        ? 'react-native'
        : 'developers');
  const content = PAGES[kind];
  const route = location.pathname;
  const isHiring = kind === 'developers' || kind === 'react-native';
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <Header />
      <main id="main-content">
        <section className="relative overflow-hidden bg-gradient-to-br from-orange-50 via-pink-50 to-purple-50">
          <div aria-hidden="true" className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[48rem] -translate-x-1/2 rounded-full bg-pink-200/50 blur-3xl" />
          <div className="container relative mx-auto px-4 py-16 sm:py-24">
            <nav aria-label="Breadcrumb" className="text-sm text-gray-600"><Link to="/" className="hover:underline">Home</Link><span aria-hidden="true"> / </span><Link to="/services" className="hover:underline">Services</Link><span aria-hidden="true"> / </span><span aria-current="page">{content.eyebrow}</span></nav>
            <div className="mt-12 grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-pink-200 bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-pink-700"><Handshake className="h-4 w-4" aria-hidden="true" />{content.eyebrow}</span>
                <h1 className="mt-6 max-w-4xl text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">{content.title}</h1>
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-gray-600">{content.summary}</p>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-gray-600">{content.audience}</p>
                <div className="mt-8 flex flex-wrap gap-3"><a href="#enquiry" className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-pink-300/30">{kind === 'vendor' ? 'Discuss vendor partnership' : isHiring ? 'Enquire about developers' : 'Request an outsourcing proposal'} <ArrowRight className="h-4 w-4" aria-hidden="true" /></a><Link to="/case-studies" className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-6 py-3.5 text-sm font-semibold text-gray-800">View project reference</Link></div>
              </div>
              <aside className="rounded-3xl border border-white bg-white/85 p-6 shadow-xl shadow-purple-100/50 sm:p-8" aria-label="How the engagement is run">
                <div className="flex items-center gap-3"><ShieldCheck className="h-7 w-7 text-pink-600" aria-hidden="true" /><h2 className="text-xl font-bold">A clear working arrangement</h2></div>
                <ul className="mt-6 space-y-4">{['Written scope and responsibilities', 'Named delivery contact and regular reviews', 'Source code and handover expectations agreed', 'Remote delivery from Indore, India'].map((item) => <li key={item} className="flex gap-3 text-sm leading-relaxed text-gray-700"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />{item}</li>)}</ul>
                <p className="mt-6 border-t border-gray-200 pt-5 text-xs leading-relaxed text-gray-500">Availability, team composition and commercial terms are confirmed after reviewing your requirement.</p>
              </aside>
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 py-20" aria-labelledby="approach-heading">
          <div className="mx-auto max-w-3xl text-center"><p className="text-xs font-semibold uppercase tracking-[0.2em] text-pink-700">How we can work together</p><h2 id="approach-heading" className="mt-3 text-3xl font-bold sm:text-4xl">Choose a delivery model that fits the work.</h2><p className="mt-4 text-gray-600">The engagement is shaped around your scope, team and delivery responsibilities. We confirm the model after discussing the details.</p></div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{content.models.map((model, index) => <article key={model} className="rounded-2xl border border-gray-200 bg-white p-6"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-pink-50 text-pink-700">{index % 3 === 0 ? <Code2 className="h-5 w-5" aria-hidden="true" /> : index % 3 === 1 ? <Users className="h-5 w-5" aria-hidden="true" /> : <Handshake className="h-5 w-5" aria-hidden="true" />}</div><h3 className="mt-4 font-semibold">{model}</h3><p className="mt-2 text-sm leading-relaxed text-gray-600">Scope, responsibilities, review cadence and handover are agreed before the engagement starts.</p></article>)}</div>
        </section>

        <section className="border-y border-gray-200 bg-white py-20" aria-labelledby="benefits-heading"><div className="container mx-auto grid gap-10 px-4 lg:grid-cols-2"><div><p className="text-xs font-semibold uppercase tracking-[0.2em] text-pink-700">What to expect</p><h2 id="benefits-heading" className="mt-3 text-3xl font-bold sm:text-4xl">A delivery relationship you can inspect.</h2><p className="mt-5 leading-relaxed text-gray-600">SCS Softwares builds and maintains mobile, web and custom software from Indore. The engagement starts by understanding your product, existing technology and business constraints, then agreeing how progress and decisions will be reviewed.</p></div><ul className="space-y-4">{content.outcomes.map((item) => <li key={item} className="flex gap-3 rounded-xl border border-gray-200 bg-gray-50 p-4 text-sm leading-relaxed text-gray-700"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />{item}</li>)}</ul></div></section>

        <section className="container mx-auto px-4 py-20" aria-labelledby="capabilities-heading"><div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]"><div><p className="text-xs font-semibold uppercase tracking-[0.2em] text-pink-700">Relevant engineering capabilities</p><h2 id="capabilities-heading" className="mt-3 text-3xl font-bold sm:text-4xl">Bring the work that matches your roadmap.</h2><p className="mt-5 leading-relaxed text-gray-600">A proposed team and stack depend on the project. These are the existing service areas to explore before you describe a specific requirement.</p><div className="mt-7 flex flex-wrap gap-2">{['React Native', 'React', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Supabase', 'LiveKit', 'AI / ML'].map((technology) => <span key={technology} className="rounded-full border border-gray-200 bg-white px-3 py-2 text-xs font-medium text-gray-700">{technology}</span>)}</div></div><div className="grid gap-3 sm:grid-cols-2">{content.services.map((service) => <Link key={service.path} to={service.path} className="group flex items-center justify-between gap-4 rounded-2xl border border-gray-200 bg-white p-5 text-sm font-semibold text-gray-800 hover:border-pink-300"><span>{service.label}</span><ArrowRight className="h-4 w-4 shrink-0 text-pink-600 transition-transform group-hover:translate-x-1" aria-hidden="true" /></Link>)}</div></div></section>

        <section className="border-y border-gray-200 bg-[#111631] py-20 text-white" aria-labelledby="reference-heading"><div className="container mx-auto grid items-center gap-8 px-4 lg:grid-cols-[0.7fr_1.3fr]"><div><p className="text-xs font-semibold uppercase tracking-[0.2em] text-pink-300">Public project reference</p><h2 id="reference-heading" className="mt-3 text-3xl font-bold sm:text-4xl">A real platform, with work you can inspect.</h2><p className="mt-5 leading-relaxed text-gray-300">{mrBikeDoctor.description}</p><Link to={mrBikeDoctor.path} className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-gray-900">Explore the project <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link></div><div className="grid gap-4 sm:grid-cols-2"><img src={`${mrBikeDoctor.assets}/mr-bike-doctor-customer-home.webp`} width="384" height="762" loading="lazy" alt="Public Mr Bike Doctor customer mobile app screen" className="mx-auto max-h-[420px] w-auto rounded-2xl bg-white p-2" /><div className="rounded-2xl border border-white/15 bg-white/5 p-6"><Globe2 className="h-6 w-6 text-pink-300" aria-hidden="true" /><h3 className="mt-4 text-lg font-semibold">Website, customer and partner workflows</h3><p className="mt-3 text-sm leading-relaxed text-gray-300">The public project describes a website, customer and partner applications, booking workflows and platform support. It does not publish client-confirmed business outcome metrics.</p><p className="mt-4 text-xs text-gray-400">Verified project reference · Next.js · React · TypeScript · Tailwind CSS</p></div></div></div></section>

        <section className="container mx-auto px-4 py-20" aria-labelledby="faq-heading"><div className="mx-auto max-w-3xl"><p className="text-xs font-semibold uppercase tracking-[0.2em] text-pink-700">Common questions</p><h2 id="faq-heading" className="mt-3 text-3xl font-bold sm:text-4xl">Before you enquire</h2><div className="mt-8 space-y-3">{content.faqs.map((faq) => <details key={faq.question} className="group rounded-2xl border border-gray-200 bg-white p-5"><summary className="cursor-pointer list-none font-semibold text-gray-900 marker:hidden">{faq.question}</summary><p className="mt-3 text-sm leading-relaxed text-gray-600">{faq.answer}</p></details>)}</div></div></section>

        <BusinessEnquiryForm content={content} route={route} />
      </main>
      <Footer />
    </div>
  );
}
