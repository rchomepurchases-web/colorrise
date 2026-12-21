import type { Metadata } from "next";
import Link from "next/link";
import CityArticle from "../CityArticle";
import { siteUrl } from "../../seo";

const title = "Chandler House Painters | Color Rise Coatings";
const description = "Chandler house painters (ROC #368973) for HOA neighborhoods and stucco homes. Careful prep, two exterior finish coats, written estimates. Free quotes.";
const path = "/service-areas/chandler-az";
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
  ["Do you serve Ocotillo and Fulton Ranch?", "Yes. Ocotillo and Fulton Ranch are part of our Chandler coverage, along with Downtown Chandler, Sun Groves, Cooper Commons, and Chandler Heights. Submit the project address so we can confirm scheduling availability."],
  ["Can you match an HOA-approved color scheme in Chandler?", "Yes. Provide the approved color information and we can write the estimate around those requirements."],
  ["What do you inspect on a Chandler stucco exterior?", "We look at chalking, faded elevations, stucco cracks, failed caulk, fascia and trim wear, doors, gates, and other included surfaces before defining preparation."],
  ["How many finish coats go on a Chandler exterior repaint?", "Two finish coats after thorough surface prep. Primer or sealer does not count as a finish coat. The written estimate lists the included surfaces."],
  ["Do you offer interior and cabinet painting in Chandler?", "Yes. Color Rise Coatings LLC offers interior painting and cabinet refinishing in Chandler, along with exterior painting and garage floor coatings."],
  ["How do I get a written estimate in Chandler?", "Use the free estimate form or call (602) 962-7619. We review the property, talk through colors and HOA requirements if you have them, and send a clear written estimate before work starts."],
] as [string, string][];

export default function ChandlerPage() {
  const pageUrl = `${siteUrl}${path}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: "House Painting in Chandler, Arizona",
        serviceType: "House painting",
        description: "Licensed house painters serving Chandler, AZ. HOA-ready estimates, thorough prep, two finish coats on exterior repaints, and a clear written estimate.",
        provider: { "@id": `${siteUrl}/#business` },
        areaServed: { "@type": "City", name: "Chandler", containedInPlace: { "@type": "State", name: "Arizona" } },
        url: pageUrl,
      },
      { "@type": "FAQPage", mainEntity: faq.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })) },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "Service Areas", item: `${siteUrl}/service-areas` },
          { "@type": "ListItem", position: 3, name: "Chandler", item: pageUrl },
        ],
      },
    ],
  };

  return (
    <CityArticle
      city="Chandler"
      h1="Chandler House Painters for HOA Neighborhoods, Stucco, and East Valley Sun"
      lede="Chandler sits beside Gilbert in the East Valley, with established streets, newer HOA communities, and commercial properties. Color rules, stucco condition, and sun exposure all belong in the written scope."
      heroImage={heroImage}
      heroAlt={heroAlt}
      crumbs={[{ name: "Home", href: "/" }, { name: "Service Areas", href: "/service-areas" }, { name: "Chandler", href: path }]}
      jsonLd={jsonLd}
      nearby={[{ name: "Gilbert", href: "/service-areas/gilbert-az" }, { name: "Tempe", href: "/service-areas/tempe-az" }, { name: "Mesa", href: "/service-areas/mesa-az" }, { name: "Phoenix", href: "/service-areas/phoenix-az" }]}
      faq={faq}
    >
      <p>Color Rise Coatings LLC serves Chandler under Arizona ROC #368973. HOA colors, stucco condition, thorough prep, two finish coats on exterior repaints, and a clear written estimate are all settled before the crew starts.</p>
      <p><a href="#service-estimate">Get a free estimate</a> or call <a href="tel:+16029627619">(602) 962-7619</a>.</p>
      <h2>Chandler neighborhoods from Downtown to Ocotillo</h2>
      <p>Downtown Chandler and older central streets can mean established stucco homes, smaller lots, and previous coatings that need a closer look. Ocotillo, Fulton Ranch, Sun Groves, Cooper Commons, and Chandler Heights more often mean master-planned layouts, shared color palettes, and landscaping that has to be protected during the job. Commercial properties add access and scheduling questions of their own.</p>
      <p>Chandler homeowners often compare notes with Gilbert next door. If the house is in Gilbert, read about <Link href="/service-areas/gilbert-az">house painters in Gilbert</Link>. If it is in Mesa, see <Link href="/service-areas/mesa-az">house painters in Mesa</Link>. For Phoenix coverage, including Arcadia, see <Link href="/service-areas/phoenix-az">house painters in Phoenix</Link> and <Link href="/service-areas/arcadia-phoenix-az">Arcadia house painters</Link>.</p>
      <h2>East Valley sun on Chandler stucco and trim</h2>
      <p>Chandler exteriors take the same intense East Valley sun as the rest of the southeast Valley. South- and west-facing stucco, fascia, garage doors, and block walls usually fade and chalk first. Hairline cracks and failed caulk show up around windows and trim. Those conditions matter because a new coat will not hide a weak surface for long.</p>
      <p>We inspect the walls, trim, doors, gates, and previous coatings, then write preparation around what the house needs. Depending on the home, that can include cleaning, scraping, sanding, crack patching, caulking, masking, and priming. After prep, every exterior repaint gets two finish coats. See our <Link href="/services/exterior-painting">exterior painting page</Link> for the full process.</p>
      <h2>HOA color approval in Chandler communities</h2>
      <p>Many Chandler neighborhoods have association rules for exterior colors. Some HOAs want the existing palette kept. Others require approval before you change colors. Check the association before you commit to a scheme, especially if you are leaving the current colors. If you already have an approved palette, send it and we will write the estimate around those colors.</p>
      <h2>Protecting landscaping and hardscape</h2>
      <p>Chandler lots often have desert or irrigated landscaping, pavers, and patio surfaces close to the walls. Masking and covering those areas is part of the prep. The written estimate notes anything that should be moved or tied back before painting starts.</p>
      <h2>Chandler interiors, kitchens, and garage floors</h2>
      <p>Chandler family homes often want rooms or kitchens updated in the same conversation as the exterior. <Link href="/services/interior-painting">Interior painting</Link> and <Link href="/services/cabinet-refinishing">cabinet refinishing</Link> can be listed on the same written estimate. Garage slabs are described on <Link href="/services/epoxy-floor-coatings">garage floor coatings</Link>, and small offices are covered on <Link href="/services/commercial-painting">commercial painting</Link>.</p>
      <h2>A written Chandler estimate before work starts</h2>
      <p>Every Chandler project starts with a written estimate. It lists the included surfaces, the prep, the two finish coats on exterior repaints, and any HOA color notes. If you want block walls, gates, fascia, or doors priced separately, ask us to list them as their own line items.</p>
      <h2>Licensed, with Arizona ROC #368973</h2>
      <p>Arizona ROC #368973. Licensed, bonded and insured.</p>
      <p>Nearby, we also serve <Link href="/service-areas/gilbert-az">Gilbert</Link>, <Link href="/service-areas/tempe-az">Tempe</Link>, <Link href="/service-areas/mesa-az">Mesa</Link>, and <Link href="/service-areas/queen-creek-az">Queen Creek</Link>. You can also browse <Link href="/service-areas">all service areas</Link>.</p>
      <h2>Ready for a Chandler estimate?</h2>
      <p><a href="#service-estimate">Request your free estimate</a> or call <a href="tel:+16029627619">(602) 962-7619</a>. Tell us about the house, the colors you are considering, and your HOA, and we will send a written estimate.</p>
    </CityArticle>
  );
}
