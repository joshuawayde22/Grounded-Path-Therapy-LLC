import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand } from "@/components/cta-band";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "How Therapy Works Here",
  description:
    "An insight-oriented, relational approach to individual, couples, and family therapy—focused on patterns, relationships, and finding your own direction.",
  alternates: { canonical: "/approach" },
  openGraph: {
    title: "How Therapy Works Here | Grounded Path Therapy, PLLC",
    description:
      "Understanding how you respond, why those responses developed, and practicing new ways of staying connected.",
    url: "/approach",
  },
};

const themes = [
  {
    title: "Understanding the past without being controlled by it",
    body: "We explore family-of-origin experiences, attachment patterns, learned roles, and the emotional environments that shaped you—so history can inform you without running the show.",
  },
  {
    title: "Differentiation of self",
    body: "A central thread in the work is learning to distinguish your own thoughts, feelings, needs, and values from the expectations and emotional reactions of others—while remaining connected.",
  },
  {
    title: "Recognizing relational patterns",
    body: "Every relationship has its own rhythm. Together we pay attention to the moves that tend to show up for you under stress—whatever form they take—and how familiar roles or reactions can quietly get recreated over time.",
  },
  {
    title: "Curiosity rather than judgment",
    body: "Questions invite examination, not blame. Personal responsibility grows more easily in a space that stays honest and nonjudgmental.",
  },
  {
    title: "Turning awareness into meaningful change",
    body: "Insight matters—and so does practice. We work with communication, boundaries, emotional regulation, and values clarification so new responses can take root in real life.",
  },
];

export default function ApproachPage() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <SectionHeading
          eyebrow="Approach"
          title="Patterns, relationships, and your own direction"
          description="Therapy here isn’t about fixing you or forcing a quick change. It’s a place to get curious together—about how you tend to respond under stress, where those responses came from, and whether they’re still helping you build the life and relationships you want. From there, we practice new ways of staying connected to yourself and to the people who matter, especially when things get hard."
        />
      </section>

      <section className="relative isolate min-h-[42vh] overflow-hidden sm:min-h-[52vh]">
        <Image
          src="/images/hero-room-vista.jpg"
          alt="Warm interior looking out toward distant mountains"
          fill
          className="object-cover object-center"
          sizes="100vw"
          priority
        />
        <div className="absolute inset-0 bg-forest/35" />
        <div className="relative mx-auto flex min-h-[42vh] max-w-6xl items-end px-5 py-12 sm:min-h-[52vh] sm:px-8">
          <p className="max-w-2xl font-serif text-2xl leading-snug text-primary-foreground sm:text-3xl">
            Understanding where we come from. Recognizing what has shaped us.
            Discovering the freedom to grow in our own direction—while remaining
            connected to others.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="space-y-4 lg:sticky lg:top-24 lg:self-start">
            <h2 className="font-serif text-3xl text-forest sm:text-4xl">
              Five threads that shape the work
            </h2>
            <p className="leading-relaxed text-muted-foreground">
              The goal isn’t only to feel better in the moment. It’s to understand your
              patterns clearly enough that you can choose differently—especially when life
              gets intense.
            </p>
          </div>

          <div className="space-y-10">
            {themes.map((theme, index) => (
              <article key={theme.title} className="border-t border-border/80 pt-8">
                <p className="mb-3 text-xs font-semibold tracking-[0.16em] text-rose uppercase">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="font-serif text-2xl text-forest">{theme.title}</h3>
                <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">
                  {theme.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Curious whether this approach fits?"
        description="A consultation is a chance to ask questions, share what’s going on, and get a feel for how we might work together."
      />
    </>
  );
}
