import type { Metadata } from "next";
import Link from "next/link";
import { FaqAnswer, LinkedText, faqPlainText } from "../faq-text";
import LeadForm from "../LeadForm";
import ReviewQuote from "../ReviewQuote";
import SiteFooter from "../SiteFooter";
import TrustStrip from "../TrustStrip";
import WhereWePaint from "../WhereWePaint";
import { businessName, businessPhone, safeJsonLd, siteUrl } from "../seo";

export type ServiceContent = {
  slug: string;
  path?: string;
  name: string;
  shortName: string;
  eyebrow: string;
  description: string;
  metaDescription: string;
  image: string;
  imageAlt: string;
  benefits: { title: string; text: string }[];
  process: { title: string; text: string }[];
  faqs: [string, string][];
  packageNote?: string;
  localNote?: string;
  seoTitle?: string;
  heroHeading?: string;
  heroEmphasis?: string;
  heroCtaLabel?: string;
  heroCtaHref?: string;
  heroNote?: string;
  packageEyebrow?: string;
  packageHeading?: string;
  packageCtaLabel?: string;
  packageCtaHref?: string;
  formService?: string;
};

function servicePath(service: ServiceContent) {
  return service.path ?? `/services/${service.slug}`;
}

export function serviceMetadata(service: ServiceContent): Metadata {
  const title = service.seoTitle ?? `${service.name} in Phoenix, AZ`;
  const path = servicePath(service);
  return {
    title,
    description: service.metaDescription,
    alternates: { canonical: path },
    openGraph: { type: "website", url: path, title, description: service.metaDescription, images: [{ url: service.image, alt: service.imageAlt }] },
    twitter: { card: "summary_large_image", title, description: service.metaDescription, images: [service.image] },
  };
}

export default function ServicePage({ service }: { service: ServiceContent }) {
  const path = servicePath(service);
  const serviceUrl = `${siteUrl}${path}`;
  const heroCtaHref = service.heroCtaHref ?? "#service-estimate";
  const packageCtaHref = service.packageCtaHref ?? "#service-estimate";
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", "@id": `${serviceUrl}#service`, name: service.name, description: service.description, provider: { "@id": `${siteUrl}/#business` }, areaServed: { "@type": "City", name: "Phoenix", containedInPlace: { "@type": "State", name: "Arizona" } }, url: serviceUrl },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Services", item: `${siteUrl}/#services` },
        { "@type": "ListItem", position: 3, name: service.shortName, item: serviceUrl },
      ] },
      { "@type": "FAQPage", mainEntity: service.faqs.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text: faqPlainText(text) } })) },
    ],
  };

  return (
    <main className="service-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }} />
      <header className="service-nav">
        <Link className="service-logo" href="/" aria-label={`${businessName} home`}><img src="/Logo - Colorrise - Trans (1080 x 1080 px).png?v=transparent-20260808" alt={businessName} /></Link>
        <nav aria-label="Service page navigation"><Link href="/service-areas">Service areas</Link><Link href="/#services">All services</Link><Link href="/#estimate" className="article-nav-cta" data-track="service-nav-estimate">Free estimate</Link></nav>
      </header>

      <section className="service-hero">
        <div className="service-hero-copy"><p className="eyebrow light">{service.eyebrow}</p><h1>{service.heroHeading ?? service.name}<br /><em>{service.heroEmphasis ?? "in Phoenix, Arizona."}</em></h1><p>{service.description}</p><div className="hero-actions"><a className="button spectrum" href={heroCtaHref} data-track="service-hero-estimate">{service.heroCtaLabel ?? "Get a free estimate"} <span>↗</span></a><a className="text-link" href={`tel:${businessPhone.replace(/[^+\d]/g, "")}`} data-track="service-call">(602) 962-7619</a></div>{service.heroNote && <p className="service-hero-note">{service.heroNote}</p>}</div>
        <img src={service.image} alt={service.imageAlt} />
      </section>

      <TrustStrip includeWarranty />

      <section className="service-benefits section"><div><p className="eyebrow">Built around your property</p><h2>A better finish starts<br />before the <em>first coat.</em></h2>{service.localNote && <p><LinkedText text={service.localNote} /></p>}<p>Painting is available across the metro, including <Link href="/service-areas/phoenix-az">Phoenix</Link>, the <Link href="/service-areas/arcadia-phoenix-az">Arcadia</Link> neighborhood, East Valley cities such as <Link href="/service-areas/gilbert-az">Gilbert</Link> and <Link href="/service-areas/mesa-az">Mesa</Link>, plus <Link href="/service-areas/scottsdale-az">Scottsdale</Link>, <Link href="/service-areas/tempe-az">Tempe</Link>, and <Link href="/service-areas/chandler-az">Chandler</Link>. Those pages cover local housing, HOA notes, stucco and sun exposure, and how a written estimate is put together.</p></div><div className="benefit-grid">{service.benefits.map((benefit, index) => <article key={benefit.title}><span>0{index + 1}</span><h3>{benefit.title}</h3><p>{benefit.text}</p></article>)}</div></section>

      <section className="service-process section"><p className="eyebrow light">Our process</p><h2>Clear steps. <em>Careful execution.</em></h2><ol>{service.process.map((step, index) => <li key={step.title}><span>0{index + 1}</span><div><h3>{step.title}</h3><p>{step.text}</p></div></li>)}</ol></section>

      {service.packageNote && <section className="testimonial section trust-promise"><p className="eyebrow light">{service.packageEyebrow ?? "Color Rise protection options"}</p><blockquote>{service.packageHeading ?? <>Essential. Signature. <em>Premier.</em></>}</blockquote><p style={{fontSize:"16px",letterSpacing:0,textTransform:"none",lineHeight:1.7,maxWidth:"850px",margin:"0 auto 30px"}}>{service.packageNote}</p><a className="button spectrum" href={packageCtaHref}>{service.packageCtaLabel ?? "Compare options at your estimate"} <span>↗</span></a></section>}

      <section className="service-faq section"><div><p className="eyebrow">Good to know</p><h2>{service.shortName}<br /><em>questions answered.</em></h2></div><div>{service.faqs.map(([question, answer], index) => <details key={question} open={index === 0}><summary>{question}<span>+</span></summary><FaqAnswer text={answer} /></details>)}</div></section>

      <ReviewQuote estimateHref="#service-estimate" />
      <WhereWePaint slug={service.slug} serviceLabel={service.shortName} />

      <section className="estimate section service-estimate" id="service-estimate"><div className="estimate-art"><p>Ready for a<br /><em>higher standard?</em></p></div><div className="estimate-copy"><p className="eyebrow light">Free, no-pressure estimate</p><h2>Tell us about<br />your project.</h2><p>Share the details below. We’ll contact you to discuss the scope and schedule an on-site estimate.</p><LeadForm defaultService={service.formService ?? service.name} /></div></section>

      <SiteFooter contactHref="#service-estimate" />
    </main>
  );
}
