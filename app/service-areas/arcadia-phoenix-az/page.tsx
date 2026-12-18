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
  ["Do you paint brick or block homes in Arcadia, or only stucco?", "All three. Brick, block and stucco each need different prep and sometimes a different primer. We list the right prep for each surface in the written estimate."],
  ["Can you work around mature trees and landscaping?", "Yes. We protect plants and hardscape, and the estimate notes anything that needs trimming or tying back before painting starts."],
  ["My Arcadia home was built in the 1950s. Is there anything special about painting it?", "Older homes can have several layers of old paint, and homes built before 1978 may contain lead-based paint. We look at the surface condition during the estimate and write the prep into the scope."],
  ["Is Arcadia a separate city?", "No. Arcadia is a neighborhood of Phoenix. We serve it as part of our Phoenix coverage."],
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
      h1="Arcadia House Painters: Careful Prep for Phoenix's Mid-Century Streets"
      lede="Arcadia is one of Phoenix's best-known neighborhoods, in east-central Phoenix below Camelback Mountain. It is known for mid-century ranch homes, mature trees and lawns, and a steady stream of remodels, additions and rebuilds."
      heroImage={heroImage}
      heroAlt={heroAlt}
      crumbs={[{ name: "Home", href: "/" }, { name: "Service Areas", href: "/service-areas" }, { name: "Phoenix", href: "/service-areas/phoenix-az" }, { name: "Arcadia", href: path }]}
      jsonLd={jsonLd}
      nearby={[{ name: "Phoenix", href: "/service-areas/phoenix-az" }, { name: "Paradise Valley", href: "/service-areas/paradise-valley-az" }, { name: "Scottsdale", href: "/service-areas/scottsdale-az" }, { name: "Tempe", href: "/service-areas/tempe-az" }]}
      faq={faq}
    >
      <p>Color Rise Coatings is a licensed Arizona painting contractor (ROC #368973). On exterior repaints we do the prep first, apply two finish coats, and put everything in a clear written estimate before work starts.</p>
      <p><a href="#service-estimate">Get a free estimate</a> or call <a href="tel:+16029627619">(602) 962-7619</a>.</p>
      <h2>Older ranch homes need a closer look</h2>
      <p>Many Arcadia homes were built in the 1950s and 1960s. Single-story ranch layouts, wide overhangs, brick, block and stucco walls, painted trim, and wood details around windows and doors are common. A house that has been painted several times can have layers of old paint that are cracking, peeling or chalking.</p>
      <p>So we start by looking, not by spraying. We check the walls, fascia, soffits, trim and doors, and write down what each surface needs.</p>
      <h2>A note on homes built before 1978</h2>
      <p>Homes built before 1978 may contain lead-based paint. Federal rules require lead-safe work practices for paid work that disturbs paint in those homes. If your home is that old, ask any painter you are considering how they handle it.</p>
      <p>Color Rise Coatings is EPA lead-safe certified, so if your home was built before 1978, we follow lead-safe work practices from setup through cleanup.</p>
      <h2>Irrigated lots, citrus trees and moisture</h2>
      <p>Many Arcadia lots are irrigated, and mature citrus and shade trees are part of the look. That is great for curb appeal and a little tricky for painters:</p>
      <ul>
        <li>Plants and trees close to the walls have to be protected, and sometimes tied back, before we paint.</li>
        <li>Constant moisture near the base of a wall can make paint blister or peel there.</li>
        <li>Block and brick walls may need different prep than stucco.</li>
      </ul>
      <p>We note landscaping protection and any moisture trouble spots in the estimate, so nothing is a surprise on painting day.</p>
      <h2>Remodels, additions and mismatched walls</h2>
      <p>Arcadia homes often have additions that do not quite match the original. New stucco sits next to old block, and fresh trim sits next to weathered trim. A good repaint can make the whole house look like one design. It takes the right prep and primer for each surface, plus two finish coats for an even, lasting look.</p>
      <h2>What is in every exterior estimate</h2>
      <ul>
        <li>Every surface listed: walls, trim, fascia, doors, gates, garage doors</li>
        <li>Prep: cleaning, scraping, sanding, repairs, caulking, priming</li>
        <li>Masking and protection for windows, fixtures and landscaping</li>
        <li>Two finish coats</li>
        <li>A final walkthrough against the written scope</li>
      </ul>
      <p>See our <Link href="/services/exterior-painting">exterior painting page</Link> for the full process.</p>
      <h2>Inside the house too</h2>
      <p>Arcadia remodels often include <Link href="/services/interior-painting">interior painting</Link> and <Link href="/services/cabinet-refinishing">cabinet refinishing</Link>. If the garage is next, ask about <Link href="/services/epoxy-floor-coatings">garage floor coatings</Link>. Painting for offices and small businesses is on our <Link href="/services/commercial-painting">commercial painting</Link> page.</p>
      <h2>Licensed, with a clear paper trail</h2>
      <p>Arizona ROC #368973. Licensed, bonded and insured.</p>
      <p>This page is part of our <Link href="/service-areas/phoenix-az">Phoenix painting coverage</Link>. Nearby, we also serve <Link href="/service-areas/paradise-valley-az">Paradise Valley</Link>, <Link href="/service-areas/scottsdale-az">Scottsdale</Link>, and <Link href="/service-areas/tempe-az">Tempe</Link>. You can also see all of our <Link href="/service-areas">service areas</Link>.</p>
      <h2>Ready for an Arcadia estimate?</h2>
      <p><a href="#service-estimate">Request your free estimate</a> or call <a href="tel:+16029627619">(602) 962-7619</a>. We walk the home, listen to what you want, and send a written estimate.</p>
    </CityArticle>
  );
}
