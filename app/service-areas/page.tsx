import type { Metadata } from "next";
import Link from "next/link";
import LeadForm from "../LeadForm";
import SiteFooter from "../SiteFooter";
import { businessName, safeJsonLd, siteUrl } from "../seo";
import { featuredServiceAreas } from "./data";

const title = "Painting Service Areas | Phoenix Metro | Color Rise";
const description = "Color Rise Coatings paints homes across the Phoenix metro: Phoenix, Paradise Valley, Scottsdale, Arcadia, Ahwatukee, Tempe, Chandler, Gilbert, Mesa.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/service-areas" },
  openGraph: {
    type: "website",
    url: "/service-areas",
    title,
    description,
    images: [{ url: "/Logo - Colorrise - Trans (1080 x 1080 px).png", width: 1080, height: 1080, alt: "Color Rise Coatings" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/Logo - Colorrise - Trans (1080 x 1080 px).png"] },
};

const extraCards = [
  { slug: "paradise-valley-az", city: "Paradise Valley", description: "Licensed Paradise Valley house painters (ROC #368973). Careful prep, two finish coats on exteriors, and a clear written estimate. Free estimates." },
  { slug: "arcadia-phoenix-az", city: "Arcadia", description: "House painters for Arcadia homes in Phoenix. Licensed (ROC #368973), careful prep, two finish coats on exteriors, clear written estimates. Free quotes." },
  { slug: "ahwatukee-az", city: "Ahwatukee", description: "Ahwatukee house painters, licensed (ROC #368973). HOA-ready estimates, careful prep, two finish coats on exteriors. Free written estimates." },
];

const cardOrder = ["phoenix-az", "paradise-valley-az", "scottsdale-az", "arcadia-phoenix-az", "ahwatukee-az", "tempe-az", "chandler-az", "gilbert-az", "mesa-az", "queen-creek-az"];

export default function ServiceAreasPage() {
  const cards = [...featuredServiceAreas.map((area) => ({ slug: area.slug, city: area.city, description: area.description })), ...extraCards]
    .sort((a, b) => cardOrder.indexOf(a.slug) - cardOrder.indexOf(b.slug));
  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Color Rise Coatings service areas",
    itemListElement: cards.map((area, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${siteUrl}/service-areas/${area.slug}`,
      name: `${area.city}, Arizona`,
    })),
  };

  return (
    <main className="service-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }} />
      <header className="service-nav">
        <Link className="service-logo" href="/" aria-label={`${businessName} home`}><img src="/Logo - Colorrise - Trans (1080 x 1080 px).png?v=transparent-20260808" alt={businessName} /></Link>
        <nav aria-label="Service area navigation"><Link href="/#services">Services</Link><Link href="/#about">About</Link><Link href="/#estimate" className="article-nav-cta">Free estimate</Link></nav>
      </header>

      <section className="service-hero">
        <div className="service-hero-copy"><p className="eyebrow light">Where we work</p><h1>Painting Services Across<br /><em>the Phoenix Metro.</em></h1><p>Color Rise Coatings provides residential and commercial painting throughout the Valley, with a focus on documented scope, Arizona-aware preparation, professional coatings, clear communication, and dependable project management. Read about <Link href="/service-areas/arcadia-phoenix-az">Arcadia house painters</Link> for mid-century Phoenix homes, or <Link href="/service-areas/mesa-az">house painters in Mesa</Link> for East Valley block walls and stucco.</p><div className="hero-actions"><a className="button spectrum" href="#service-estimate">Get a free estimate <span>↗</span></a></div></div>
        <img src="/callum-hill-jo4CWjIw4Wc-unsplash.jpg" alt="Paint roller resting in a tray of white paint" />
      </section>

      <section className="service-benefits section"><div><p className="eyebrow">Featured service areas</p><h2>Local pages built around<br /><em>the communities we serve.</em></h2><p>Each city page covers local housing, prep, and written estimates. Start with <Link href="/service-areas/phoenix-az">Phoenix</Link>, <Link href="/service-areas/scottsdale-az">Scottsdale</Link>, <Link href="/service-areas/tempe-az">Tempe</Link>, or <Link href="/service-areas/chandler-az">Chandler</Link>, then open <Link href="/service-areas/arcadia-phoenix-az">Arcadia</Link> or <Link href="/service-areas/mesa-az">Mesa</Link> if that is where the property sits.</p></div><div className="benefit-grid">{cards.map((area, index) => <article key={area.slug}><span>{String(index + 1).padStart(2, "0")}</span><h3><Link href={`/service-areas/${area.slug}`}>{area.city}, AZ →</Link></h3><p>{area.description}</p></article>)}</div></section>

      <section className="service-process section"><p className="eyebrow light">Additional Phoenix metro coverage</p><h2>Serving homeowners<br /><em>throughout the Valley.</em></h2><ol>{["Peoria", "Glendale", "Goodyear", "Avondale"].map((city, index) => <li key={city}><span>{String(index + 1).padStart(2, "0")}</span><div><h3>{city}</h3><p>These communities are within our broader target coverage. Contact Color Rise with the property address to confirm current scheduling availability.</p></div></li>)}</ol></section>

      <section className="estimate section service-estimate" id="service-estimate"><div className="estimate-art"><p>Ready for a<br /><em>color rise?</em></p></div><div className="estimate-copy"><p className="eyebrow light">Free, no-pressure estimate</p><h2>Tell us about<br />your project.</h2><p>Don’t see your city listed? Send us your project details and we’ll confirm availability.</p><LeadForm /></div></section>

      <SiteFooter contactHref="#service-estimate" />
    </main>
  );
}
