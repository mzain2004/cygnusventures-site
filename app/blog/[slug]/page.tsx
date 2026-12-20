import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDate, getAllPosts, getPost } from "@/lib/blog";
import { BOOKING_URL, REVIEW_MAILTO, SITE_NAME, SITE_URL } from "@/lib/site";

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
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <header className="on-dark bg-obsidian text-ivory">
        <div className="container-site max-w-4xl! pb-12 pt-8 md:pb-16 md:pt-12">
          <Link href="/blog" className="inline-flex min-h-11 items-center text-sm font-semibold text-gold-pale underline-offset-4 hover:text-ivory hover:underline">
            All articles
          </Link>
          {post.draft && (
            <p className="mt-4 rounded-ui-sm border border-line-dark-strong bg-obsidian-raised px-4 py-3 text-sm text-gold-pale">
              This article is a draft. It shows on preview links only and stays off the live site until it is approved.
            </p>
          )}
          <h1 className="type-display mt-6 text-[clamp(2.25rem,1.6rem+2.8vw,3.75rem)]!">{post.title}</h1>
          <p className="type-lede mt-5 text-mist">{post.description}</p>
          <p className="mt-6 flex flex-wrap gap-x-4 gap-y-1 text-sm text-mist">
            <span className="font-semibold text-ivory">{post.author}</span>
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span>{post.readingMinutes} min read</span>
          </p>
        </div>
      </header>

      <div className="container-site max-w-3xl! py-section">
        {post.tags.length > 0 && (
          <p className="mb-8 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span key={tag} className="tag">
                {tag}
              </span>
            ))}
          </p>
        )}
        <div className="post-content" dangerouslySetInnerHTML={{ __html: post.html }} />

        <aside aria-labelledby="post-cta-title" className="panel on-dark mt-16 grid grid-cols-[minmax(0,1fr)] gap-4 p-6 md:p-10">
          <h2 id="post-cta-title" className="type-h2 text-[clamp(1.75rem,1.4rem+1.4vw,2.375rem)]!">
            Preparing for a buyer&apos;s security review?
          </h2>
          <p className="text-mist">
            Cygnus Ventures helps B2B SaaS teams find and fix what an enterprise buyer&apos;s security team will check, and prepare the answers they ask for.
          </p>
          <div className="mt-2 flex flex-wrap gap-3">
            <a href={REVIEW_MAILTO} className="btn btn-gold">
              Request a free review
            </a>
            <a href={BOOKING_URL} target="_blank" rel="noreferrer" className="btn btn-outline-dark">
              Book a consultation
            </a>
          </div>
        </aside>
      </div>
    </article>
  );
}
