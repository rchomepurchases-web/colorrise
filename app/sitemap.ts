import type { MetadataRoute } from "next";
import { siteUrl } from "./seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-21");
  const servicePages = ["interior-painting", "exterior-painting", "cabinet-refinishing", "epoxy-floor-coatings", "commercial-painting"];
  const serviceAreaPages = [
    "phoenix-az",
    "paradise-valley-az",
    "scottsdale-az",
    "arcadia-phoenix-az",
    "ahwatukee-az",
    "tempe-az",
    "chandler-az",
    "gilbert-az",
    "mesa-az",
    "queen-creek-az",
  ];
  // /free-estimate is noindex and stays out of the sitemap.
  return [
    { url: siteUrl, lastModified },
    ...servicePages.map((slug) => ({ url: `${siteUrl}/services/${slug}`, lastModified })),
    { url: `${siteUrl}/stucco-fascia-repair`, lastModified },
    { url: `${siteUrl}/service-areas`, lastModified },
    ...serviceAreaPages.map((slug) => ({ url: `${siteUrl}/service-areas/${slug}`, lastModified })),
    { url: `${siteUrl}/blog/modern-office-spaces`, lastModified },
    { url: `${siteUrl}/blog/going-bold-how-to-choose`, lastModified },
    { url: `${siteUrl}/blog/the-many-shades-of-white`, lastModified },
    { url: `${siteUrl}/blog/when-to-go-dark`, lastModified },
    { url: `${siteUrl}/privacy-policy`, lastModified },
  ];
}
