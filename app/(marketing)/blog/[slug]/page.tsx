import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { LessonText } from "@/components/learn/lesson-text";
import { Button } from "@/components/ui/button";
import { formatDate, getPost, getPosts } from "@/lib/blog";
import { site } from "@/lib/site";

// Every post is built at deploy time; any other slug is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const url = `/blog/${post.slug}`;
  return {
    title: post.title,
    description: post.description,
    keywords: post.tags,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: post.title,
      description: post.description,
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      tags: post.tags,
    },
    twitter: { card: "summary", title: post.title, description: post.description },
  };
}

export default async function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  // Structured data so search engines show it as an article.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    mainEntityOfPage: `${site.url}/blog/${post.slug}`,
    keywords: post.tags.join(", "),
    author: { "@type": "Organization", name: site.name, url: site.url },
    publisher: { "@type": "Organization", name: site.name, url: site.url },
  };

  return (
    <article className="mx-auto w-full max-w-3xl px-4 py-16 sm:px-6 sm:py-20">
      <script
        type="application/ld+json"
        // Escaped so a "</script>" in a title can't end the tag.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Link href="/blog" className="font-mono text-xs tracking-[0.12em] text-muted-foreground uppercase hover:text-foreground">
        ← Blog
      </Link>
      <header className="mt-6 flex flex-col gap-4 border-b pb-8">
        <h1 className="text-[34px] leading-[1.12] sm:text-[44px]">{post.title}</h1>
        <p className="text-lg leading-[28px] text-text-secondary">{post.description}</p>
        <span className="font-mono text-xs text-muted-foreground">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          {post.updated && (
            <>
              {" "}
              · updated <time dateTime={post.updated}>{formatDate(post.updated)}</time>
            </>
          )}{" "}
          · {post.readingMinutes} min read
        </span>
      </header>

      <div className="mt-10">
        <LessonText>{post.body}</LessonText>
      </div>

      <aside className="mt-14 flex flex-col gap-4 border-2 border-foreground bg-bg-secondary p-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
          <span className="text-base font-medium">Put it into practice</span>
          <span className="text-sm text-text-secondary">Race another developer in a ranked 1v1, free.</span>
        </div>
        <Button variant="brand" asChild>
          <Link href="/sign-up">Start free</Link>
        </Button>
      </aside>
    </article>
  );
}
