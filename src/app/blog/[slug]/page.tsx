import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { posts } from "@/data/posts";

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
    title: `${post.title} | ApplyForLife Blog`,
    description: post.excerpt,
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
          {post.content.map((paragraph, i) => {
            // Simple markdown-like rendering for bold
            const html = paragraph
              .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
            return (
              <p
                key={i}
                className="text-charcoal/80 text-lg leading-relaxed mb-6"
                dangerouslySetInnerHTML={{ __html: html }}
              />
            );
          })}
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
              Seth is here to help. Free quotes, no obligation, real advice.
            </p>
            <Link href="/contact" className="btn btn-primary">
              Get Your Free Quote
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}