import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";
import { getAllPosts, getPost } from "@/lib/blog";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
// Only posts that are visible in this environment get an image; drafts 404 on production.
export const dynamicParams = false;
export const alt = "Cygnus Ventures blog post";

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const title = post.title;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background: "#0B0B0B",
          color: "#F7F3EA",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 26, fontWeight: 700, letterSpacing: 6, color: "#B29255" }}>
          CYGNUS VENTURES BLOG
        </div>
        <div style={{ display: "flex", fontSize: title.length > 70 ? 56 : 68, fontWeight: 600, lineHeight: 1.1 }}>
          {title}
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#B6B0A6" }}>cygnusventures.dev/blog</div>
      </div>
    ),
    size,
  );
}
