import type { Metadata } from "next";
import Link from "next/link";
import CityArticle from "../CityArticle";
import { siteUrl } from "../../seo";

const title = "Gilbert House Painters | Color Rise Coatings";
const description = "Gilbert painting contractor (ROC #368973) for HOA communities and newer stucco homes. Careful prep, two exterior finish coats, free written estimates.";
const path = "/service-areas/gilbert-az";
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
  ["Why does Gilbert stucco fade so quickly in the East Valley sun?", "Gilbert homes sit in the East Valley, where intense sun and heat work on stucco, trim, fascia, doors, and gates. South- and west-facing walls usually show fading and chalking first. We inspect those surfaces during the estimate and write the prep into the scope before any finish coats go on."],
  ["Do I need HOA color approval before repainting in Gilbert?", "Many Gilbert neighborhoods are in master-planned communities with HOA color rules. Check your association before you commit to a color, especially if you are changing the existing palette. If you already have an approved scheme, send it and we will write the estimate around those colors."],
  ["What prep do you do, and how many coats go on a Gilbert exterior?", "Prep depends on the house. It can include cleaning, scraping, sanding, patching stucco cracks, caulking, masking, and priming bare or repaired spots. After that prep, every exterior repaint gets two finish coats. The written estimate lists the surfaces and the prep included."],
  ["Do you paint interiors and cabinets in Gilbert?", "Yes. Color Rise Coatings LLC offers interior painting and cabinet refinishing in Gilbert, along with exterior painting. Tell us which rooms, cabinets, or exterior surfaces you want included so the written estimate can separate the work clearly."],
  ["How do I get a written estimate for a Gilbert painting project?", "Use the free estimate form or call (602) 962-7619. We review the property, talk through colors and HOA requirements if you have them, and send a clear written estimate before any work starts."],
  ["Which Gilbert neighborhoods do you serve?", "We serve Gilbert homeowners in communities such as Agritopia, Power Ranch, Val Vista Lakes, Seville, Morrison Ranch, and The Islands. Submit the property address so we can confirm scheduling availability."],
] as [string, string][];

