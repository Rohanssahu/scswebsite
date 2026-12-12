import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { mrBikeDoctor as project } from '@/content/mrBikeDoctor';

/** Always appears before the product catalogue; client work is labelled separately. */
export default function MrBikeDoctorFeatured() {
  return (
    <section aria-labelledby="featured-project-title" className="container mx-auto px-4 pb-16">
      <article className="overflow-hidden rounded-3xl border border-pink-200 bg-white shadow-xl shadow-pink-100/40">
        <div className="grid lg:grid-cols-2">
          <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-12">
            <div className="flex items-center gap-3">
              <img src={`${project.assets}/mr-bike-doctor-logo.webp`} width="128" height="128" alt="Mr Bike Doctor brand logo" className="h-16 w-16 rounded-xl object-cover" loading="lazy" />
              <span className="text-xs font-semibold uppercase tracking-widest text-pink-700">Featured client project</span>
            </div>
            <h2 id="featured-project-title" className="mt-6 text-3xl font-bold leading-tight sm:text-4xl">Mr Bike Doctor <span className="text-gradient-ai">— Complete Digital Bike Service Platform</span></h2>
            <p className="mt-5 leading-relaxed text-gray-600">{project.description}</p>
            <ul className="mt-6 flex flex-wrap gap-2 text-xs font-medium text-gray-700" aria-label="Project technology and scope">
              {['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Customer & partner apps'].map(label => <li key={label} className="rounded-full bg-gray-100 px-3 py-2">{label}</li>)}
            </ul>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Link to={project.path} className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 px-5 py-3 text-sm font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pink-600">View Case Study <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
              <a href={project.website} className="inline-flex items-center gap-1 text-sm font-semibold text-pink-700 underline-offset-4 hover:underline">Visit Mr Bike Doctor website <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></a>
            </div>
            <p className="mt-5 text-xs leading-relaxed text-gray-500">Client business: Mr Bike Doctor. Technology development and maintenance partner: SCS Softwares. Technical management by <Link to="/founder/rohan-sahu" className="font-semibold text-pink-700 underline underline-offset-2">Rohan Sahu, Founder of SCS Softwares</Link>.</p>
          </div>
          <Link to={project.path} aria-label="View Mr Bike Doctor project" className="flex items-center bg-[#0c1237] p-4 sm:p-8 focus-visible:outline focus-visible:outline-2 focus-visible:outline-pink-500">
            <img src={`${project.assets}/mr-bike-doctor-platform-cover.webp`} srcSet={`${project.assets}/mr-bike-doctor-platform-cover-320.webp 320w, ${project.assets}/mr-bike-doctor-platform-cover.webp 512w`} sizes="(min-width: 1024px) 50vw, 100vw" width="512" height="250" alt="Original Mr Bike Doctor bike service banner showing the brand, motorcycle and mobile booking experience" className="h-auto w-full rounded-xl" loading="lazy" decoding="async" />
          </Link>
        </div>
      </article>
    </section>
  );
}
