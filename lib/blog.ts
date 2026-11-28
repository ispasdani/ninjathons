import "server-only";

import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

// Blog posts are Markdown files in content/blog/<slug>.md, read at build time.
// Each starts with a front matter block of `key: value` lines:
//
//   ---
//   title: How 1v1 coding races work
//   description: One sentence for search results and link previews (≤160 chars).
//   date: 2026-11-28
//   updated: 2026-12-02        (optional)
//   tags: 1v1, ranked          (optional, comma-separated)
//   draft: true                (optional; drafts are left out of the build)
//   ---

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  date: string;
  updated: string | null;
  tags: string[];
  body: string;
  readingMinutes: number;
};

const DIR = path.join(process.cwd(), "content", "blog");
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const DATE = /^\d{4}-\d{2}-\d{2}$/;

function parse(slug: string, source: string): BlogPost & { draft: boolean } {
  const match = source.replace(/\r\n/g, "\n").match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) throw new Error(`content/blog/${slug}.md: missing front matter`);
  const fields: Record<string, string> = {};
  for (const line of match[1].split("\n")) {
    const at = line.indexOf(":");
    // Values may be quoted, for titles with a colon in them.
    if (at > 0) fields[line.slice(0, at).trim()] = line.slice(at + 1).trim().replace(/^"(.*)"$/, "$1");
  }
  const { title, description, date, updated } = fields;
  if (!title || !description) throw new Error(`content/blog/${slug}.md: title and description are required`);
  if (!date || !DATE.test(date)) throw new Error(`content/blog/${slug}.md: date must be YYYY-MM-DD`);
  if (updated && !DATE.test(updated)) throw new Error(`content/blog/${slug}.md: updated must be YYYY-MM-DD`);
  const body = match[2].trim();
  return {
    slug,
    title,
    description,
    date,
    updated: updated || null,
    tags: fields.tags ? fields.tags.split(",").map((t) => t.trim()).filter(Boolean) : [],
    draft: fields.draft === "true",
    body,
    readingMinutes: Math.max(1, Math.round(body.split(/\s+/).length / 220)),
  };
}

let cache: BlogPost[] | null = null;

/** Every published post, newest first. */
export function getPosts(): BlogPost[] {
  if (cache) return cache;
  const posts = readdirSync(DIR)
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const slug = file.slice(0, -3);
      if (!SLUG.test(slug)) throw new Error(`content/blog/${file}: file names are lowercase words joined by hyphens`);
      return parse(slug, readFileSync(path.join(DIR, file), "utf8"));
    })
    .filter((post) => !post.draft)
    .map(({ draft, ...post }) => (void draft, post))
    .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
  cache = posts;
  return posts;
}

export function getPost(slug: string): BlogPost | null {
  return getPosts().find((post) => post.slug === slug) ?? null;
}

export function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${date}T00:00:00Z`),
  );
}
