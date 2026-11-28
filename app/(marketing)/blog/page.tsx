import type { Metadata } from "next";

import { WindowCard, type WinColor } from "@/components/ui/window-card";
import { formatDate, getPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Guides to coding interviews, algorithms and competitive programming, and how 1v1 races and Territory work.",
  alternates: { canonical: "/blog" },
  openGraph: { type: "website", url: "/blog", title: "Blog" },
};

const COLORS: WinColor[] = ["pink", "green", "yellow", "orange", "purple", "blue"];

// Built at deploy time from content/blog (lib/blog.ts).
export default function BlogIndex() {
  const posts = getPosts();
  return (
    <div className="mx-auto w-full max-w-[84rem] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <header className="flex max-w-2xl flex-col gap-3">
        <span className="font-mono text-xs font-medium tracking-[0.12em] text-muted-foreground uppercase">Blog</span>
        <h1 className="text-[36px] leading-[1.1] sm:text-5xl">Get better at solving problems</h1>
        <p className="text-base leading-[25px] text-text-secondary">
          Guides to algorithms, coding interviews and competitive programming, and how our game modes work.
        </p>
      </header>

      {posts.length === 0 ? (
        <p className="mt-12 text-[13px] text-muted-foreground">No posts yet.</p>
      ) : (
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, i) => (
            <li key={post.slug} className="flex">
              <WindowCard
                file={`${post.slug}.md`}
                color={COLORS[i % COLORS.length]}
                href={`/blog/${post.slug}`}
                className="grow"
                bodyClassName="gap-3 p-6"
              >
                <span className="font-mono text-xs text-muted-foreground">
                  <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readingMinutes} min read
                </span>
                <h2 className="text-lg leading-6 font-medium">{post.title}</h2>
                <p className="text-sm leading-[21px] text-text-secondary">{post.description}</p>
                {post.tags.length > 0 && (
                  <span className="mt-auto flex flex-wrap gap-1.5 pt-2">
                    {post.tags.map((tag) => (
                      <span key={tag} className="rounded-sm bg-bg-secondary px-2 py-0.5 font-mono text-[11px] text-text-secondary">
                        {tag}
                      </span>
                    ))}
                  </span>
                )}
              </WindowCard>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
