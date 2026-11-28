import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { formatDate, getAllSlugs, getPostBySlug } from "@/lib/blog";
import { COMPANY, SITE_URL } from "@/lib/site";

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      url: `${SITE_URL}/blog/${post.slug}`,
      publishedTime: post.date,
      authors: [post.author],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: { "@type": "Person", name: post.author },
    publisher: { "@id": `${SITE_URL}/#organization` },
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
      { "@type": "ListItem", position: 3, name: post.title, item: `${SITE_URL}/blog/${post.slug}` },
    ],
  };

  return (
    <main id="main-content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <article className="container article">
        <Link href="/blog" className="link-arrow" style={{ marginBottom: 28 }}>
          <ArrowLeft size={15} /> All articles
        </Link>

        <header>
          <span className="pill pill--indigo">{post.category}</span>
          <h1 style={{ fontSize: "clamp(30px, 4.2vw, 44px)", marginTop: 16 }}>{post.title}</h1>
          <div className="article__meta">
            <span>By {post.author}</span>
            <span aria-hidden="true">·</span>
            <time dateTime={post.date}>{formatDate(post.date, "long")}</time>
            <span aria-hidden="true">·</span>
            <span>{post.readTime}</span>
          </div>
          <p className="article__lead">{post.excerpt}</p>
        </header>

        {/* Content is authored in-repo (src/lib/blog.ts), not user-supplied. */}
        <div className="prose" dangerouslySetInnerHTML={{ __html: post.contentHtml }} />

        <footer className="article__foot">
          <Link href="/blog" className="link-arrow"><ArrowLeft size={15} /> All articles</Link>
          <Link href="/#contact" className="btn btn--primary">
            Talk to {COMPANY.name.split(" ")[0]} about AI <ArrowRight className="icon" />
          </Link>
        </footer>
      </article>
    </main>
  );
}
