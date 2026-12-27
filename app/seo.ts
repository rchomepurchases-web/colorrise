import type { Metadata } from "next";

const configuredUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://colorrisecoatings.com";

export const siteUrl = configuredUrl.startsWith("http")
  ? configuredUrl.replace(/\/$/, "")
  : `https://${configuredUrl.replace(/\/$/, "")}`;

export const businessName = "Color Rise Coatings";
export const businessPhone = "+1-602-962-7619";
export const businessPhoneDisplay = "(602) 962-7619";
export const businessPhoneTel = "+16029627619";
export const businessEmail = "rc@colorrisecoatings.com";
export const businessLicense = "ROC #368973";
export const facebookUrl = "https://www.facebook.com/colorrisecoatings";
/** Public Google short link, without the /review suffix that opens the review composer. */
export const googleProfileUrl = "https://g.page/r/CT0jUs_x-g-CEAE";

const offerNames = [
  "Interior Painting",
  "Exterior Painting",
  "Stucco & Fascia Repair",
  "Cabinet Refinishing",
  "Epoxy Floor Coatings",
  "Commercial Painting",
];

export function businessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "HousePainter"],
    "@id": `${siteUrl}/#business`,
    name: businessName,
    url: siteUrl,
    logo: `${siteUrl}/Logo - Colorrise - Trans (1080 x 1080 px).png`,
    image: `${siteUrl}/callum-hill-jo4CWjIw4Wc-unsplash.jpg`,
    telephone: businessPhone,
    email: businessEmail,
    identifier: {
      "@type": "PropertyValue",
      name: "Arizona Registrar of Contractors license",
      value: "ROC #368973",
    },
    sameAs: [facebookUrl, googleProfileUrl],
    hasMap: googleProfileUrl,
    areaServed: [
      { "@type": "City", name: "Phoenix", containedInPlace: { "@type": "State", name: "Arizona" } },
      { "@type": "City", name: "Paradise Valley", containedInPlace: { "@type": "State", name: "Arizona" } },
      { "@type": "City", name: "Scottsdale", containedInPlace: { "@type": "State", name: "Arizona" } },
      { "@type": "Place", name: "Arcadia, Phoenix", containedInPlace: { "@type": "City", name: "Phoenix" } },
      { "@type": "Place", name: "Ahwatukee, Phoenix", containedInPlace: { "@type": "City", name: "Phoenix" } },
      { "@type": "City", name: "Tempe", containedInPlace: { "@type": "State", name: "Arizona" } },
      { "@type": "City", name: "Chandler", containedInPlace: { "@type": "State", name: "Arizona" } },
      { "@type": "City", name: "Gilbert", containedInPlace: { "@type": "State", name: "Arizona" } },
      { "@type": "City", name: "Mesa", containedInPlace: { "@type": "State", name: "Arizona" } },
      { "@type": "City", name: "Queen Creek", containedInPlace: { "@type": "State", name: "Arizona" } },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Painting and coating services",
      itemListElement: offerNames.map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
    },
  };
}

export function safeJsonLd(value: unknown) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

export function createArticleMetadata({
  title,
  description,
  path,
  image,
}: {
  title: string;
  description: string;
  path: string;
  image: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      url: path,
      title,
      description,
      images: [{ url: image, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
