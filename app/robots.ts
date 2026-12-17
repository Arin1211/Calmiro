import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      {
        userAgent: ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "PerplexityBot", "Google-Extended", "GoogleOther", "Bingbot", "Applebot-Extended"],
        allow: "/",
      },
    ],
    sitemap: "https://calmiro.in/sitemap.xml",
    host: "https://calmiro.in",
  };
}