export default function GilbertPage() {
  const pageUrl = `${siteUrl}${path}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: "House Painting in Gilbert, Arizona",
        serviceType: "House painting",
        description: "Licensed house painters serving Gilbert, AZ. HOA-ready estimates, thorough prep, two finish coats on exterior repaints, and a clear written estimate.",
        provider: { "@id": `${siteUrl}/#business` },
        areaServed: { "@type": "City", name: "Gilbert", containedInPlace: { "@type": "State", name: "Arizona" } },
        url: pageUrl,
      },
      { "@type": "FAQPage", mainEntity: faq.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })) },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "Service Areas", item: `${siteUrl}/service-areas` },
          { "@type": "ListItem", position: 3, name: "Gilbert", item: pageUrl },
        ],
      },
    ],
  };

  return (
    <CityArticle
      city="Gilbert"
      h1="Gilbert House Painters for East Valley Stucco, Sun, and HOA Color Rules"
      lede="Gilbert sits in the East Valley, with a large share of stucco homes, master-planned neighborhoods, and HOA color requirements. A useful Gilbert repaint starts with the actual walls, the approved colors, and a written scope."
      heroImage={heroImage}
      heroAlt={heroAlt}
      crumbs={[{ name: "Home", href: "/" }, { name: "Service Areas", href: "/service-areas" }, { name: "Gilbert", href: path }]}
      jsonLd={jsonLd}
      nearby={[{ name: "Chandler", href: "/service-areas/chandler-az" }, { name: "Mesa", href: "/service-areas/mesa-az" }, { name: "Queen Creek", href: "/service-areas/queen-creek-az" }, { name: "Phoenix", href: "/service-areas/phoenix-az" }]}
      faq={faq}
    >
      <p>Color Rise Coatings LLC is a licensed Arizona painting contractor (ROC #368973). We start with thorough surface prep, apply two finish coats on exterior repaints, and give you a clear written estimate before the work starts.</p>
      <p><a href="#service-estimate">Get a free estimate</a> or call <a href="tel:+16029627619">(602) 962-7619</a>.</p>
      <h2>East Valley stucco and intense sun</h2>
      <p>Gilbert is an East Valley town, bordered by communities such as Chandler, Mesa, and Queen Creek. Many homes here are finished in stucco, with painted trim, fascia, garage doors, and block walls. The Arizona sun is hard on all of those surfaces, especially on south- and west-facing walls that take the longest exposure.</p>
      <p>Fading, chalking, hairline stucco cracks, and failed caulk are common reasons homeowners start looking at a repaint. Those conditions matter because new paint will not hide a weak surface for long. We look at the walls, trim, doors, gates, and previous coatings first, then write the preparation around what the house actually needs.</p>
      <h2>HOA color approval comes before the first coat</h2>
      <p>A large share of Gilbert housing is in master-planned communities. Neighborhoods such as Agritopia, Power Ranch, Val Vista Lakes, Seville, Morrison Ranch, and The Islands often have association rules for exterior colors. Some HOAs want the existing palette kept. Others require a submittal before you change colors.</p>
      <p>That is why we start with your paperwork. If you already have an approved color scheme, send it with your request and we will price the job around it. If you are still choosing colors, check the HOA rules first so you only pick from colors you are allowed to use. The written estimate can then list the approved colors next to the surfaces being painted.</p>
      <h2>Thorough prep, then two finish coats</h2>
      <p>Gilbert exteriors need more than a quick coat over faded paint. Depending on the home, the written scope can include:</p>
      <ul>
        <li>cleaning the walls, appropriate to the surface</li>
        <li>scraping and sanding peeling or chalking spots</li>
        <li>patching stucco cracks and surface damage</li>
        <li>caulking gaps at trim, windows, and joints</li>
        <li>masking windows, fixtures, and landscaping</li>
        <li>priming repairs and bare areas</li>
      </ul>
      <p>After prep, every exterior repaint gets two finish coats. Primer or sealer does not count as a finish coat. See our <Link href="/services/exterior-painting">exterior painting page</Link> for the full process.</p>
      <h2>Inside the house: interiors and cabinets</h2>
      <p>Gilbert homes are busy family houses as often as they are curb-appeal projects. Interior walls, trim, and doors take daily wear, and kitchen cabinets can look dated even when the boxes are still sound. We offer <Link href="/services/interior-painting">interior painting</Link> and <Link href="/services/cabinet-refinishing">cabinet refinishing</Link> in Gilbert, and we can include those rooms or cabinets in the same written estimate as the exterior if that is useful.</p>
      <p>If the garage floor is next, ask about <Link href="/services/epoxy-floor-coatings">garage floor coatings</Link>. Painting for offices and small business spaces is on our <Link href="/services/commercial-painting">commercial painting</Link> page.</p>
      <h2>A clear written estimate before work starts</h2>
      <p>Every Gilbert project starts with a written estimate. That estimate is meant to show the included surfaces, the prep, the finish coats, and any HOA color notes, so you can see what is in the job before anyone starts painting. If you want block walls, gates, fascia, or doors priced separately, ask us to list them as their own line items.</p>
      <h2>Licensed, with a clear paper trail</h2>
      <p>Arizona ROC #368973. Licensed, bonded and insured.</p>
      <p>Nearby, we also serve <Link href="/service-areas/chandler-az">Chandler</Link>, <Link href="/service-areas/mesa-az">Mesa</Link>, and <Link href="/service-areas/queen-creek-az">Queen Creek</Link>. For citywide coverage, see <Link href="/service-areas/phoenix-az">house painters in Phoenix</Link>. Phoenix neighborhoods such as Arcadia are covered on the <Link href="/service-areas/arcadia-phoenix-az">Arcadia house painters</Link> page. You can also browse <Link href="/service-areas">all service areas</Link>.</p>
      <h2>Ready for a Gilbert estimate?</h2>
      <p><a href="#service-estimate">Request your free estimate</a> or call <a href="tel:+16029627619">(602) 962-7619</a>. Tell us about the house, the colors you are considering, and your HOA, and we will send a written estimate.</p>
    </CityArticle>
  );
}
