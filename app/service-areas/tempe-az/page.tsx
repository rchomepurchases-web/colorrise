import type { Metadata } from "next";
import Link from "next/link";
import CityArticle from "../CityArticle";
import { siteUrl } from "../../seo";

const title = "Tempe House Painters | Color Rise Coatings";
const description = "Tempe painters for owner-occupied homes and rentals (ROC #368973). Careful prep, written estimates, two exterior finish coats. Free quotes.";
const path = "/service-areas/tempe-az";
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
  ["Do you paint occupied homes and rentals in Tempe?", "Yes, when the scope and conditions allow. Access, protection, scheduling, occupants, and sequencing are discussed before work begins and written into the estimate."],
  ["Do older Tempe homes need more prep before painting?", "Often, yes. Existing repairs, failed coatings, cracks, sealants, and substrate issues are identified in writing so included prep is separate from extra repairs or exclusions."],
  ["Do you handle commercial painting in Tempe?", "Yes. We can evaluate offices, retail, multifamily common areas, and other suitable commercial properties. See our commercial painting page for how those projects are scoped."],
  ["How many finish coats go on a Tempe exterior?", "Two finish coats on every exterior repaint, after the prep the surface needs. The written estimate lists the included surfaces and preparation."],
  ["Which Tempe neighborhoods do you serve?", "We serve Tempe homeowners in areas such as South Tempe, Warner Ranch, The Lakes, Broadmor, Daley Park, and Tempe Gardens. Submit the property address so we can confirm scheduling availability."],
  ["How do I get a written estimate in Tempe?", "Use the free estimate form or call (602) 962-7619. We review the property, talk through occupancy and access, and send a clear written estimate before any work starts."],
] as [string, string][];

export default function TempePage() {
  const pageUrl = `${siteUrl}${path}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: "House Painting in Tempe, Arizona",
        serviceType: "House painting",
        description: "Licensed house painters serving Tempe, AZ. Careful prep for older homes and rentals, two finish coats on exterior repaints, and a clear written estimate.",
        provider: { "@id": `${siteUrl}/#business` },
        areaServed: { "@type": "City", name: "Tempe", containedInPlace: { "@type": "State", name: "Arizona" } },
        url: pageUrl,
      },
      { "@type": "FAQPage", mainEntity: faq.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })) },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "Service Areas", item: `${siteUrl}/service-areas` },
          { "@type": "ListItem", position: 3, name: "Tempe", item: pageUrl },
        ],
      },
    ],
  };

  return (
    <CityArticle
      city="Tempe"
      h1="Tempe House Painters for Older Homes, Rentals, and Occupied Properties"
      lede="Tempe sits between Phoenix and the East Valley, with older houses, remodels, rentals, and commercial buildings on the same streets. Access, previous coatings, and who is living in the property all change the painting plan."
      heroImage={heroImage}
      heroAlt={heroAlt}
      crumbs={[{ name: "Home", href: "/" }, { name: "Service Areas", href: "/service-areas" }, { name: "Tempe", href: path }]}
      jsonLd={jsonLd}
      nearby={[{ name: "Phoenix", href: "/service-areas/phoenix-az" }, { name: "Scottsdale", href: "/service-areas/scottsdale-az" }, { name: "Mesa", href: "/service-areas/mesa-az" }, { name: "Chandler", href: "/service-areas/chandler-az" }]}
      faq={faq}
    >
      <p>Color Rise Coatings LLC paints Tempe properties under Arizona ROC #368973. The estimate covers occupancy and access, the prep older coatings need, two finish coats on exterior repaints, and a written scope before work starts.</p>
      <p><a href="#service-estimate">Get a free estimate</a> or call <a href="tel:+16029627619">(602) 962-7619</a>.</p>
      <h2>Tempe mixes older housing with rentals and remodels</h2>
      <p>South Tempe, Warner Ranch, The Lakes, Broadmor, Daley Park, and Tempe Gardens do not share one housing type. Some streets have older block and stucco homes with several paint layers. Others have remodeled houses, rentals, or small multifamily buildings. Arizona State University and the surrounding rental market also mean more occupied properties, where scheduling and protection matter as much as color.</p>
      <p>If the house is in Phoenix, start with <Link href="/service-areas/phoenix-az">house painters in Phoenix</Link>. If it is in Mesa, see <Link href="/service-areas/mesa-az">house painters in Mesa</Link>. Arcadia, on the Phoenix side of Tempe, has its own page: <Link href="/service-areas/arcadia-phoenix-az">Arcadia house painters</Link>.</p>
      <h2>Diagnose the existing coating before you pick a color</h2>
      <p>Older Tempe properties often need more diagnostic work than a newer subdivision house. Failed coatings, patched stucco, cracked sealant, and previous repairs can hide under a faded finish. Painting over those conditions without listing them in the scope leads to surprises later.</p>
      <p>We identify included repairs, failed coatings, cracks, sealants, substrate issues, and exclusions in writing. Depending on the property, prep can include cleaning, scraping, sanding, patching, caulking, masking, and priming. After that prep, every exterior repaint gets two finish coats. See our <Link href="/services/exterior-painting">exterior painting page</Link> for the full process.</p>
      <h2>Painting while people still live or work on site</h2>
      <p>Owner-occupied homes and rentals need a plan for access, furniture, pets, and daily routines. Commercial spaces add operating hours and tenant communication. We talk through those constraints during the estimate and put the agreed sequencing in the written scope when it affects the work.</p>
      <h2>Sun and heat on Tempe exteriors</h2>
      <p>Tempe exteriors still face the same Arizona UV and heat as the rest of the Valley. South- and west-facing walls fade first. Dust and monsoon weather dirty chalking paint and stress sealants. Those conditions are part of the inspection, not an afterthought once color is chosen.</p>
      <h2>Tempe interiors, rentals, and small commercial spaces</h2>
      <p>Occupied houses and rentals often need interior walls painted between tenants or after a remodel. See <Link href="/services/interior-painting">interior painting</Link> and <Link href="/services/cabinet-refinishing">cabinet refinishing</Link> for that work. Offices, retail, and multifamily common areas are scoped on <Link href="/services/commercial-painting">commercial painting</Link>. Garage slabs can be added from <Link href="/services/epoxy-floor-coatings">garage floor coatings</Link>.</p>
      <h2>Written estimates that separate prep from extra repairs</h2>
      <p>The written estimate is meant to show included surfaces, preparation, two finish coats on exterior repaints, and anything that is excluded or priced as extra repair. That split is especially useful on older Tempe houses, where the first look can reveal more than a color change.</p>
      <h2>Licensed painting contractor in Arizona</h2>
      <p>Arizona ROC #368973. Licensed, bonded and insured.</p>
      <p>Nearby, we also serve <Link href="/service-areas/phoenix-az">Phoenix</Link>, <Link href="/service-areas/scottsdale-az">Scottsdale</Link>, <Link href="/service-areas/mesa-az">Mesa</Link>, and <Link href="/service-areas/chandler-az">Chandler</Link>. You can also browse <Link href="/service-areas">all service areas</Link>.</p>
      <h2>Ready for a Tempe estimate?</h2>
      <p><a href="#service-estimate">Request your free estimate</a> or call <a href="tel:+16029627619">(602) 962-7619</a>. Tell us about the property, whether it is occupied, and the surfaces you want painted, and we will send a written estimate.</p>
    </CityArticle>
  );
}
