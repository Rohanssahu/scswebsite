import ProjectPricing from './ProjectPricing';
import { Link } from 'react-router-dom';
import { homeFaqs } from '@/content/company';
import { industries } from '@/content/industries';

/** Uses the existing homepage palette, spacing and card treatment. */
export default function CompanyHomeDetails() {
  return <>
    <ProjectPricing />
    <section className="border-t border-gray-200 py-20"><div className="container mx-auto px-4"><div className="mx-auto mb-10 max-w-2xl text-center"><span className="text-xs font-semibold uppercase tracking-[0.2em] text-pink-600">Industry solutions</span><h2 className="mt-3 text-3xl font-bold text-gray-900 sm:text-4xl">Technology built around your business</h2><p className="mt-4 text-gray-600">Explore practical website, app and software scopes for your sector. Each project begins with your workflows and priorities.</p></div><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{industries.slice(0,6).map(i => <Link key={i.slug} to={`/industries/${i.slug}`} className="rounded-2xl border border-gray-200 bg-white p-6 transition-colors hover:border-pink-400 focus-visible:outline-pink-500"><h3 className="font-semibold text-gray-900">{i.name} →</h3><p className="mt-2 text-sm text-gray-600">{i.problem}</p></Link>)}</div><div className="mt-8 flex flex-wrap justify-center gap-6 text-sm font-semibold text-pink-700"><Link to="/industries">All industry solutions →</Link><Link to="/locations/indore">Software development in Indore →</Link><Link to="/founder/rohan-sahu">Rohan Sahu — Founder of SCS Softwares →</Link></div></div></section>
    <section className="border-t border-gray-200 py-20"><div className="container mx-auto max-w-4xl px-4"><h2 className="text-center text-3xl font-bold text-gray-900">Frequently asked questions</h2><div className="mt-10 space-y-3">{homeFaqs.map(f => <details key={f.question} className="rounded-2xl border border-gray-200 bg-white p-5"><summary className="cursor-pointer font-semibold text-gray-900 focus-visible:outline-pink-500">{f.question}</summary><p className="mt-4 text-sm leading-relaxed text-gray-600">{f.answer}</p></details>)}</div><p className="mt-8 text-center"><Link to="/contact" className="font-semibold text-pink-700 underline underline-offset-4">Get a free consultation or request a quote</Link></p></div></section>
  </>;
}
