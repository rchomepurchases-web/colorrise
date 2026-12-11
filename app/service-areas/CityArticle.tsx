import type { ReactNode } from "react";
import Link from "next/link";
import LeadForm from "../LeadForm";
import ReviewQuote from "../ReviewQuote";
import SiteFooter from "../SiteFooter";
import TrustStrip from "../TrustStrip";
import { businessName, businessPhoneDisplay, businessPhoneTel, safeJsonLd } from "../seo";
import { cityServices } from "../site-links";

export default function CityArticle({
  city,
  h1,
  lede,
  heroImage,
  heroAlt,
  crumbs,
  jsonLd,
  nearby,
  children,
  faq,
}: {
  city: string;
  h1: string;
  lede: string;
  heroImage: string;
  heroAlt: string;
  crumbs: { name: string; href: string }[];
  jsonLd: unknown;
  nearby: { name: string; href: string }[];
  children: ReactNode;
  faq: [string, string][];
}) {
  return (
    <main className="service-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }} />
      <header className="service-nav">
        <Link className="service-logo" href="/" aria-label={`${businessName} home`}><img src="/Logo - Colorrise - Trans (1080 x 1080 px).png?v=transparent-20260808" alt={businessName} /></Link>
        <nav aria-label="Service area navigation"><Link href="/service-areas">Service areas</Link><Link href="/#services">Services</Link><Link href="#service-estimate" className="article-nav-cta">Free estimate</Link></nav>
      </header>
      <section className="service-hero">
        <div className="service-hero-copy">
          <ol className="city-crumbs">{crumbs.map((crumb) => <li key={crumb.href}><Link href={crumb.href}>{crumb.name}</Link></li>)}</ol>
          <h1 className="city-title">{h1}</h1>
          <p>{lede}</p>
          <div className="hero-actions">
            <a className="button spectrum" href="#service-estimate">Get a free estimate <span>↗</span></a>
            <a className="text-link" href={`tel:${businessPhoneTel}`} data-track="city-call">{businessPhoneDisplay}</a>
          </div>
        </div>
        <img src={heroImage} alt={heroAlt} />
      </section>
      <TrustStrip />
      <section className="section city-prose">{children}</section>
      <section className="service-benefits section">
        <div><p className="eyebrow">Painting services</p><h2>Our services in <em>{city}.</em></h2></div>
        <div className="benefit-grid">{cityServices.map((service) => <article key={service.href}><h3><Link href={service.href}>{service.label} in {city} →</Link></h3><p>{service.text}</p></article>)}</div>
      </section>
      <section className="service-process section">
        <p className="eyebrow light">Nearby areas</p>
        <h2>House painters<br /><em>nearby.</em></h2>
        <ul className="nearby-links">{nearby.map((item) => <li key={item.href}><Link href={item.href}>House painters in {item.name}</Link></li>)}</ul>
      </section>
      <ReviewQuote estimateHref="#service-estimate" />
      <section className="service-faq section">
        <div><p className="eyebrow">Local questions</p><h2>Painting in {city},<br /><em>answered clearly.</em></h2></div>
        <div>{faq.map(([question, answer], index) => <details key={question} open={index === 0}><summary>{question}<span>+</span></summary><p>{answer}</p></details>)}</div>
      </section>
      <section className="estimate section service-estimate" id="service-estimate">
        <div className="estimate-art"><p>Ready for a<br /><em>higher standard?</em></p></div>
        <div className="estimate-copy">
          <p className="eyebrow light">Free, no-pressure estimate</p>
          <h2>Tell us about<br />your {city} project.</h2>
          <p>Share the details below. We’ll contact you to discuss the scope and schedule an on-site estimate.</p>
          <LeadForm />
        </div>
      </section>
      <SiteFooter contactHref="#service-estimate" />
    </main>
  );
}
