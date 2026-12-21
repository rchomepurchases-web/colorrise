import type { Metadata } from "next";
import Link from "next/link";
import CityArticle from "../CityArticle";
import { siteUrl } from "../../seo";

const title = "Phoenix House Painters: Stucco & Exterior | Color Rise";
const description = "Licensed Phoenix house painters (ROC #368973). Stucco repaints with real prep, two finish coats, and a clear written estimate. Free estimates.";
const path = "/service-areas/phoenix-az";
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
  ["Do you paint stucco homes in Phoenix?", "Yes. Stucco condition, chalking, cracks, previous coatings, and sun exposure are evaluated during the estimate so preparation and the coating system can be specified for that house."],
  ["Do you serve Ahwatukee and Arcadia?", "Yes. Ahwatukee and Arcadia are Phoenix neighborhoods with their own pages. Submit your address and project details so we can confirm scheduling availability."],
  ["Can you work with HOA colors in Phoenix?", "Yes. If your property has an approved palette or architectural requirements, provide the HOA information and we can build the written estimate around the permitted colors."],
  ["How many coats do you apply on a Phoenix exterior?", "Two finish coats on every exterior repaint, after the prep the surface needs. The written estimate lists the included surfaces and preparation."],
  ["Do you paint interiors and cabinets in Phoenix?", "Yes. Color Rise Coatings LLC offers interior painting and cabinet refinishing in Phoenix, along with exterior painting. Tell us which rooms or cabinets you want included."],
  ["How do I get a written estimate in Phoenix?", "Use the free estimate form or call (602) 962-7619. We review the property and send a clear written estimate before any work starts."],
] as [string, string][];

export default function PhoenixPage() {
  const pageUrl = `${siteUrl}${path}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: "House Painting in Phoenix, Arizona",
        serviceType: "House painting",
        description: "Licensed house painters serving Phoenix, AZ. Stucco prep, two finish coats on exterior repaints, and a clear written estimate.",
        provider: { "@id": `${siteUrl}/#business` },
        areaServed: { "@type": "City", name: "Phoenix", containedInPlace: { "@type": "State", name: "Arizona" } },
        url: pageUrl,
      },
      { "@type": "FAQPage", mainEntity: faq.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })) },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "Service Areas", item: `${siteUrl}/service-areas` },
          { "@type": "ListItem", position: 3, name: "Phoenix", item: pageUrl },
        ],
      },
    ],
  };

  return (
    <CityArticle
      city="Phoenix"
      h1="Phoenix House Painters for Stucco, Sun, and a Wide Mix of Homes"
      lede="Phoenix housing is not one type of house. Older block and stucco homes sit alongside remodels, master-planned communities, and properties with HOA color rules. A useful Phoenix estimate starts with the actual surfaces."
      heroImage={heroImage}
      heroAlt={heroAlt}
      crumbs={[{ name: "Home", href: "/" }, { name: "Service Areas", href: "/service-areas" }, { name: "Phoenix", href: path }]}
      jsonLd={jsonLd}
      nearby={[{ name: "Arcadia", href: "/service-areas/arcadia-phoenix-az" }, { name: "Ahwatukee", href: "/service-areas/ahwatukee-az" }, { name: "Scottsdale", href: "/service-areas/scottsdale-az" }, { name: "Mesa", href: "/service-areas/mesa-az" }]}
      faq={faq}
    >
      <p>Color Rise Coatings LLC is a licensed Arizona painting contractor (ROC #368973). We start with thorough surface prep, apply two finish coats on exterior repaints, and give you a clear written estimate before the work starts.</p>
      <p><a href="#service-estimate">Get a free estimate</a> or call <a href="tel:+16029627619">(602) 962-7619</a>.</p>
      <h2>Phoenix homes do not share one painting plan</h2>
      <p>Phoenix properties range from older block and stucco houses to newer master-planned communities and remodeled homes. Neighborhoods such as Arcadia, Biltmore, Ahwatukee, North Phoenix, Central Phoenix, and Desert Ridge can look very different from one street to the next. Substrate, previous coatings, access, and HOA rules all change the scope.</p>
      <p>Two Phoenix neighborhoods already have their own pages: <Link href="/service-areas/arcadia-phoenix-az">Arcadia house painters</Link> and <Link href="/service-areas/ahwatukee-az">Ahwatukee house painters</Link>. This page covers Phoenix painting more broadly, including homes outside those two areas. East of Phoenix, <Link href="/service-areas/mesa-az">house painters in Mesa</Link> covers Mesa block walls, stucco, and East Valley neighborhoods.</p>
      <h2>Sun, dust, and monsoon weather on Phoenix exteriors</h2>
      <p>Phoenix exteriors commonly show UV fading, chalking, stucco cracking, failed sealants, and wear on fascia, trim, doors, gates, and block walls. Intense sun and heat speed that wear. Dust and monsoon storms add another layer: dirty walls, stressed sealants, and surfaces that need a real inspection before anyone talks about color.</p>
      <p>We document the condition first and build preparation around the actual surfaces. Depending on the home, the written scope can include cleaning, scraping, sanding, crack patching, caulking, masking, and priming bare or repaired spots. After that prep, every exterior repaint gets two finish coats. See our <Link href="/services/exterior-painting">exterior painting page</Link> for the full process.</p>
      <h2>HOA colors and a written scope</h2>
      <p>Some Phoenix communities have approved palettes or architectural requirements. If that applies to your home, send the HOA information with your request. We can write the estimate around the permitted colors so the proposal matches what you are allowed to paint.</p>
      <p>The written estimate is meant to list included surfaces, preparation, and finish expectations before work begins. If you want block walls, gates, or doors priced separately, ask us to list them as their own line items.</p>
      <h2>Interiors, cabinets, and the rest of the house</h2>
      <p>Phoenix projects are not only exterior repaints. We also offer <Link href="/services/interior-painting">interior painting</Link> and <Link href="/services/cabinet-refinishing">cabinet refinishing</Link>. Garage floors can be included through <Link href="/services/epoxy-floor-coatings">garage floor coatings</Link>, and offices or small business spaces are covered on our <Link href="/services/commercial-painting">commercial painting</Link> page.</p>
      <h2>Licensed, with a clear paper trail</h2>
      <p>Arizona ROC #368973. Licensed, bonded and insured.</p>
      <p>Nearby, we also serve <Link href="/service-areas/scottsdale-az">Scottsdale</Link>, <Link href="/service-areas/tempe-az">Tempe</Link>, <Link href="/service-areas/mesa-az">Mesa</Link>, and East Valley communities such as <Link href="/service-areas/gilbert-az">Gilbert</Link>. You can also browse <Link href="/service-areas">all service areas</Link>.</p>
      <h2>Ready for a Phoenix estimate?</h2>
      <p><a href="#service-estimate">Request your free estimate</a> or call <a href="tel:+16029627619">(602) 962-7619</a>. Tell us about the house, the colors you are considering, and any HOA requirements, and we will send a written estimate.</p>
    </CityArticle>
  );
}
