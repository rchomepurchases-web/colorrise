export type CoverageCity = {
  name: string;
  slug: string;
  href: string;
  footerLabel: string;
  homepageAnchor: string;
};

export const coverageCities: CoverageCity[] = [
  { name: "Phoenix", slug: "phoenix-az", href: "/service-areas/phoenix-az", footerLabel: "Phoenix", homepageAnchor: "House painters in Phoenix" },
  { name: "Paradise Valley", slug: "paradise-valley-az", href: "/service-areas/paradise-valley-az", footerLabel: "Paradise Valley", homepageAnchor: "House painters in Paradise Valley" },
  { name: "Scottsdale", slug: "scottsdale-az", href: "/service-areas/scottsdale-az", footerLabel: "Scottsdale", homepageAnchor: "House painters in Scottsdale" },
  { name: "Arcadia", slug: "arcadia-phoenix-az", href: "/service-areas/arcadia-phoenix-az", footerLabel: "Arcadia (Phoenix)", homepageAnchor: "Arcadia house painters" },
  { name: "Ahwatukee", slug: "ahwatukee-az", href: "/service-areas/ahwatukee-az", footerLabel: "Ahwatukee", homepageAnchor: "Ahwatukee house painters" },
  { name: "Tempe", slug: "tempe-az", href: "/service-areas/tempe-az", footerLabel: "Tempe", homepageAnchor: "House painters in Tempe" },
  { name: "Chandler", slug: "chandler-az", href: "/service-areas/chandler-az", footerLabel: "Chandler", homepageAnchor: "House painters in Chandler" },
  { name: "Gilbert", slug: "gilbert-az", href: "/service-areas/gilbert-az", footerLabel: "Gilbert", homepageAnchor: "House painters in Gilbert" },
  { name: "Mesa", slug: "mesa-az", href: "/service-areas/mesa-az", footerLabel: "Mesa", homepageAnchor: "House painters in Mesa" },
  { name: "Queen Creek", slug: "queen-creek-az", href: "/service-areas/queen-creek-az", footerLabel: "Queen Creek", homepageAnchor: "House painters in Queen Creek" },
];

export const footerServices = [
  { label: "Interior painting", href: "/services/interior-painting" },
  { label: "Exterior painting", href: "/services/exterior-painting" },
  { label: "Stucco & fascia repair", href: "/stucco-fascia-repair" },
  { label: "Cabinet refinishing", href: "/services/cabinet-refinishing" },
  { label: "Garage floor coatings", href: "/services/epoxy-floor-coatings" },
  { label: "Commercial painting", href: "/services/commercial-painting" },
] as const;

const serviceLabels: Record<string, string> = {
  "interior-painting": "Interior painting",
  "exterior-painting": "Exterior painting",
  "stucco-fascia-repair": "Stucco & fascia repair",
  "cabinet-refinishing": "Cabinet refinishing",
  "epoxy-floor-coatings": "Garage floor coatings",
  "commercial-painting": "Commercial painting",
};

const serviceHrefs: Record<string, string> = {
  "interior-painting": "/services/interior-painting",
  "exterior-painting": "/services/exterior-painting",
  "stucco-fascia-repair": "/stucco-fascia-repair",
  "cabinet-refinishing": "/services/cabinet-refinishing",
  "epoxy-floor-coatings": "/services/epoxy-floor-coatings",
  "commercial-painting": "/services/commercial-painting",
};

export const relatedServiceOrder: Record<string, string[]> = {
  "exterior-painting": ["stucco-fascia-repair", "interior-painting", "cabinet-refinishing", "epoxy-floor-coatings", "commercial-painting"],
  "stucco-fascia-repair": ["exterior-painting", "interior-painting", "cabinet-refinishing", "epoxy-floor-coatings", "commercial-painting"],
  "interior-painting": ["exterior-painting", "stucco-fascia-repair", "cabinet-refinishing", "epoxy-floor-coatings", "commercial-painting"],
  "cabinet-refinishing": ["interior-painting", "exterior-painting", "stucco-fascia-repair", "epoxy-floor-coatings", "commercial-painting"],
  "epoxy-floor-coatings": ["exterior-painting", "stucco-fascia-repair", "interior-painting", "cabinet-refinishing", "commercial-painting"],
  "commercial-painting": ["interior-painting", "exterior-painting", "stucco-fascia-repair", "epoxy-floor-coatings", "cabinet-refinishing"],
};

export function relatedServices(slug: string) {
  return (relatedServiceOrder[slug] ?? []).map((item) => ({
    href: serviceHrefs[item] ?? `/services/${item}`,
    label: serviceLabels[item] ?? item,
  }));
}

export function serviceAreaLinks(serviceLabel: string) {
  return coverageCities.map((city) => ({
    href: city.href,
    label: `${serviceLabel} in ${city.name}`,
  }));
}

const nearbySlugs: Record<string, string[]> = {
  "phoenix-az": ["arcadia-phoenix-az", "ahwatukee-az", "paradise-valley-az", "scottsdale-az", "tempe-az"],
  "paradise-valley-az": ["scottsdale-az", "phoenix-az", "arcadia-phoenix-az"],
  "arcadia-phoenix-az": ["phoenix-az", "paradise-valley-az", "scottsdale-az", "tempe-az"],
  "ahwatukee-az": ["phoenix-az", "tempe-az", "chandler-az", "gilbert-az"],
  "scottsdale-az": ["paradise-valley-az", "phoenix-az", "arcadia-phoenix-az", "tempe-az", "gilbert-az"],
  "tempe-az": ["phoenix-az", "scottsdale-az", "mesa-az", "chandler-az", "gilbert-az"],
  "chandler-az": ["gilbert-az", "tempe-az", "mesa-az", "phoenix-az"],
  "gilbert-az": ["chandler-az", "mesa-az", "queen-creek-az", "phoenix-az"],
  "mesa-az": ["tempe-az", "gilbert-az", "chandler-az", "queen-creek-az"],
  "queen-creek-az": ["gilbert-az", "mesa-az", "chandler-az"],
};

export function nearbyAreas(slug: string) {
  const bySlug = new Map(coverageCities.map((city) => [city.slug, city]));
  return (nearbySlugs[slug] ?? []).flatMap((item) => {
    const city = bySlug.get(item);
    return city ? [{ name: city.name, href: city.href }] : [];
  });
}

export const cityServices = [
  { href: "/services/interior-painting", label: "Interior painting", text: "Walls, ceilings, trim, doors, and living spaces." },
  { href: "/services/exterior-painting", label: "Exterior painting", text: "Stucco, trim, doors, and block walls. Two finish coats on repaints." },
  { href: "/stucco-fascia-repair", label: "Stucco & fascia repair", text: "In-house stucco crack, pop-out, and fascia repair before exterior coating." },
  { href: "/services/cabinet-refinishing", label: "Cabinet refinishing", text: "Kitchen cabinets and built-ins." },
  { href: "/services/epoxy-floor-coatings", label: "Garage floor coatings", text: "Epoxy and concrete floor coatings." },
  { href: "/services/commercial-painting", label: "Commercial painting", text: "Offices and small business spaces, planned around the property." },
] as const;

export const reviewQuote = "I've had other contractors before. These guys kept me informed the entire project. We love the exterior, great job.";
export const reviewCite = "MJ J., Google review";
