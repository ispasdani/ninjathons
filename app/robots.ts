import type { MetadataRoute } from "next";

import { site } from "@/lib/site";

// Signed-in screens and admin pages have nothing for search engines.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/admin",
        "/dashboard",
        "/settings",
        "/onboarding",
        "/groups",
        "/lobby",
        "/challenge",
        "/duel",
        "/territory",
        "/ninjathons",
      ],
    },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
