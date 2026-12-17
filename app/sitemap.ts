import type { MetadataRoute } from "next";

// Add each new page (e.g. /blog/first-session) here as you publish it.
// lastModified must be the date the page's content really changed (Bing uses it as a
// freshness signal), so update a page's date only when you edit that page.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://calmiro.in/", lastModified: "2026-12-17", changeFrequency: "monthly", priority: 1 },
    { url: "https://calmiro.in/privacy", lastModified: "2026-12-17", changeFrequency: "yearly", priority: 0.3 },
  ];
}
