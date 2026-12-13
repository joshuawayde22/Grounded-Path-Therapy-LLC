import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { SectionHeading } from "@/components/section-heading";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Resources and Workbook",
  description:
    "Self-guided tools from Grounded Path Therapy, PLLC, including the Identity & Career Exploration Workbook.",
  alternates: { canonical: "/resources" },
  openGraph: {
    title: "Resources | Grounded Path Therapy, PLLC",
    description:
      "Structured reflection tools to use before or alongside therapy.",
    url: "/resources",
  },
};

export default function ResourcesPage() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <SectionHeading
          eyebrow="Resources"
          title="Tools for clarity outside the therapy room"
          description="Sometimes you want structured reflection before—or alongside—therapy. These resources are designed to help you understand yourself well enough to move forward with more confidence."
        />

        <article className="mt-14 max-w-3xl border-t border-border pt-10">
          <p className="text-xs font-semibold tracking-[0.16em] text-gold uppercase">
            Self-help workbook · $60
          </p>
          <h2 className="mt-3 font-serif text-3xl text-forest sm:text-4xl">
            Identity & Career Exploration Workbook
          </h2>
          <p className="mt-5 text-pretty leading-relaxed text-muted-foreground">
            Feeling stuck, uncertain about your future, or overwhelmed by career decisions?
            This workbook helps you gain clarity by exploring the most important factor in any
            career decision: yourself.
          </p>

          <div className="mt-8 grid gap-8 sm:grid-cols-2">
            <div>
              <h3 className="font-serif text-xl text-forest">You’ll explore</h3>
              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted-foreground">
                {[
                  "Core values and priorities",
                  "Strengths, skills, and natural abilities",
                  "Interests and sources of motivation",
                  "Energy-draining vs. energizing activities",
                  "Identity beyond expectations and roles",
                  "Ideal lifestyle and future vision",
                  "Career themes that fit who you are",
                ].map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-sage" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
              <p>
                Rather than matching you to a single job title, the workbook helps you uncover
                the patterns connecting your values, strengths, interests, and life goals—so
                you can choose environments and roles that feel authentic.
              </p>
              <p>
                Perfect for students, young adults, career changers, or anyone feeling lost,
                burned out, or unsure what’s next.
              </p>
              <a
                href={`mailto:${site.email}?subject=${encodeURIComponent("Identity & Career Exploration Workbook")}`}
                className="inline-flex h-11 items-center rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Inquire about the workbook
              </a>
              <p className="text-xs">
                Prefer therapy instead?{" "}
                <Link href="/contact" className="font-medium text-forest underline-offset-2 hover:underline">
                  Start with a consultation
                </Link>
                .
              </p>
            </div>
          </div>
        </article>
      </section>

      <CtaBand
        title="Looking for something more personal?"
        description="Workbooks can spark clarity. Therapy helps you practice new patterns in the relationships and moments that matter most."
      />
    </>
  );
}
