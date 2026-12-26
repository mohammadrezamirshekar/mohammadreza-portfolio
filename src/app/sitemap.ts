
import type { MetadataRoute } from "next";

const siteUrl =
  "https://mohammadreza-portfolio-kvc8wxhr7.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: `${siteUrl}/fa`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
      alternates: {
        languages: {
          fa: `${siteUrl}/fa`,
          en: `${siteUrl}/en`,
        },
      },
    },
    {
      url: `${siteUrl}/en`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
      alternates: {
        languages: {
          fa: `${siteUrl}/fa`,
          en: `${siteUrl}/en`,
        },
      },
    },
  ];
}
