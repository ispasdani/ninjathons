import type { MetadataRoute } from "next";

import { getPosts } from "@/lib/blog";
import { site } from "@/lib/site";

// The public pages search engines should find. Player profiles and problems
// join once there's a cheap way to list them here.
export default function sitemap(): MetadataRoute.Sitemap {
  const pages: [path: string, priority: number][] = [
    ["", 1],
    ["/blog", 0.8],
    ["/learn", 0.8],
    ["/review", 0.5],
    ["/problems", 0.7],
    ["/daily", 0.6],
    ["/weekly", 0.6],
    ["/leaderboards", 0.5],
    ["/badges", 0.4],
    ["/pro", 0.5],
  ];
  return [
    ...pages.map(([path, priority]) => ({ url: `${site.url}${path}`, priority })),
    ...getPosts().map((post) => ({
      url: `${site.url}/blog/${post.slug}`,
      lastModified: post.updated ?? post.date,
      priority: 0.7,
    })),
  ];
}
