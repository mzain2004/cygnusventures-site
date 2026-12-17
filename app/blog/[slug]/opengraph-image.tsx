import { ImageResponse } from "next/og";
import { getAllPosts, getPost } from "@/lib/blog";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Cygnus Ventures blog post";

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  const title = post?.title ?? "Cygnus Ventures Blog";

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
          background: "linear-gradient(135deg, #FFFEFB 0%, #F3E8FF 100%)",
          color: "#201827",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 26, fontWeight: 700, letterSpacing: 6, color: "#7C3AED" }}>
          CYGNUS VENTURES · BLOG
        </div>
        <div style={{ display: "flex", fontSize: title.length > 70 ? 56 : 68, fontWeight: 800, lineHeight: 1.1 }}>
          {title}
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#6F6878" }}>cygnusventures.dev/blog</div>
      </div>
    ),
    size,
  );
}
