import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/cta-band";
import { NewsletterSignup } from "@/components/newsletter-signup";
import { JsonLd } from "@/components/json-ld";
import {
  formatPostDate,
  getAllPosts,
  getPostBySlug,
} from "@/lib/blog";
import { blogPostJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Blog" };

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: `/blog/${post.slug}`,
      type: "article",
      publishedTime: post.date,
      authors: [site.clinician],
      images: [
        {
          url: post.image,
          alt: post.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [post.image],
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const posts = getAllPosts();
  const index = posts.findIndex((item) => item.slug === post.slug);
  const previous = posts[index + 1];
  const next = posts[index - 1];

  return (
    <>
      <JsonLd data={blogPostJsonLd(post)} />
      <article className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-20">
        <p className="text-xs font-semibold tracking-[0.16em] text-rose uppercase">
          <Link href="/blog" className="hover:text-forest">
            Blog
          </Link>
          <span className="mx-2 text-border">/</span>
          {formatPostDate(post.date)}
        </p>

        <h1 className="mt-4 text-balance font-serif text-4xl leading-tight text-forest sm:text-5xl">
          {post.title}
        </h1>

        <p className="mt-5 text-sm text-muted-foreground">
          Written by {site.clinician}
        </p>

        <div className="relative mt-8 aspect-[16/9] overflow-hidden bg-mist">
          <Image
            src={post.image}
            alt={post.imageAlt}
            fill
            priority
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 768px"
          />
        </div>

        <p className="mt-8 border-l-2 border-rose/70 pl-5 text-pretty text-lg leading-relaxed text-forest/90">
          {post.excerpt}
        </p>

        <div className="mt-10 space-y-6 text-base leading-relaxed text-muted-foreground sm:text-[1.05rem] sm:leading-8">
          {post.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 48)}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-14 space-y-4 border-t border-border/80 pt-10">
          <p className="font-serif text-2xl text-forest">
            If this stirred something, you don’t have to sit with it alone.
          </p>
          <p className="max-w-xl leading-relaxed text-muted-foreground">
            A consultation is a low-pressure way to talk about what’s coming up and whether
            therapy together might be a good fit.
          </p>
          <Link
            href="/contact"
            className="inline-flex h-11 items-center rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {site.consultationCta}
          </Link>
        </div>

        <div className="mt-14">
          <NewsletterSignup source={`blog:${post.slug}`} />
        </div>

        <nav
          className="mt-16 flex flex-col gap-6 border-t border-border/80 pt-8 sm:flex-row sm:justify-between"
          aria-label="Nearby posts"
        >
          {previous ? (
            <Link href={`/blog/${previous.slug}`} className="group max-w-sm">
              <p className="text-xs font-semibold tracking-[0.14em] text-muted-foreground uppercase">
                Earlier
              </p>
              <p className="mt-2 font-serif text-lg text-forest transition-colors group-hover:text-primary">
                {previous.title}
              </p>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              href={`/blog/${next.slug}`}
              className="group max-w-sm sm:text-right"
            >
              <p className="text-xs font-semibold tracking-[0.14em] text-muted-foreground uppercase">
                Newer
              </p>
              <p className="mt-2 font-serif text-lg text-forest transition-colors group-hover:text-primary">
                {next.title}
              </p>
            </Link>
          ) : null}
        </nav>
      </article>

      <CtaBand />
    </>
  );
}
