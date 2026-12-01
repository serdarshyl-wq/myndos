import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

// Everything open to every crawler; the AI crawlers named as well, so the
// permission is explicit for them.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: ["GPTBot", "ClaudeBot", "PerplexityBot", "Google-Extended"], allow: "/" },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
