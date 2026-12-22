import type { MetadataRoute } from "next";
import { products, categories, activeBrands } from "@/lib/catalog";
import { articles } from "@/data/articles";
import { services } from "@/data/services";
import { campaigns } from "@/data/campaigns";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (path: string, priority = 0.6, changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] = "weekly") => ({
    url: `${site.url}${path}`,
    lastModified: new Date(),
    changeFrequency,
    priority,
  });
  return [
    u("/", 1, "daily"),
    u("/catalog", 0.9, "daily"),
    ...["/sale", "/new", "/brands", "/services", "/delivery", "/warranty", "/about", "/contacts", "/journal"].map((p) => u(p, 0.6)),
    ...categories.map((c) => u(`/catalog/${c.slug}`, 0.9, "daily")),
    ...categories.flatMap((c) => c.subcategories.map((s) => u(`/catalog/${c.slug}/${s.slug}`, 0.7))),
    ...products.map((p) => u(`/product/${p.slug}`, 0.8, "daily")),
    ...activeBrands().map((b) => u(`/brands/${b.slug}`, 0.6)),
    ...services.map((s) => u(`/services/${s.slug}`, 0.5, "monthly")),
    ...articles.map((a) => u(`/journal/${a.slug}`, 0.5, "monthly")),
    ...campaigns.map((c) => u(`/promo/${c.slug}`, 0.6)),
  ];
}
