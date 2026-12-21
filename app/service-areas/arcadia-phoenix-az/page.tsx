import type { Metadata } from "next";
import Link from "next/link";
import CityArticle from "../CityArticle";
import { siteUrl } from "../../seo";

const title = "Arcadia Phoenix House Painters | Color Rise Coatings";
const description = "House painters for Arcadia homes in Phoenix. Licensed (ROC #368973), careful prep, two finish coats on exteriors, clear written estimates. Free quotes.";
const path = "/service-areas/arcadia-phoenix-az";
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
  ["Do you paint brick, block, and stucco homes in Arcadia?", "Yes. Brick, block, and stucco each need different prep, and sometimes a different primer. The written estimate lists the prep for each surface on the house."],
  ["Can you work around mature trees and irrigated landscaping in Arcadia?", "Yes. Plants, citrus, and hardscape are protected before painting. The estimate notes anything that should be tied back or moved, and any moisture trouble at the base of a wall."],
  ["What should I know about painting an older Arcadia home?", "Many Arcadia houses date to the 1950s and 1960s and may have several layers of old paint. Homes built before 1978 may contain lead-based paint. We inspect the surface during the estimate and write the prep into the scope. Color Rise Coatings is EPA lead-safe certified."],
  ["How many coats go on an Arcadia exterior repaint?", "Two finish coats after the prep the house needs. Primer or sealer does not count as a finish coat. The written estimate lists the included surfaces and preparation."],
  ["Is Arcadia a separate city from Phoenix?", "No. Arcadia is a neighborhood of Phoenix, below Camelback Mountain. This page covers Arcadia homes. Citywide Phoenix coverage is on the Phoenix house painters page."],
  ["How do I get a written estimate for an Arcadia painting project?", "Use the free estimate form or call (602) 962-7619. We walk the property, talk through colors and surfaces, and send a clear written estimate before any work starts."],
] as [string, string][];

