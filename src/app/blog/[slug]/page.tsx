import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { posts } from "@/data/posts";
import JsonLd from "@/components/JsonLd";
import InlineEmailCapture from "@/components/InlineEmailCapture";

// Renders post content. Each string in the array is one block:
//   "## Heading"   -> h2
//   "### Heading"  -> h3
//   "- item"       -> bulleted list (consecutive lines group into one <ul>)
//   anything else  -> paragraph
// Inline **bold** and raw <a href> HTML are preserved.
function renderPostContent(content: string[]) {
  const bold = (s: string) => s.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
  const nodes: React.ReactNode[] = [];
  let list: string[] = [];
  const flush = (key: string) => {
    if (list.length === 0) return;
    nodes.push(
      <ul
        key={key}
        className="list-disc pl-6 mb-6 space-y-2 text-charcoal/80 text-lg leading-relaxed"
      >
        {list.map((item, j) => (
          <li key={j} dangerouslySetInnerHTML={{ __html: bold(item) }} />
        ))}
      </ul>
    );
    list = [];
  };

  content.forEach((block, i) => {
    if (block.startsWith("- ")) {
      list.push(block.slice(2));
      return;
    }
    flush(`list-${i}`);
    if (block.startsWith("### ")) {
      nodes.push(
        <h3
          key={i}
          className="heading-serif text-xl md:text-2xl text-navy mt-8 mb-3"
          dangerouslySetInnerHTML={{ __html: bold(block.slice(4)) }}
        />
      );
    } else if (block.startsWith("## ")) {
      nodes.push(
        <h2
          key={i}
          className="heading-serif text-2xl md:text-3xl text-navy mt-10 mb-4"
          dangerouslySetInnerHTML={{ __html: bold(block.slice(3)) }}
        />
      );
    } else {
      nodes.push(
        <p
          key={i}
          className="text-charcoal/80 text-lg leading-relaxed mb-6"
          dangerouslySetInnerHTML={{ __html: bold(block) }}
        />
      );
    }
  });

  flush("list-end");
  return nodes;
}

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    alternates: { canonical: post.canonicalOverride ?? `/blog/${slug}` },
    title: post.metaTitle ?? `${post.title} | ApplyForLife Blog`,
    description: post.metaDescription ?? post.excerpt,
    openGraph: {
      title: post.metaTitle ?? post.title,
      description: post.metaDescription ?? post.excerpt,
      type: "article",
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <>
      {/* Hero */}
      <section className="bg-navy text-white py-20 md:py-24">
        <div className="container-main max-w-3xl animate-fade-in-up">
          <Link
            href="/blog"
            className="text-gold/80 hover:text-gold text-sm transition-colors mb-4 inline-block"
          >
            &larr; Back to Blog
          </Link>
          <h1 className="heading-serif text-3xl md:text-4xl lg:text-5xl leading-tight mb-4">
            {post.title}
          </h1>
          <div className="flex items-center gap-3 text-white/60 text-sm">
            <time>{post.date}</time>
            <span>&bull;</span>
            <span>{post.author}</span>
          </div>
        </div>
      </section>

      {/* Content */}
      <article className="bg-white py-20 md:py-24">
        <div className="container-main max-w-3xl prose prose-lg prose-navy">
          {renderPostContent(post.content)}
        </div>

        {/* Tags & CTA */}
        <div className="container-main max-w-3xl mt-12 pt-8 border-t border-navy/10">
          <div className="flex flex-wrap gap-2 mb-8">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="text-sm bg-sage/10 text-sage px-3 py-1 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="bg-cream rounded-xl p-8 text-center">
            <h3 className="heading-serif text-2xl text-navy mb-3">
              Have questions about your coverage?
            </h3>
            <p className="text-charcoal/70 mb-6">
              Our licensed team is here to help. Free quotes, no obligation, real advice.
            </p>
            <InlineEmailCapture />
            <p className="text-sm text-charcoal/50 mt-4">
              Prefer to compare now?{" "}
              <a href="/get-a-quote?utm_source=blog&utm_medium=site-link" className="text-navy font-semibold underline hover:text-gold">
                Get your free quote
              </a>
            </p>
          </div>
        </div>
      </article>

      {/* Structured data: Article */}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: post.title,
          description: post.excerpt,
          datePublished: new Date(post.date).toISOString(),
          author: {
            "@type": "Organization",
            name: "The ApplyForLife Team",
          },
          publisher: {
            "@id": "https://www.applyforlife.com/#organization",
          },
          mainEntityOfPage: {
            "@type": "WebPage",
            "@id": `https://www.applyforlife.com/blog/${post.slug}`,
          },
        }}
      />

      {/* Structured data: FAQ, only for posts that carry an explicit faqs array */}
      {post.faqs && post.faqs.length > 0 && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: post.faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }}
        />
      )}
    </>
  );
}