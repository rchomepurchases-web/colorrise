import type { Metadata } from "next";
import Link from "next/link";
import CityArticle from "../CityArticle";
import { siteUrl } from "../../seo";

const title = "Paradise Valley House Painters | Color Rise Coatings";
const description = "Licensed Paradise Valley house painters (ROC #368973). Careful prep, two finish coats on exteriors, and a clear written estimate. Free estimates.";
const path = "/service-areas/paradise-valley-az";
const heroAlt = "Paint roller resting in a tray of white paint";
const heroImage = "/callum-hill-jo4CWjIw4Wc-unsplash.jpg";
const shareImage = "/Logo - Colorrise - Trans (1080 x 1080 px).png";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: path },
  openGraph: { type: "website", url: path, title, description, images: [{ url: shareImage, width: 1080, height: 1080, alt: "Color Rise Coatings" }] },
  twitter: { card: "summary_large_image", title, description, images: [shareImage] },
};

const faq = [
  ["Do you paint hillside or gated-community homes in Paradise Valley?", "We can look at access, slope and your community's rules during the estimate. Send us the address and any HOA color requirements, and we will confirm scheduling and scope."],
  ["How many coats of paint do you apply on an exterior?", "Two finish coats on every exterior repaint, after the prep and any priming that the surface needs. The written estimate spells it out."],
  ["Will you protect my landscaping, pool area and windows?", "Yes. Masking and covering are part of the prep. The estimate also notes anything that should be trimmed or moved ahead of time."],
  ["How do I get an estimate?", "Use the free estimate form or call (602) 962-7619. You get a written estimate before any work starts."],
] as [string, string][];

export default function ParadiseValleyPage() {
  const pageUrl = `${siteUrl}${path}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: "House Painting in Paradise Valley, Arizona",
        serviceType: "House painting",
        description: "Licensed house painters serving Paradise Valley, AZ. Careful prep, two finish coats on exterior repaints, and a clear written estimate.",
        provider: { "@id": `${siteUrl}/#business` },
        areaServed: { "@type": "City", name: "Paradise Valley", containedInPlace: { "@type": "State", name: "Arizona" } },
        url: pageUrl,
      },
      { "@type": "FAQPage", mainEntity: faq.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })) },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "Service Areas", item: `${siteUrl}/service-areas` },
          { "@type": "ListItem", position: 3, name: "Paradise Valley", item: pageUrl },
        ],
      },
    ],
  };

  return (
    <CityArticle
      city="Paradise Valley"
      h1="Paradise Valley House Painters Who Start With the Prep"
      lede="Paradise Valley homes come with big lots, long walls, deep eaves and a lot of sun. A repaint here means more surface to prepare and more to protect than a typical subdivision house."
      heroImage={heroImage}
      heroAlt={heroAlt}
      crumbs={[{ name: "Home", href: "/" }, { name: "Service Areas", href: "/service-areas" }, { name: "Paradise Valley", href: path }]}
      jsonLd={jsonLd}
      nearby={[{ name: "Scottsdale", href: "/service-areas/scottsdale-az" }, { name: "Phoenix", href: "/service-areas/phoenix-az" }, { name: "Arcadia", href: "/service-areas/arcadia-phoenix-az" }]}
      faq={faq}
    >
      <p>Color Rise Coatings is a licensed Arizona painting contractor (ROC #368973). We start with thorough prep, apply two finish coats on every exterior repaint, and give you a clear written estimate before any work starts.</p>
      <p><a href="#service-estimate">Get a free estimate</a> or call <a href="tel:+16029627619">(602) 962-7619</a>.</p>
      <h2>What makes a Paradise Valley repaint different</h2>
      <p>The Town of Paradise Valley sits between Phoenix and Scottsdale, at the foot of Camelback Mountain and Mummy Mountain. The homes vary a lot: mid-century ranch houses, Spanish and Mediterranean styles, and newer contemporary builds. Many sit on large lots, often an acre or more.</p>
      <p>Large lots usually mean more than the main house. Guest houses, casitas, detached garages, courtyard walls, gates and perimeter walls all add up. We list every surface in the written estimate, so you can see what is included and what is not.</p>
      <h2>Stucco, sun and the details that show</h2>
      <p>On this kind of home, the details are what people notice: smooth or textured stucco, exposed beams, wrought iron, wood garage doors, front doors, stone and tile accents. South and west walls take the harshest sun, so they tend to fade and chalk first.</p>
      <p>Before we paint, we look closely at the surface and write the prep into the estimate. Depending on the home, that can include:</p>
      <ul>
        <li>cleaning the surface appropriately for the substrate</li>
        <li>scraping loose or peeling paint</li>
        <li>patching hairline stucco cracks</li>
        <li>re-caulking failed joints and trim gaps</li>
        <li>masking windows, stone, fixtures and landscaping</li>
        <li>priming bare or repaired spots</li>
      </ul>
      <p>Then we apply two finish coats. Our <Link href="/services/exterior-painting">exterior painting page</Link> explains the full process.</p>
      <h2>Hillsides, gates and HOAs: check the colors first</h2>
      <p>Some Paradise Valley properties are on hillsides or inside gated communities. Town rules and community associations can limit exterior colors, and hillside homes in particular may have extra guidelines. Check with your HOA or architectural committee before you choose a color.</p>
      <p>If you already have an approved palette, send it to us and we will price the job around it.</p>
      <h2>How a Color Rise exterior repaint works</h2>
      <ol>
        <li><strong>Walk-through and written estimate.</strong> We look at every surface, talk through colors and scope, and put it all in writing before work begins.</li>
        <li><strong>Prep.</strong> Cleaning, scraping, repairs, caulking and priming as the written scope calls for.</li>
        <li><strong>Protection.</strong> Windows, hardware, plants and hardscape are masked or covered.</li>
        <li><strong>Two finish coats.</strong> Every exterior repaint gets two.</li>
        <li><strong>Final walkthrough.</strong> We walk the finished work with you against the written scope, then clean up.</li>
      </ol>
      <h2>Beyond the exterior</h2>
      <p>Many Paradise Valley homeowners also want other rooms and surfaces refreshed. We also do <Link href="/services/interior-painting">interior painting</Link>, <Link href="/services/cabinet-refinishing">cabinet refinishing</Link>, <Link href="/services/epoxy-floor-coatings">garage floor coatings</Link> and <Link href="/services/commercial-painting">commercial painting</Link>.</p>
      <h2>Licensed, with a clear paper trail</h2>
      <p>Arizona ROC #368973. Licensed, bonded and insured.</p>
      <p>Nearby, see <Link href="/service-areas/scottsdale-az">painters in Scottsdale</Link>, <Link href="/service-areas/phoenix-az">painters in Phoenix</Link>, and <Link href="/service-areas/arcadia-phoenix-az">Arcadia painters</Link>, or browse <Link href="/service-areas">all service areas</Link>.</p>
      <h2>Ready for a Paradise Valley estimate?</h2>
      <p>Tell us about your home and we will set up a free, no-pressure walk-through. <a href="#service-estimate">Request your free estimate</a> or call <a href="tel:+16029627619">(602) 962-7619</a>.</p>
    </CityArticle>
  );
}
