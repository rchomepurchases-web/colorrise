import type { Metadata } from "next";
import Link from "next/link";
import CityArticle from "../CityArticle";
import { siteUrl } from "../../seo";

const title = "Scottsdale House Painters | Color Rise Coatings";
const description = "Scottsdale interior and exterior painting from a licensed contractor (ROC #368973). Detailed prep, HOA-ready estimates, two exterior finish coats.";
const path = "/service-areas/scottsdale-az";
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
  ["Do you handle higher-detail Scottsdale homes?", "Yes. The written estimate defines included surfaces, protection, preparation, access, and finish expectations so detailed trim, masonry, and metal features can be planned before painting starts."],
  ["Can you work with Scottsdale HOA or architectural color rules?", "Yes. Provide the approved palette or HOA documentation and we can write the estimate around the permitted colors and scope."],
  ["Why do south- and west-facing Scottsdale walls fade first?", "Those elevations take the longest Arizona sun. We evaluate fading, chalking, sealant failure, stucco movement, and trim condition before recommending preparation."],
  ["How many coats go on a Scottsdale exterior repaint?", "Two finish coats after thorough surface prep. Primer or sealer does not count as a finish coat. The written estimate lists the included surfaces and preparation."],
  ["Do you paint interiors and cabinets in Scottsdale?", "Yes. Color Rise Coatings LLC offers interior painting and cabinet refinishing in Scottsdale, along with exterior painting. Tell us which rooms or cabinets you want included."],
  ["How do I get a written estimate in Scottsdale?", "Use the free estimate form or call (602) 962-7619. We review the property, talk through colors and any HOA requirements, and send a clear written estimate before work starts."],
] as [string, string][];

export default function ScottsdalePage() {
  const pageUrl = `${siteUrl}${path}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: "House Painting in Scottsdale, Arizona",
        serviceType: "House painting",
        description: "Licensed house painters serving Scottsdale, AZ. Detailed prep, HOA-ready estimates, two finish coats on exterior repaints, and a clear written estimate.",
        provider: { "@id": `${siteUrl}/#business` },
        areaServed: { "@type": "City", name: "Scottsdale", containedInPlace: { "@type": "State", name: "Arizona" } },
        url: pageUrl,
      },
      { "@type": "FAQPage", mainEntity: faq.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })) },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "Service Areas", item: `${siteUrl}/service-areas` },
          { "@type": "ListItem", position: 3, name: "Scottsdale", item: pageUrl },
        ],
      },
    ],
  };

  return (
    <CityArticle
      city="Scottsdale"
      h1="Scottsdale House Painters for Detailed Exteriors, Desert Sun, and HOA Colors"
      lede="Scottsdale homes range from Old Town streets to McCormick Ranch, Gainey Ranch, DC Ranch, and North Scottsdale communities. Finish quality, property protection, and approved colors matter as much as the paint itself."
      heroImage={heroImage}
      heroAlt={heroAlt}
      crumbs={[{ name: "Home", href: "/" }, { name: "Service Areas", href: "/service-areas" }, { name: "Scottsdale", href: path }]}
      jsonLd={jsonLd}
      nearby={[{ name: "Paradise Valley", href: "/service-areas/paradise-valley-az" }, { name: "Phoenix", href: "/service-areas/phoenix-az" }, { name: "Arcadia", href: "/service-areas/arcadia-phoenix-az" }, { name: "Tempe", href: "/service-areas/tempe-az" }]}
      faq={faq}
    >
      <p>Color Rise Coatings LLC is licensed in Arizona under ROC #368973. Scottsdale work is scoped around the actual trim, masonry, and sun exposure, with thorough prep, two finish coats on exterior repaints, and a written estimate before production.</p>
      <p><a href="#service-estimate">Get a free estimate</a> or call <a href="tel:+16029627619">(602) 962-7619</a>.</p>
      <h2>Scottsdale is several kinds of house, not one palette</h2>
      <p>Old Town Scottsdale includes smaller lots and older exteriors. McCormick Ranch and Gainey Ranch mix stucco homes with lakes, paths, and association rules. DC Ranch, McDowell Mountain Ranch, and North Scottsdale often mean larger walls, more trim, and desert landscaping that has to be protected. A painting plan that ignores those differences will miss surfaces, access, or color limits.</p>
      <p>We inspect stucco, masonry, metal features, fascia, doors, and trim, then write the scope around what the house actually has. If the property sits next to Phoenix, see <Link href="/service-areas/phoenix-az">house painters in Phoenix</Link>. For the Arcadia neighborhood just west of Scottsdale, see <Link href="/service-areas/arcadia-phoenix-az">Arcadia house painters</Link>.</p>
      <h2>Desert sun on south and west elevations</h2>
      <p>West- and south-facing walls in Scottsdale take heavy UV. Fading, chalking, failed sealant, and worn trim usually show there first. Dust and monsoon storms add dirt and stressed joints. Those conditions have to be diagnosed before a coating is chosen, because new paint will not hold on a weak or dirty surface.</p>
      <p>Depending on the home, preparation can include cleaning appropriate to the substrate, scraping, sanding, crack patching, caulking, masking, and priming bare or repaired spots. After that prep, every exterior repaint gets two finish coats. See our <Link href="/services/exterior-painting">exterior painting page</Link> for the full process.</p>
      <h2>Protecting landscaping, hardscape, and finished details</h2>
      <p>Scottsdale projects often include desert plants, stone, pavers, metalwork, and detailed trim close to the walls. Masking and covering those surfaces is part of the prep. The written estimate notes anything that should be moved or tied back before painting starts, so protection is planned rather than improvised on the day.</p>
      <h2>HOA and architectural color requirements</h2>
      <p>Many Scottsdale communities control exterior colors. Some associations want the existing palette kept. Others require a submittal before a color change. If you already have an approved scheme, send it with your request and we will price the job around those colors. If you are still choosing, check the association rules first.</p>
      <h2>Scottsdale interiors, cabinets, and garage floors</h2>
      <p>Many Scottsdale homes have large interiors and kitchens that show wear even when the exterior is the first priority. We paint those rooms through <Link href="/services/interior-painting">interior painting</Link> and refinish cabinets through <Link href="/services/cabinet-refinishing">cabinet refinishing</Link>. Garage slabs are covered on the <Link href="/services/epoxy-floor-coatings">garage floor coatings</Link> page, and workplace interiors are on <Link href="/services/commercial-painting">commercial painting</Link>.</p>
      <h2>A clear written estimate for Scottsdale work</h2>
      <p>The written estimate lists included surfaces, preparation, two finish coats on exterior repaints, and any HOA color notes. If you want courtyard walls, gates, or doors priced separately, ask us to list them as their own line items.</p>
      <h2>Licensed contractor, ROC #368973</h2>
      <p>Arizona ROC #368973. Licensed, bonded and insured.</p>
      <p>Nearby, we also serve <Link href="/service-areas/paradise-valley-az">Paradise Valley</Link>, <Link href="/service-areas/phoenix-az">Phoenix</Link>, and <Link href="/service-areas/tempe-az">Tempe</Link>. East Valley homeowners can also read about <Link href="/service-areas/mesa-az">house painters in Mesa</Link>, or browse <Link href="/service-areas">all service areas</Link>.</p>
      <h2>Ready for a Scottsdale estimate?</h2>
      <p><a href="#service-estimate">Request your free estimate</a> or call <a href="tel:+16029627619">(602) 962-7619</a>. Tell us about the house, the colors you are considering, and any HOA requirements, and we will send a written estimate.</p>
    </CityArticle>
  );
}
