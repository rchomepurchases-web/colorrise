import type { Metadata } from "next";
import Link from "next/link";
import LeadForm from "../LeadForm";
import ReviewQuote from "../ReviewQuote";
import SiteFooter from "../SiteFooter";
import TrustStrip from "../TrustStrip";
import { businessName, businessPhone, safeJsonLd, siteUrl } from "../seo";
import { cityServices, nearbyAreas } from "../site-links";
import type { ServiceArea } from "./data";

export function serviceAreaMetadata(area: ServiceArea): Metadata {
  return {
    title: { absolute: area.title },
    description: area.description,
    alternates: { canonical: `/service-areas/${area.slug}` },
    openGraph: {
      type: "website",
      url: `/service-areas/${area.slug}`,
      title: area.title,
      description: area.description,
      images: [{ url: area.ogImage, width: 1080, height: 1080, alt: businessName }],
    },
    twitter: {
      card: "summary_large_image",
      title: area.title,
      description: area.description,
      images: [area.ogImage],
    },
  };
}

export default function ServiceAreaPage({ area }: { area: ServiceArea }) {
  const pageUrl = `${siteUrl}/service-areas/${area.slug}`;
  const nearby = nearbyAreas(area.slug);
  const faqSchema = { "@type": "FAQPage", mainEntity: area.faq.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })) };
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: `Painting Services in ${area.city}, Arizona`,
        description: area.description,
        provider: { "@id": `${siteUrl}/#business` },
        areaServed: { "@type": "City", name: area.city, containedInPlace: { "@type": "State", name: "Arizona" } },
        url: pageUrl,
      },
      faqSchema,
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "Service Areas", item: `${siteUrl}/service-areas` },
          { "@type": "ListItem", position: 3, name: area.city, item: pageUrl },
        ],
      },
    ],
  };

  return (
    <main className="service-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }} />
      <header className="service-nav">
        <Link className="service-logo" href="/" aria-label={`${businessName} home`}><img src="/Logo - Colorrise - Trans (1080 x 1080 px).png?v=transparent-20260808" alt={businessName} /></Link>
        <nav aria-label="Service area navigation"><Link href="/service-areas">Service areas</Link><Link href="/#services">Services</Link><Link href="/#estimate" className="article-nav-cta">Free estimate</Link></nav>
      </header>

      <section className="service-hero">
        <div className="service-hero-copy"><p className="eyebrow light">Phoenix metro service area</p><h1>House Painters<br /><em>in {area.city}, Arizona.</em></h1><p>{area.intro}</p><div className="hero-actions"><a className="button spectrum" href="#service-estimate">Get a free estimate <span>↗</span></a><a className="text-link" href={`tel:${businessPhone.replace(/[^+\d]/g, "")}`} data-track="service-area-call">(602) 962-7619</a></div></div>
        <img src={area.heroImage} alt={area.heroAlt} />
      </section>

      <TrustStrip />

      <section className="service-benefits section"><div><p className="eyebrow">Serving {area.city}</p><h2>Local service.<br /><em>A higher standard.</em></h2><p>{area.localContext}</p><p><strong>{area.exteriorNote}</strong></p>{area.slug === "chandler-az" && <p>Chandler sits beside Gilbert in the East Valley, so many homeowners compare notes across the city line. Read about <Link href="/service-areas/gilbert-az">house painters in Gilbert</Link> if your project is in Gilbert, or see <Link href="/service-areas/phoenix-az">house painters in Phoenix</Link> for citywide Phoenix coverage.</p>}{area.slug === "scottsdale-az" && <p>Scottsdale projects often sit next to Phoenix neighborhoods, and some homeowners are also planning work in the East Valley. See <Link href="/service-areas/phoenix-az">house painters in Phoenix</Link> for Phoenix coverage, and <Link href="/service-areas/gilbert-az">house painters in Gilbert</Link> for Gilbert stucco, HOA colors, and written estimates.</p>}{area.slug === "tempe-az" && <p>Tempe sits between Phoenix and the East Valley. If the property is in Phoenix, start with <Link href="/service-areas/phoenix-az">house painters in Phoenix</Link>. If it is in Gilbert, see <Link href="/service-areas/gilbert-az">house painters in Gilbert</Link> for HOA communities, stucco prep, and two finish coats on exterior repaints.</p>}</div><div className="benefit-grid"><article><span>01</span><h3>Arizona-ready preparation</h3><p>We inspect surface condition and tailor preparation to sun exposure, stucco, trim, previous coatings, and the needs of your property.</p></article><article><span>02</span><h3>Clear project scope</h3><p>You receive a documented scope so included surfaces, preparation, and finish expectations are clear before work begins.</p></article><article><span>03</span><h3>Professional finish</h3><p>Clean lines, careful protection, professional coatings, and a final walkthrough are built into our process.</p></article></div></section>

      <section className="service-process section"><p className="eyebrow light">Areas we serve nearby</p><h2>{area.city} neighborhoods<br /><em>and surrounding communities.</em></h2><ol>{area.neighborhoods.map((item, index) => <li key={item.name}><span>{String(index + 1).padStart(2, "0")}</span><div><h3>{item.href ? <Link href={item.href}>{item.name}</Link> : item.name}</h3><p>Contact Color Rise to confirm availability and schedule a no-pressure painting estimate.</p></div></li>)}</ol></section>

      <section className="service-benefits section"><div><p className="eyebrow">Painting services</p><h2>Our services in <em>{area.city}.</em></h2></div><div className="benefit-grid">{cityServices.map((service) => <article key={service.href}><h3><Link href={service.href}>{service.label} in {area.city} →</Link></h3><p>{service.text}</p></article>)}</div></section>

      {nearby.length > 0 && <section className="service-process section"><p className="eyebrow light">Nearby areas</p><h2>House painters<br /><em>nearby.</em></h2><ul className="nearby-links">{nearby.map((item) => <li key={item.href}><Link href={item.href}>House painters in {item.name}</Link></li>)}</ul></section>}

      <ReviewQuote estimateHref="#service-estimate" />

      <section className="service-faq section"><div><p className="eyebrow">Local questions</p><h2>Painting in {area.city},<br /><em>answered clearly.</em></h2></div><div>{area.faq.map(([question, answer], index) => <details key={question} open={index === 0}><summary>{question}<span>+</span></summary><p>{answer}</p></details>)}</div></section>

      <section className="estimate section service-estimate" id="service-estimate"><div className="estimate-art"><p>Ready for a<br /><em>higher standard?</em></p></div><div className="estimate-copy"><p className="eyebrow light">Free, no-pressure estimate</p><h2>Tell us about<br />your {area.city} project.</h2><p>Share the details below. We’ll contact you to discuss the scope and schedule an on-site estimate.</p><LeadForm /></div></section>

      <SiteFooter contactHref="#service-estimate" />
    </main>
  );
}
