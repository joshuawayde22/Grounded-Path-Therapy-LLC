import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { NewsletterSignup } from "@/components/newsletter-signup";
import { SectionHeading } from "@/components/section-heading";
import { formatPostDate, getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog on Relationships, Boundaries, and Patterns",
  description:
    "Articles on relationship patterns, boundaries, people-pleasing, and starting therapy—from Joshua Koch at Grounded Path Therapy, PLLC.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "Blog | Grounded Path Therapy, PLLC",
    description:
      "Writing on patterns, relationships, boundaries, and finding your own direction.",
    url: "/blog",
  },
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <>
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <SectionHeading
          eyebrow="Blog"
          title="Writing to help you feel seen—and curious about what’s next"
          description="These pieces are for the in-between moments: when something in a relationship, a pattern, or a season of life won’t leave you alone. Read what resonates, sit with it, and if you’d like company exploring it further, you’re welcome to reach out."
        />

        <div className="mt-14 space-y-0">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="border-t border-border/80 py-10 first:border-t-0 first:pt-0"
            >
              <Link
                href={`/blog/${post.slug}`}
                className="group grid gap-6 sm:grid-cols-[minmax(0,12rem)_1fr] sm:items-start lg:grid-cols-[minmax(0,14rem)_1fr] lg:gap-8"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-mist">
                  <Image
                    src={post.image}
                    alt={post.imageAlt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    sizes="(max-width: 640px) 100vw, 224px"
                  />
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-[0.16em] text-rose uppercase">
                    {formatPostDate(post.date)}
                  </p>
                  <h2 className="mt-3 max-w-3xl font-serif text-2xl text-forest transition-colors group-hover:text-primary sm:text-3xl">
                    {post.title}
                  </h2>
                  <p className="mt-4 max-w-2xl text-pretty leading-relaxed text-muted-foreground">
                    {post.excerpt}
                  </p>
                  <span className="mt-5 inline-flex text-sm font-semibold text-forest underline-offset-4 group-hover:underline">
                    Continue reading
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-8">
          <NewsletterSignup source="blog-index" />
        </div>
      </section>

      <CtaBand
        title="Recognizing yourself in one of these?"
        description="Reading can open a door. Therapy is a place to walk through it—with curiosity, honesty, and support as you practice responding differently."
      />
    </>
  );
}
