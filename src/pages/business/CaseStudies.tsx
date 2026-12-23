import { ArrowRight, ArrowUpRight, CheckCircle2, CircleHelp } from 'lucide-react';
import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { mrBikeDoctor as project } from '@/content/mrBikeDoctor';

export default function CaseStudies() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <Header />
      <main id="main-content">
        <section className="bg-gradient-to-br from-orange-50 via-pink-50 to-purple-50">
          <div className="container mx-auto px-4 py-16 sm:py-24">
            <nav aria-label="Breadcrumb" className="text-sm text-gray-600"><Link to="/" className="hover:underline">Home</Link><span aria-hidden="true"> / </span><span aria-current="page">Case studies</span></nav>
            <p className="mt-12 text-xs font-semibold uppercase tracking-[0.2em] text-pink-700">Public project work</p>
            <h1 className="mt-3 max-w-4xl text-4xl font-bold leading-tight sm:text-5xl">A software project we can show.</h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-gray-600">Explore a project SCS Softwares is authorized to describe publicly. We publish the work and evidence available from the project, and leave out unsupported outcome figures and testimonials.</p>
          </div>
        </section>

        <section className="container mx-auto px-4 py-16" aria-labelledby="project-title">
          <article className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-xl shadow-pink-100/30">
            <div className="grid lg:grid-cols-[1fr_0.9fr]">
              <div className="p-6 sm:p-10">
                <p className="text-xs font-semibold uppercase tracking-widest text-pink-700">Client project · Mobility and service</p>
                <h2 id="project-title" className="mt-4 text-3xl font-bold sm:text-4xl">Mr Bike Doctor — complete digital bike service platform</h2>
                <p className="mt-5 leading-relaxed text-gray-600">{project.description}</p>
                <dl className="mt-7 grid gap-4 text-sm sm:grid-cols-2"><div><dt className="text-gray-500">Project scope</dt><dd className="mt-1 font-semibold">Customer and partner apps, website and platform workflows</dd></div><div><dt className="text-gray-500">Published technology</dt><dd className="mt-1 font-semibold">Next.js, React, TypeScript, Tailwind CSS</dd></div><div><dt className="text-gray-500">Client reference</dt><dd className="mt-1 font-semibold">Public project and technology-partner information</dd></div><div><dt className="text-gray-500">Business outcomes</dt><dd className="mt-1 font-semibold">No client-confirmed metrics published</dd></div></dl>
                <div className="mt-8 flex flex-wrap gap-3"><Link to={project.path} className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 px-5 py-3 text-sm font-semibold text-white">Read project details <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link><a href={project.website} className="inline-flex items-center gap-2 rounded-xl border border-gray-300 px-5 py-3 text-sm font-semibold">Visit client website <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></a></div>
              </div>
              <div className="flex items-center bg-[#0c1237] p-5 sm:p-10"><img src={`${project.assets}/mr-bike-doctor-platform-cover.webp`} width="512" height="250" alt="Mr Bike Doctor bike servicing platform project cover" loading="lazy" className="h-auto w-full rounded-2xl" /></div>
            </div>
            <div className="grid gap-4 border-t border-gray-200 bg-gray-50 p-6 sm:grid-cols-2 sm:p-8"><div className="flex gap-3"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" /><p className="text-sm leading-relaxed text-gray-700">Project screenshots and technical scope are available on the detailed project page.</p></div><div className="flex gap-3"><CircleHelp className="mt-0.5 h-5 w-5 shrink-0 text-pink-600" aria-hidden="true" /><p className="text-sm leading-relaxed text-gray-700">The client has not supplied public, measured business outcomes for this case study.</p></div></div>
          </article>
        </section>

        <section className="border-t border-gray-200 bg-white py-16"><div className="container mx-auto flex flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center"><div><h2 className="text-2xl font-bold">Have a similar product or platform to build?</h2><p className="mt-2 text-gray-600">Share the workflow, users and technical constraints. We will help define an appropriate next step.</p></div><Link to="/contact?intent=quote" className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 px-5 py-3 text-sm font-semibold text-white">Discuss a similar project <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link></div></section>
      </main>
      <Footer />
    </div>
  );
}
