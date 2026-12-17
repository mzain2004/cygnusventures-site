import type { Metadata } from "next";
import Link from "next/link";
import { formatDate, getAllPosts } from "@/lib/blog";
import { BLOG_DESCRIPTION, BLOG_TITLE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Blog",
  description: BLOG_DESCRIPTION,
  alternates: {
    canonical: "/blog",
    types: { "application/rss+xml": [{ url: "/blog/rss.xml", title: BLOG_TITLE }] },
  },
  openGraph: {
    title: BLOG_TITLE,
    description: BLOG_DESCRIPTION,
    url: "/blog",
    siteName: "Cygnus Ventures",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: BLOG_TITLE, description: BLOG_DESCRIPTION },
};

export default function BlogIndex() {
  const posts = getAllPosts();

  return (
    <>
      <section className="relative isolate overflow-hidden bg-brand-bg-warm border-b border-brand-border/60">
        <div className="pointer-events-none absolute left-1/2 top-0 h-[360px] w-[360px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(243,232,255,0.7),rgba(255,255,255,0)_70%)] blur-3xl" />
        <div className="mx-auto w-full max-w-3xl px-4 pb-14 pt-20 sm:px-6 text-center relative z-10">
          <p className="text-xs font-extrabold uppercase tracking-[0.26em] text-brand-purple">Blog</p>
          <h1 className="mt-5 font-[var(--font-syne)] text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            Security, explained plainly
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-brand-muted">{BLOG_DESCRIPTION}</p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-3xl px-4 py-16 sm:px-6">
        {posts.length === 0 ? (
          <p className="text-center text-brand-muted">New posts are on the way. Check back soon.</p>
        ) : (
          <ul className="space-y-6">
            {posts.map((post) => (
              <li key={post.slug}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group block bg-white border border-brand-border rounded-2xl p-7 hover:border-brand-purple/40 hover:shadow-[0_10px_30px_0_rgba(124,58,237,0.04)] transition-all duration-300"
                >
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-brand-muted">
                    <time dateTime={post.date}>{formatDate(post.date)}</time>
                    <span aria-hidden="true">·</span>
                    <span>{post.readingMinutes} min read</span>
                    {post.draft && (
                      <span className="rounded-full bg-amber-100 text-amber-800 px-2 py-0.5 font-semibold">Draft, not on the live site</span>
                    )}
                  </div>
                  <h2 className="mt-3 text-xl font-bold tracking-tight group-hover:text-brand-purple transition-colors">
                    {post.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-brand-muted">{post.description}</p>
                  {post.tags.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {post.tags.map((tag) => (
                        <span key={tag} className="rounded-full bg-brand-purple-surface text-brand-purple px-3 py-1 text-[11px] font-semibold">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                  <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brand-purple">
                    Read post <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}

        <p className="mt-12 text-center text-xs text-brand-muted">
          Follow along with the <a href="/blog/rss.xml" className="text-brand-purple hover:underline">RSS feed</a>.
        </p>
      </section>
    </>
  );
}
