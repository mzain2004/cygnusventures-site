import type { Metadata } from "next";
import Link from "next/link";
import { formatDate, getAllPosts } from "@/lib/blog";
import { BLOG_DESCRIPTION, BLOG_TITLE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Insights",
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
      <section aria-labelledby="blog-title" className="on-dark bg-obsidian text-ivory">
        <div className="container-site pb-14 pt-10 md:pb-20 md:pt-16">
          <h1 id="blog-title" className="type-display max-w-3xl">Security reviews, explained plainly</h1>
          <p className="type-lede mt-5 text-mist">{BLOG_DESCRIPTION}</p>
        </div>
      </section>

      <section aria-label="Articles" className="py-section">
        <div className="container-site">
          {posts.length === 0 ? (
            <p className="text-slate">New articles are on the way.</p>
          ) : (
            <ul className="grid grid-cols-[minmax(0,1fr)] gap-5 md:grid-cols-2">
              {posts.map((post, i) => (
                <li key={post.slug} className={i === 0 ? "md:col-span-2" : undefined}>
                  <Link href={`/blog/${post.slug}`} className="card card-interactive group grid h-full content-start gap-3 p-6 md:p-10">
                    <span className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate">
                      <time dateTime={post.date}>{formatDate(post.date)}</time>
                      <span>{post.readingMinutes} min read</span>
                      {post.draft && <span className="tag">Draft, not on the live site</span>}
                    </span>
                    <span className={`font-display font-semibold leading-tight ${i === 0 ? "text-[clamp(1.75rem,1.4rem+1.6vw,2.625rem)]" : "text-[1.75rem]"}`}>
                      {post.title}
                    </span>
                    <span className="max-w-2xl text-slate">{post.description}</span>
                    {post.tags.length > 0 && (
                      <span className="mt-1 flex flex-wrap gap-2">
                        {post.tags.map((tag) => (
                          <span key={tag} className="tag">
                            {tag}
                          </span>
                        ))}
                      </span>
                    )}
                    <span className="-mx-3 mt-1 justify-self-start rounded-control px-3 py-2 font-semibold text-gold-ink transition-colors group-hover:bg-gold-wash group-hover:text-gold-deep">Read the article</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}

          <p className="mt-10 flex flex-wrap items-center gap-x-4 text-sm text-slate">
            <span>Follow new articles:</span>
            <a href="/blog/rss.xml" className="link-wash">
              RSS feed
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
