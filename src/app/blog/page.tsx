import Link from "next/link";
import type { Metadata } from "next";
import { posts as allPosts } from "@/data/posts";

export const metadata: Metadata = {
  alternates: { canonical: "/blog" },
  title: "Blog | ApplyForLife",
  description:
    "Life insurance tips, advice, and insights from the ApplyForLife licensed team. Learn about term life, whole life, disability, LTC, and more.",
};

// `hidden` posts are de-listed here (they stay live at their URL) so this site and
// sjlagency.com do not compete for the same query. See the slug split in
// references/ in the dual-site-blog-publishing skill.
const posts = allPosts.filter((p) => !p.hidden).sort(
  (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
);

export default function BlogPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-navy text-white py-20 md:py-28">
        <div className="container-main text-center animate-fade-in-up">
          <h1 className="heading-serif text-3xl md:text-5xl lg:text-6xl leading-tight mb-6">
            Insurance Insights
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto">
            Real talk about life insurance, financial protection, and planning for the future, straight from our licensed insurance professionals.
          </p>
        </div>
      </section>

      {/* Posts */}
      <section className="bg-cream py-20 md:py-24">
        <div className="container-main max-w-4xl">
          {posts.length === 0 && (
            <p className="text-center text-charcoal/60 text-lg">No posts yet. Check back soon!</p>
          )}
          <div className="space-y-8">
            {posts.map((post, i) => (
              <article
                key={post.slug}
                className="bg-white rounded-xl p-8 shadow-sm border border-navy/5 hover:shadow-md transition-shadow animate-fade-in-up"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="flex items-center gap-3 text-sm text-charcoal/50 mb-3">
                  <time>{post.date}</time>
                  <span>&bull;</span>
                  <span>{post.author}</span>
                </div>
                <h2 className="heading-serif text-2xl md:text-3xl text-navy mb-3">
                  <Link href={`/blog/${post.slug}`} className="hover:text-gold transition-colors">
                    {post.title}
                  </Link>
                </h2>
                <p className="text-charcoal/70 leading-relaxed mb-4">{post.excerpt}</p>
                <div className="flex items-center justify-between">
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs bg-sage/10 text-sage px-3 py-1 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-sm font-semibold text-navy hover:text-gold transition-colors"
                  >
                    Read More &rarr;
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}