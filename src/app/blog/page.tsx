import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { formatDate, getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Practical articles on AI strategy, WhatsApp automation and building software for the UAE market, from the team at ZAIMAH Technologies.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <main id="main-content">
      <div className="container page-head">
        <p className="eyebrow">Blog</p>
        <h1 style={{ fontSize: "clamp(32px, 4.5vw, 48px)" }}>Insights on AI for UAE business</h1>
        <p>Practical articles on AI strategy, WhatsApp automation, and building software in the UAE market.</p>
      </div>

      <div className="container" style={{ paddingBottom: "var(--section-y)" }}>
        <ul className="blog-grid" role="list">
          {posts.map((post) => (
            <li key={post.slug} className="card card--hover blog-card">
              <span className="pill pill--indigo" style={{ alignSelf: "flex-start" }}>{post.category}</span>
              <h2><Link href={`/blog/${post.slug}`}>{post.title}</Link></h2>
              <p>{post.excerpt}</p>
              <div className="blog-card__meta">
                <time dateTime={post.date}>{formatDate(post.date)}</time>
                <span aria-hidden="true">·</span>
                <span>{post.readTime}</span>
              </div>
              <Link href={`/blog/${post.slug}`} className="link-arrow" aria-label={`Read: ${post.title}`}>
                Read article <ArrowRight size={15} />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
