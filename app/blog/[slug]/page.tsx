import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDate, getAllPosts, getPost } from "@/lib/blog";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.description,
    authors: [{ name: post.author }],
    keywords: post.tags,
    alternates: { canonical: `/blog/${post.slug}` },
    robots: post.draft ? { index: false, follow: false } : undefined,
    openGraph: {
      title: post.title,
      description: post.description,
      url: `/blog/${post.slug}`,
      siteName: SITE_NAME,
      type: "article",
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      authors: [post.author],
      tags: post.tags,
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.description },
  };
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    author: { "@type": "Person", name: post.author },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      logo: { "@type": "ImageObject", url: `${SITE_URL}/logo.png` },
    },
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
    image: `${SITE_URL}/blog/${post.slug}/opengraph-image`,
    keywords: post.tags.join(", "),
  };

  return (
    <article className="mx-auto w-full max-w-3xl px-4 pb-20 pt-14 sm:px-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <Link href="/blog" className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-brand-muted hover:text-brand-purple transition-colors">
        <span aria-hidden="true">←</span> All posts
      </Link>

      {post.draft && (
        <p className="mt-6 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          This post is a draft. It shows on preview links only and stays off the live site until it is marked ready.
        </p>
      )}

      <header className="mt-8 border-b border-brand-border pb-8">
        {post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span key={tag} className="rounded-full bg-brand-purple-surface text-brand-purple px-3 py-1 text-[11px] font-semibold">
                {tag}
              </span>
            ))}
          </div>
        )}
        <h1 className="mt-5 font-[var(--font-syne)] text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
          {post.title}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-brand-muted">{post.description}</p>
        <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-brand-muted">
          <span className="font-semibold text-brand-text">{post.author}</span>
          <span aria-hidden="true">·</span>
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span aria-hidden="true">·</span>
          <span>{post.readingMinutes} min read</span>
        </div>
      </header>

      <div className="post-content mt-10" dangerouslySetInnerHTML={{ __html: post.html }} />

      <aside className="mt-16 rounded-3xl border border-brand-border bg-white p-8 text-center shadow-[0_15px_30px_0_rgba(32,24,39,0.02)]">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-purple">Need a hand?</p>
        <h2 className="mt-3 font-[var(--font-syne)] text-2xl font-extrabold tracking-tight">Want us to check your setup?</h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-brand-muted">
          Cygnus Ventures builds and secures websites and tools for teams that handle sensitive data.
        </p>
        <Link
          href="/#contact"
          className="mt-6 inline-flex items-center justify-center rounded-full bg-brand-dark-cta text-white px-7 py-3 text-sm font-semibold tracking-wide hover:bg-brand-purple transition-all duration-200 shadow-md"
        >
          Book an Intro
        </Link>
      </aside>
    </article>
  );
}
