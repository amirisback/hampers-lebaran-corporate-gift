import type { MetadataRoute } from "next";
import { seoConfig } from "@/lib/seo";
import { getAllPackages } from "@/lib/hampers-data";

const staticRoutes = [
  "",
  "/paket",
  "/corporate-branding",
  "/request-quotation",
  "/faq",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${seoConfig.siteUrl}${route}`,
    lastModified: now,
    changeFrequency: route === "" || route === "/paket" ? "daily" : "weekly",
    priority: route === "" ? 1 : route === "/paket" ? 0.9 : 0.8,
  }));

  const packageEntries: MetadataRoute.Sitemap = getAllPackages().map((pkg) => ({
    url: `${seoConfig.siteUrl}/paket/${pkg.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.75,
  }));

  return [...staticEntries, ...packageEntries];
}