export default function ArcadiaPage() {
  const pageUrl = `${siteUrl}${path}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: "House Painting in Arcadia, Phoenix, Arizona",
        serviceType: "House painting",
        description: "Licensed house painters serving the Arcadia neighborhood of Phoenix, AZ. Careful prep, two finish coats on exterior repaints, and a clear written estimate.",
        provider: { "@id": `${siteUrl}/#business` },
        areaServed: { "@type": "Place", name: "Arcadia, Phoenix", containedInPlace: { "@type": "City", name: "Phoenix" } },
        url: pageUrl,
      },
      { "@type": "FAQPage", mainEntity: faq.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })) },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "Service Areas", item: `${siteUrl}/service-areas` },
          { "@type": "ListItem", position: 3, name: "Phoenix", item: `${siteUrl}/service-areas/phoenix-az` },
          { "@type": "ListItem", position: 4, name: "Arcadia", item: pageUrl },
        ],
      },
    ],
  };

  return (
    <CityArticle
      city="Arcadia"
      h1="Arcadia House Painters for Mid-Century Homes, Brick, and Irrigated Lots"
      lede="Arcadia sits in east-central Phoenix below Camelback Mountain. Mid-century ranch houses, brick and block walls, mature trees, and a steady mix of remodels make the painting plan different from a newer stucco subdivision."
      heroImage={heroImage}
      heroAlt={heroAlt}
      crumbs={[{ name: "Home", href: "/" }, { name: "Service Areas", href: "/service-areas" }, { name: "Phoenix", href: "/service-areas/phoenix-az" }, { name: "Arcadia", href: path }]}
      jsonLd={jsonLd}
      nearby={[{ name: "Phoenix", href: "/service-areas/phoenix-az" }, { name: "Paradise Valley", href: "/service-areas/paradise-valley-az" }, { name: "Scottsdale", href: "/service-areas/scottsdale-az" }, { name: "Tempe", href: "/service-areas/tempe-az" }]}
      faq={faq}
    >
      <p>Color Rise Coatings LLC is licensed in Arizona (ROC #368973). Exterior work starts with the prep the surfaces need, then two finish coats, and a clear written estimate before anyone begins painting.</p>
      <p><a href="#service-estimate">Get a free estimate</a> or call <a href="tel:+16029627619">(602) 962-7619</a>.</p>
      <h2>Ranch houses, brick, block, and older paint layers</h2>
      <p>A large share of Arcadia housing is single-story ranch construction from the 1950s and 1960s. Wide overhangs, brick or block walls, painted trim, and wood details around windows and doors are common. Some homes have been painted several times, so the current coating can be cracking, peeling, or chalking over older layers.</p>
      <p>That is why the estimate starts with an inspection. We look at walls, fascia, soffits, trim, and doors, then write down what each surface needs. Brick, block, and stucco do not take the same prep, and a remodel that mixed those materials needs the right primer for each one.</p>
      <h2>Homes built before 1978 and lead-safe work</h2>
      <p>Homes built before 1978 may contain lead-based paint. Federal rules require lead-safe work practices when paid work disturbs paint in those homes. If your Arcadia house is that age, ask how the painter will handle setup, containment, and cleanup.</p>
      <p>Color Rise Coatings is EPA lead-safe certified. On pre-1978 homes we follow lead-safe work practices from setup through cleanup, and the written estimate still lists the surfaces, prep, and finish coats.</p>
      <h2>Citrus, irrigation, and moisture at the wall</h2>
      <p>Many Arcadia lots are irrigated, and citrus and shade trees sit close to the house. That landscaping is part of the neighborhood look, and it changes the painting plan:</p>
      <ul>
        <li>plants and trees near the walls need protection, and sometimes tying back, before coating starts</li>
        <li>repeated moisture at the base of a wall can blister or peel paint in that band</li>
        <li>block and brick may need different cleaning and priming than stucco</li>
      </ul>
      <p>Landscaping protection and any moisture trouble spots go into the estimate, so they are planned before painting day.</p>
      <h2>Additions that do not match the original house</h2>
      <p>Arcadia remodels often leave new stucco next to older block, or fresh trim next to weathered trim. A full repaint can pull those surfaces back into one look, but only if prep and primer match each substrate. After that prep, every exterior repaint gets two finish coats. See our <Link href="/services/exterior-painting">exterior painting page</Link> for the full process.</p>
      <h2>What the written Arcadia estimate lists</h2>
      <ul>
        <li>every included surface, such as walls, trim, fascia, doors, gates, and garage doors</li>
        <li>prep: cleaning, scraping, sanding, repairs, caulking, and priming as needed</li>
        <li>masking and protection for windows, fixtures, and landscaping</li>
        <li>two finish coats on exterior repaints</li>
        <li>a final walkthrough against the written scope</li>
      </ul>
      <h2>Arcadia interiors, kitchens, and garage floors</h2>
      <p>Arcadia remodels often continue inside after the exterior is planned. Room painting is on <Link href="/services/interior-painting">interior painting</Link>, and kitchen cabinets are on <Link href="/services/cabinet-refinishing">cabinet refinishing</Link>. If the garage slab is part of the remodel, see <Link href="/services/epoxy-floor-coatings">garage floor coatings</Link>. Small offices are covered on <Link href="/services/commercial-painting">commercial painting</Link>.</p>
      <h2>Licensed Arizona contractor</h2>
      <p>Arizona ROC #368973. Licensed, bonded and insured.</p>
      <p>Arcadia is part of our <Link href="/service-areas/phoenix-az">Phoenix painting coverage</Link>. Nearby, we also serve <Link href="/service-areas/paradise-valley-az">Paradise Valley</Link>, <Link href="/service-areas/scottsdale-az">Scottsdale</Link>, and <Link href="/service-areas/tempe-az">Tempe</Link>. For East Valley coverage, see <Link href="/service-areas/mesa-az">house painters in Mesa</Link>, or browse <Link href="/service-areas">all service areas</Link>.</p>
      <h2>Request an Arcadia estimate</h2>
      <p><a href="#service-estimate">Request your free estimate</a> or call <a href="tel:+16029627619">(602) 962-7619</a>. Tell us about the house, the surfaces you want painted, and the colors you are considering, and we will send a written estimate.</p>
    </CityArticle>
  );
}
