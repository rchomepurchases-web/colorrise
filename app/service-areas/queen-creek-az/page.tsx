import type { Metadata } from "next";
import Link from "next/link";
import CityArticle from "../CityArticle";
import { siteUrl } from "../../seo";

const title = "Queen Creek House Painters | Color Rise Coatings";
const description = "Queen Creek house painters (ROC #368973) for newer HOA communities. Detailed prep, two exterior finish coats, free written estimates.";
const path = "/service-areas/queen-creek-az";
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
  ["Do you work with Queen Creek HOA colors?", "Yes. Provide the approved palette or HOA requirements and we can write the estimate around the permitted colors and scope."],
  ["Do newer Queen Creek homes still need detailed prep?", "Yes. Age alone does not determine preparation. Existing coating condition, cracks, sealants, repairs, exposure, and the selected new color all matter."],
  ["Which Queen Creek communities do you serve?", "We serve Queen Creek homeowners in communities such as Ironwood Crossing, Montelena, Hastings Farms, Queen Creek Station, and Sossaman Estates. Submit the property address so we can confirm scheduling availability."],
  ["How many finish coats go on a Queen Creek exterior?", "Two finish coats on every exterior repaint, after thorough surface prep. Primer or sealer does not count as a finish coat. The written estimate lists the included surfaces."],
  ["Do you paint interiors and cabinets in Queen Creek?", "Yes. Color Rise Coatings LLC offers interior painting and cabinet refinishing in Queen Creek, along with exterior painting. Tell us which rooms or cabinets you want included."],
  ["How do I get a written estimate in Queen Creek?", "Use the free estimate form or call (602) 962-7619. We review the property, talk through colors and HOA requirements, and send a clear written estimate before any work starts."],
] as [string, string][];

export default function QueenCreekPage() {
  const pageUrl = `${siteUrl}${path}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: "House Painting in Queen Creek, Arizona",
        serviceType: "House painting",
        description: "Licensed house painters serving Queen Creek, AZ. HOA-ready estimates, thorough prep, two finish coats on exterior repaints, and a clear written estimate.",
        provider: { "@id": `${siteUrl}/#business` },
        areaServed: { "@type": "City", name: "Queen Creek", containedInPlace: { "@type": "State", name: "Arizona" } },
        url: pageUrl,
      },
      { "@type": "FAQPage", mainEntity: faq.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })) },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "Service Areas", item: `${siteUrl}/service-areas` },
          { "@type": "ListItem", position: 3, name: "Queen Creek", item: pageUrl },
        ],
      },
    ],
  };

  return (
    <CityArticle
      city="Queen Creek"
      h1="Queen Creek House Painters for Newer HOA Homes and Open East Valley Sun"
      lede="Queen Creek has a large share of newer master-planned communities, larger stucco homes, and HOA color rules. Even a younger house can show early fading, cosmetic cracking, or builder-finish wear that should be inspected before a repaint."
      heroImage={heroImage}
      heroAlt={heroAlt}
      crumbs={[{ name: "Home", href: "/" }, { name: "Service Areas", href: "/service-areas" }, { name: "Queen Creek", href: path }]}
      jsonLd={jsonLd}
      nearby={[{ name: "Gilbert", href: "/service-areas/gilbert-az" }, { name: "Mesa", href: "/service-areas/mesa-az" }, { name: "Chandler", href: "/service-areas/chandler-az" }]}
      faq={faq}
    >
      <p>Color Rise Coatings LLC paints Queen Creek homes under Arizona ROC #368973. Newer stucco still gets a full inspection, thorough prep, two finish coats on exterior repaints, and a written estimate before any work starts.</p>
      <p><a href="#service-estimate">Get a free estimate</a> or call <a href="tel:+16029627619">(602) 962-7619</a>.</p>
      <h2>Newer Queen Creek homes still need a real inspection</h2>
      <p>Ironwood Crossing, Montelena, Hastings Farms, Queen Creek Station, and Sossaman Estates are examples of the planned communities that make up much of Queen Creek. Many of these houses are newer than the older East Valley stock in Mesa or Tempe, with larger wall areas, tile roofs, and community color palettes. Age does not skip the inspection. Early fading, hairline stucco cracks, failed sealant, and worn builder coatings can show up well before a house looks old.</p>
      <p>We evaluate stucco, trim, fascia, doors, gates, cracks, sealants, previous coatings, and high-exposure elevations, then define the included preparation in the written estimate. If the property is in Gilbert or Mesa, see <Link href="/service-areas/gilbert-az">house painters in Gilbert</Link> or <Link href="/service-areas/mesa-az">house painters in Mesa</Link>.</p>
      <h2>Open lots and long sun exposure</h2>
      <p>Queen Creek sits on the southeastern edge of the Valley, where many lots are more open and walls take long hours of sun. South- and west-facing elevations usually fade and chalk first. Dust settles on those surfaces, and monsoon storms test sealants around windows and trim. Preparation has to match that exposure, not a generic one-coat refresh.</p>
      <p>Depending on the home, the written scope can include cleaning appropriate to the surface, scraping and sanding, crack patching, caulking, masking, and priming bare or repaired spots. After prep, every exterior repaint gets two finish coats. See our <Link href="/services/exterior-painting">exterior painting page</Link> for the full process.</p>
      <h2>HOA color rules come before the first coat</h2>
      <p>A large share of Queen Creek housing is in communities with association color rules. Some HOAs want the existing palette kept. Others require a submittal before you change colors. Check the association before you commit to a scheme. If you already have an approved palette, send it with your request and we will write the estimate around those colors.</p>
      <h2>Larger homes mean more surfaces to list</h2>
      <p>Bigger Queen Creek houses often include more fascia, more garage doors, courtyard walls, and side-yard gates. A fresh coat on the main walls can make those other surfaces look tired by comparison. If you want them included, ask us to price them as separate line items so the written estimate shows what is in the job and what is not.</p>
      <h2>Queen Creek interiors, cabinets, and garage floors</h2>
      <p>A newer Queen Creek house can still need interior walls, cabinets, or a garage slab refreshed. Those services are <Link href="/services/interior-painting">interior painting</Link>, <Link href="/services/cabinet-refinishing">cabinet refinishing</Link>, and <Link href="/services/epoxy-floor-coatings">garage floor coatings</Link>. Workplace painting is described on <Link href="/services/commercial-painting">commercial painting</Link>.</p>
      <h2>A written Queen Creek estimate before work starts</h2>
      <p>Every Queen Creek project starts with a written estimate. It is meant to show the included surfaces, the prep, the two finish coats on exterior repaints, and any HOA color notes, so you can see the scope before painting begins.</p>
      <h2>Licensed Arizona painting contractor</h2>
      <p>Arizona ROC #368973. Licensed, bonded and insured.</p>
      <p>Nearby, we also serve <Link href="/service-areas/gilbert-az">Gilbert</Link>, <Link href="/service-areas/mesa-az">Mesa</Link>, and <Link href="/service-areas/chandler-az">Chandler</Link>. For Phoenix neighborhoods, see <Link href="/service-areas/arcadia-phoenix-az">Arcadia house painters</Link>, or browse <Link href="/service-areas">all service areas</Link>.</p>
      <h2>Ready for a Queen Creek estimate?</h2>
      <p><a href="#service-estimate">Request your free estimate</a> or call <a href="tel:+16029627619">(602) 962-7619</a>. Tell us about the house, the colors you are considering, and your HOA, and we will send a written estimate.</p>
    </CityArticle>
  );
}
