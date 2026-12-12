import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Breadcrumbs from '@/components/services/Breadcrumbs';
import '@/styles/company.css';

export const companyPrimary = 'company-button company-button-primary';
export const companySecondary = 'company-button company-button-secondary';

export function CompanyCta() {
  return <section className="company-cta company-wrap"><p className="company-eyebrow">Your next step</p><h2>Let’s build something that works for your business.</h2><p>Tell us what you need to improve. We’ll help define the scope, delivery approach and a practical next step.</p><div className="company-actions"><Link to="/contact" className={companyPrimary}>Discuss your project <span aria-hidden="true">↗</span></Link><Link to="/project-analysis" className={companySecondary}>Submit requirements</Link></div></section>;
}

export default function CompanyLayout({ title, intro, eyebrow, crumbs, children }: { title: string; intro: string; eyebrow: string; crumbs: { name: string; path: string }[]; children: ReactNode }) {
  return <div className="company-site"><Header /><main id="main-content"><div className="company-wrap company-breadcrumb"><Breadcrumbs items={crumbs} /></div><section className="company-wrap company-page-hero"><p className="company-eyebrow">{eyebrow}</p><h1>{title}</h1><p>{intro}</p></section>{children}<CompanyCta /></main><Footer /></div>;
}
