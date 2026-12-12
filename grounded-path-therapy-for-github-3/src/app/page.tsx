import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { PillarIcon } from "@/components/pillar-icon";
import { SectionHeading } from "@/components/section-heading";
import { formatPostDate, getAllPosts } from "@/lib/blog";
import { pillars, site } from "@/lib/site";

export default function HomePage() {
  const latestPosts = getAllPosts().slice(0, 3);

  return (
    <>
      <section className="relative isolate min-h-[calc(100vh-4rem)] overflow-hidden">
        <Image
          src="/images/hero-room-vista.jpg"
          alt="A calm seating corner looking out over misty mountains and water at golden hour"
          fill
          priority
          className="hero-kenburns object-cover object-[72%_center]"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#f6f3ee]/97 via-[#f6f3ee]/88 to-[#f6f3ee]/35 sm:via-[#f6f3ee]/72 sm:to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#f6f3ee]/70 via-transparent to-[#f6f3ee]/35 sm:from-[#f6f3ee]/20 sm:to-[#f6f3ee]/15" />

        <div className="relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl flex-col justify-center px-5 py-20 sm:px-8">
          <div className="max-w-xl space-y-7">
            <p className="reveal font-serif text-2xl text-forest sm:text-3xl">
              {site.name}
            </p>
            <h1 className="reveal reveal-delay-1 text-balance font-serif text-4xl leading-[1.12] text-forest sm:text-5xl lg:text-[3.35rem]">
              {site.tagline}
            </h1>
            <p className="reveal reveal-delay-2 max-w-md text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              {site.supporting}
            </p>
            <div className="reveal reveal-delay-3 flex flex-wrap items-center gap-3">
              <Link
                href="/contact"
                className="inline-flex h-12 items-center rounded-md bg-primary px-6 text-base font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                {site.consultationCta}
              </Link>
              <Link
                href="/approach"
                className="inline-flex h-12 items-center rounded-md border border-forest/20 bg-background/70 px-5 text-base font-medium text-forest backdrop-blur-sm transition-colors hover:border-forest/35 hover:bg-background/90"
              >
                How I work
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        <SectionHeading
          eyebrow="What we work toward"
          title="A space to feel, understand, and move forward"
          description="Therapy here is curious rather than clinical—helping you understand where your responses come from, and whether they still serve the life you want."
        />

        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar) => (
            <div key={pillar.title} className="space-y-4">
              <div
                className={`flex size-14 items-center justify-center rounded-full text-white ${pillar.color}`}
              >
                <PillarIcon name={pillar.icon} className="size-6" />
              </div>
              <h3 className="font-serif text-xl text-forest">{pillar.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-card/60">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:gap-16">
          <div className="relative aspect-[4/5] overflow-hidden sm:aspect-[5/4] lg:aspect-[4/5]">
            <Image
              src="/images/path.jpg"
              alt="A quiet path through a sunlit forest"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div className="space-y-6">
            <SectionHeading
              eyebrow="Who it’s for"
              title="For people who feel stuck in patterns they can’t seem to change"
              description="Some clients arrive already able to name what’s happening. Others mostly feel the stuckness. Either way, we slow down enough to see the pattern clearly—and practice responding differently when it shows up again."
            />
            <ul className="space-y-3 text-muted-foreground">
              {[
                "Individuals navigating anxiety, identity, disconnection, or personal growth",
                "Couples wanting clearer communication without losing themselves",
                "Families working through conflict, distance, or changing roles",
                "Anyone ready to trade reactivity for steadier, more intentional choices",
              ].map((item) => (
                <li key={item} className="flex gap-3 leading-relaxed">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-rose" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/services"
              className="inline-flex text-sm font-semibold text-forest underline-offset-4 hover:underline"
            >
              Explore services
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div className="relative mx-auto aspect-square w-full max-w-md overflow-hidden bg-[#aca5a1] lg:mx-0">
            <Image
              src="/images/josh-headshot-square.jpg"
              alt="Joshua Koch, LMFTA, Certified Life Coach"
              fill
              className="object-cover object-[center_20%]"
              sizes="(max-width: 1024px) 80vw, 360px"
            />
          </div>
          <div className="space-y-6">
            <SectionHeading
              eyebrow="Meet Josh"
              title="Grounded, honest, and relational"
              description="I’m Joshua Koch, a Licensed Marriage and Family Therapist Associate and Certified Life Coach. My work is relational and insight-oriented—shaped by over two decades of military service supporting people through high-pressure moments."
            />
            <p className="text-pretty leading-relaxed text-muted-foreground">
              I don’t believe therapy is about fixing people. It’s about increasing awareness,
              understanding patterns more clearly, building stronger relationships, and living
              more intentionally—while staying connected to yourself and others.
            </p>
            <Link
              href="/about"
              className="inline-flex h-11 items-center rounded-md border border-border bg-card px-5 text-sm font-medium text-forest transition-colors hover:bg-mist"
            >
              More about Josh
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-card/60">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="From the blog"
              title="Start with a piece that meets you where you are"
              description="Short reads on patterns, relationships, and the quiet work of finding your own direction."
            />
            <Link
              href="/blog"
              className="shrink-0 text-sm font-semibold text-forest underline-offset-4 hover:underline"
            >
              View all posts
            </Link>
          </div>

          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {latestPosts.map((post) => (
              <article key={post.slug}>
                <Link href={`/blog/${post.slug}`} className="group block">
                  <div className="relative aspect-[4/3] overflow-hidden bg-mist">
                    <Image
                      src={post.image}
                      alt={post.imageAlt}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <p className="mt-5 text-xs font-semibold tracking-[0.14em] text-muted-foreground uppercase">
                    {formatPostDate(post.date)}
                  </p>
                  <h3 className="mt-3 font-serif text-xl text-forest transition-colors group-hover:text-primary">
                    {post.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {post.excerpt}
                  </p>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
