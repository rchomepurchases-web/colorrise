import type { Metadata } from "next";
import Link from "next/link";
import CityArticle from "../CityArticle";
import { siteUrl } from "../../seo";

const title = "Mesa House Painters | Color Rise Coatings";
const description = "Mesa house painters (ROC #368973). Stucco and block-wall repaints, interiors, cabinets and garage floors. Free written estimates.";
const path = "/service-areas/mesa-az";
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
  ["Do you paint stucco and block walls in Mesa?", "Yes. Mesa exteriors often include both. We inspect the substrate and the existing coating, then write the prep and coating system for those surfaces into the estimate."],
  ["Do you serve Eastmark, Las Sendas, and Dobson Ranch?", "Yes. Those communities are part of our Mesa coverage, along with Red Mountain Ranch, Alta Mesa, and Mountain Bridge. Submit the property address so we can confirm scheduling availability."],
  ["Why do Mesa exteriors need a closer inspection before painting?", "Mesa housing ranges from older block and stucco homes to newer master-planned communities. UV, heat, dust, monsoon weather, and previous coatings change from street to street, so the prep has to match the house in front of us."],
  ["How many finish coats do you apply on a Mesa exterior?", "Two finish coats on every exterior repaint, after thorough surface prep. Primer or sealer does not count as a finish coat. The written estimate lists the included surfaces."],
  ["Do you paint interiors, cabinets, and garage floors in Mesa?", "Yes. Color Rise Coatings LLC offers interior painting, cabinet refinishing, and garage floor coatings in Mesa, along with exterior painting. Tell us which rooms or surfaces you want included."],
  ["How do I get a written estimate in Mesa?", "Use the free estimate form or call (602) 962-7619. We review the property and send a clear written estimate before any work starts."],
] as [string, string][];

export default function MesaPage() {
  const pageUrl = `${siteUrl}${path}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: "House Painting in Mesa, Arizona",
        serviceType: "House painting",
        description: "Licensed house painters serving Mesa, AZ. Stucco and block-wall prep, two finish coats on exterior repaints, and a clear written estimate.",
        provider: { "@id": `${siteUrl}/#business` },
        areaServed: { "@type": "City", name: "Mesa", containedInPlace: { "@type": "State", name: "Arizona" } },
        url: pageUrl,
      },
      { "@type": "FAQPage", mainEntity: faq.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })) },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "Service Areas", item: `${siteUrl}/service-areas` },
          { "@type": "ListItem", position: 3, name: "Mesa", item: pageUrl },
        ],
      },
    ],
  };

  return (
    <CityArticle
      city="Mesa"
      h1="Mesa House Painters for Block Walls, Stucco, and a Wide Range of Home Ages"
      lede="Mesa is a large East Valley city with older block and stucco neighborhoods next to newer master-planned communities. A useful Mesa estimate starts with the substrate, the previous coatings, and the sun on that particular house."
      heroImage={heroImage}
      heroAlt={heroAlt}
      crumbs={[{ name: "Home", href: "/" }, { name: "Service Areas", href: "/service-areas" }, { name: "Mesa", href: path }]}
      jsonLd={jsonLd}
      nearby={[{ name: "Tempe", href: "/service-areas/tempe-az" }, { name: "Gilbert", href: "/service-areas/gilbert-az" }, { name: "Chandler", href: "/service-areas/chandler-az" }, { name: "Queen Creek", href: "/service-areas/queen-creek-az" }]}
      faq={faq}
    >
      <p>Color Rise Coatings LLC holds Arizona ROC #368973. On a Mesa house we look at block, stucco, and previous coatings first, then write the prep, the two exterior finish coats, and the price into one clear estimate.</p>
      <p><a href="#service-estimate">Get a free estimate</a> or call <a href="tel:+16029627619">(602) 962-7619</a>.</p>
      <h2>Mesa housing is not one age or one wall type</h2>
      <p>Central and west Mesa still have a large stock of older block and stucco homes, with painted fascia, wood or metal details, and masonry walls around the yard. Neighborhoods farther east, including Eastmark, Las Sendas, Red Mountain Ranch, and Mountain Bridge, tend toward newer stucco houses and community color rules. Dobson Ranch and Alta Mesa sit in between, with established streets and mixed exterior conditions.</p>
      <p>Those differences change the job. An older block wall may need different cleaning and priming than a newer stucco elevation. A house with several previous coatings needs a closer look at adhesion before anyone talks about color. We write the estimate around the surfaces on that property.</p>
      <h2>Sun, dust, and monsoon wear on Mesa exteriors</h2>
      <p>East Valley sun fades south- and west-facing walls first. Dust settles on chalking paint, and monsoon storms stress sealants, fascia, and the tops of block walls. Common findings include faded elevations, hairline stucco cracks, failed caulk, and worn doors, gates, and garage doors.</p>
      <p>We document those conditions and build preparation around them. Depending on the home, the written scope can include cleaning appropriate to the surface, scraping and sanding, crack patching, caulking, masking, and priming bare or repaired spots. After prep, every exterior repaint gets two finish coats. See our <Link href="/services/exterior-painting">exterior painting page</Link> for the full process.</p>
      <h2>Block walls, gates, and the rest of the lot</h2>
      <p>On many Mesa properties the house is only part of the painted area. Perimeter block walls, courtyard walls, gates, and side-yard masonry can look tired next to a freshly painted elevation. If you want those included, ask us to list them as their own line items so you can decide what to do now and what to leave for later.</p>
      <h2>HOA colors in newer Mesa communities</h2>
      <p>Some Mesa neighborhoods, especially newer master-planned communities, have approved palettes or architectural rules. If that applies to your home, send the HOA information with your request. We can write the estimate around the permitted colors so the proposal matches what you are allowed to paint.</p>
      <h2>Rooms, kitchens, and garage slabs in Mesa</h2>
      <p>A Mesa estimate can stay on the exterior or include rooms inside the house. <Link href="/services/interior-painting">Interior painting</Link> covers walls, trim, and doors. <Link href="/services/cabinet-refinishing">Cabinet refinishing</Link> is available when the kitchen boxes are still sound. Ask about <Link href="/services/epoxy-floor-coatings">garage floor coatings</Link> if the slab is next, and see <Link href="/services/commercial-painting">commercial painting</Link> for offices and small business spaces.</p>
      <h2>A written Mesa estimate before work starts</h2>
      <p>Every Mesa project starts with a written estimate. It is meant to show the included surfaces, the prep, the two finish coats on exterior repaints, and any HOA color notes. That way you can see what is in the job before painting begins.</p>
      <h2>Licensed, bonded, and insured</h2>
      <p>Arizona ROC #368973. Licensed, bonded and insured.</p>
      <p>Nearby, we also serve <Link href="/service-areas/gilbert-az">Gilbert</Link>, <Link href="/service-areas/chandler-az">Chandler</Link>, <Link href="/service-areas/tempe-az">Tempe</Link>, and <Link href="/service-areas/queen-creek-az">Queen Creek</Link>. For Phoenix neighborhoods, see <Link href="/service-areas/phoenix-az">house painters in Phoenix</Link> and <Link href="/service-areas/arcadia-phoenix-az">Arcadia house painters</Link>, or browse <Link href="/service-areas">all service areas</Link>.</p>
      <h2>Ready for a Mesa estimate?</h2>
      <p><a href="#service-estimate">Request your free estimate</a> or call <a href="tel:+16029627619">(602) 962-7619</a>. Tell us about the house, the walls and block work you want included, and any HOA requirements, and we will send a written estimate.</p>
    </CityArticle>
  );
}
