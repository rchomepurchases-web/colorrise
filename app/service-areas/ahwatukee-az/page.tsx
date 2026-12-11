import type { Metadata } from "next";
import Link from "next/link";
import CityArticle from "../CityArticle";
import { siteUrl } from "../../seo";

const title = "Ahwatukee House Painters | Color Rise Coatings";
const description = "Ahwatukee house painters, licensed (ROC #368973). HOA-ready estimates, careful prep, two finish coats on exteriors. Free written estimates.";
const path = "/service-areas/ahwatukee-az";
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
  ["Do I need HOA approval before repainting in Ahwatukee?", "Many neighborhoods require it, especially if you are changing colors. Check your HOA or community association before you commit to a color. If you have an approved palette, send it and we will price the job around it."],
  ["Can you paint two-story homes?", "Yes. Taller walls take more time and equipment, and we include that in the written estimate."],
  ["How many coats do you apply?", "Two finish coats on every exterior repaint, after the prep the surface needs."],
  ["Is Ahwatukee part of Phoenix?", "Yes. It is a village within the City of Phoenix, and we serve it as part of our Phoenix coverage."],
] as [string, string][];

export default function AhwatukeePage() {
  const pageUrl = `${siteUrl}${path}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: "House Painting in Ahwatukee, Phoenix, Arizona",
        serviceType: "House painting",
        description: "Licensed house painters serving Ahwatukee in Phoenix, AZ. HOA-ready estimates, careful prep, and two finish coats on exterior repaints.",
        provider: { "@id": `${siteUrl}/#business` },
        areaServed: { "@type": "Place", name: "Ahwatukee, Phoenix", containedInPlace: { "@type": "City", name: "Phoenix" } },
        url: pageUrl,
      },
      { "@type": "FAQPage", mainEntity: faq.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })) },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "Service Areas", item: `${siteUrl}/service-areas` },
          { "@type": "ListItem", position: 3, name: "Phoenix", item: `${siteUrl}/service-areas/phoenix-az` },
          { "@type": "ListItem", position: 4, name: "Ahwatukee", item: pageUrl },
        ],
      },
    ],
  };

  return (
    <CityArticle
      city="Ahwatukee"
      h1="Ahwatukee House Painters for HOA Neighborhoods and Two-Story Stucco"
      lede="Ahwatukee sits at the foot of South Mountain, in the 85044, 85045 and 85048 ZIP codes. It is a village of Phoenix, with its own feel: planned neighborhoods, desert landscaping, and a lot of stucco homes with tile roofs."
      heroImage={heroImage}
      heroAlt={heroAlt}
      crumbs={[{ name: "Home", href: "/" }, { name: "Service Areas", href: "/service-areas" }, { name: "Phoenix", href: "/service-areas/phoenix-az" }, { name: "Ahwatukee", href: path }]}
      jsonLd={jsonLd}
      nearby={[{ name: "Phoenix", href: "/service-areas/phoenix-az" }, { name: "Tempe", href: "/service-areas/tempe-az" }, { name: "Chandler", href: "/service-areas/chandler-az" }, { name: "Gilbert", href: "/service-areas/gilbert-az" }]}
      faq={faq}
    >
      <p>Color Rise Coatings is a licensed Arizona painting contractor (ROC #368973). We prep carefully, apply two finish coats on exterior repaints, and give you a clear written estimate before the work starts.</p>
      <p><a href="#service-estimate">Get a free estimate</a> or call <a href="tel:+16029627619">(602) 962-7619</a>.</p>
      <h2>Planned neighborhoods mean HOA rules</h2>
      <p>Much of Ahwatukee was developed as planned communities, and many homes belong to an HOA. Some also fall under a larger community association. Those groups often set the exterior color palette, and some require approval before you repaint.</p>
      <p>That is why we start with your paperwork. If you have an approved palette, send it with your request and we will write the estimate around it. If you are still picking colors, check your association&apos;s rules first so you only choose from colors you are allowed to use.</p>
      <h2>Two-story stucco and the sun</h2>
      <p>Many Ahwatukee homes are two stories, with stucco walls, tile roofs, garage doors, block walls and wrought iron. The sun is hard on all of it, especially west- and south-facing walls and the trim up high where it is hard to see.</p>
      <p>Tall walls change the job. They take more time, more equipment and more care with masking and protection. We plan for that, and list it in the estimate.</p>
      <h2>Prep before paint</h2>
      <p>Here is what the written scope can include, depending on your home:</p>
      <ul>
        <li>cleaning the walls, appropriate to the surface</li>
        <li>scraping and sanding peeling spots</li>
        <li>patching stucco cracks and surface damage</li>
        <li>caulking gaps at trim, windows and joints</li>
        <li>masking windows, tile, fixtures and landscaping</li>
        <li>priming repairs and bare areas</li>
      </ul>
      <p>After prep, every exterior repaint gets two finish coats. See our <Link href="/services/exterior-painting">exterior painting page</Link> for the whole process.</p>
      <h2>Block walls, gates and the small stuff</h2>
      <p>A fresh coat on the house can make worn block walls, gates, fascia and doors look tired by comparison. If you want those included, ask us to price them as separate line items in the written estimate. That way you can pick what to do now and what to do later.</p>
      <h2>Garages, interiors and cabinets</h2>
      <p>Ahwatukee homes often have large garages, and the garage floor gets plenty of wear. We offer <Link href="/services/epoxy-floor-coatings">garage floor coatings</Link>, along with <Link href="/services/interior-painting">interior painting</Link> and <Link href="/services/cabinet-refinishing">cabinet refinishing</Link>. We also paint offices and small business spaces; see <Link href="/services/commercial-painting">commercial painting</Link>.</p>
      <h2>Licensed, with a clear paper trail</h2>
      <p>Arizona ROC #368973. Licensed, bonded and insured.</p>
      <p>Ahwatukee is part of our <Link href="/service-areas/phoenix-az">Phoenix painting coverage</Link>. Nearby, we also serve <Link href="/service-areas/tempe-az">Tempe</Link>, <Link href="/service-areas/chandler-az">Chandler</Link>, and <Link href="/service-areas/gilbert-az">Gilbert</Link>.</p>
      <h2>Ready for an Ahwatukee estimate?</h2>
      <p><a href="#service-estimate">Request your free estimate</a> or call <a href="tel:+16029627619">(602) 962-7619</a>. Tell us about the house, the colors you are considering, and your HOA, and we will send a written estimate.</p>
    </CityArticle>
  );
}
