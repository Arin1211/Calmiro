import type { MetadataRoute } from "next";

// Add each new page (e.g. /blog/first-session) here as you publish it.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://calmiro.in/", lastModified: new Date(), changeFrequency: "monthly", priority: 1 },
    { url: "https://calmiro.in/privacy", lastModified: new Date(), changeFrequency: "yearly", priority: 0.3 },
  ];
}
