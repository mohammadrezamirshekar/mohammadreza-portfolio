
import type { MetadataRoute } from "next";

const siteUrl = "https://mohammadreza-portfolio-kvc8wxhr7.vercel.app";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
