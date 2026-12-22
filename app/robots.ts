import type { MetadataRoute } from "next";
import { isPreview, site } from "@/data/site";

export default function robots(): MetadataRoute.Robots {
  if (isPreview) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // Комбинации фильтров и служебные страницы не индексируем
        disallow: ["/cart", "/checkout", "/favorites", "/compare", "/search", "/api/", "/catalog/*?*"],
      },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
