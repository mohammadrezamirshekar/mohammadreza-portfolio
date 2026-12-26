import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://mohammadreza-portfolio-kjdm.vercel.app/sitemap.xml",
  };
}
