import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand } from "@/components/cta-band";
import { SectionHeading } from "@/components/section-heading";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Joshua Koch, LMFTA",
  description:
    "Meet Joshua Koch, LMFTA and Certified Life Coach—relational therapy for individuals, couples, and families, informed by systems thinking and decades of leadership experience.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Joshua Koch, LMFTA | Grounded Path Therapy, PLLC",
    description:
      "A calm, nonjudgmental space focused on meaningful and lasting change.",
    url: "/about",
  },
};

export default function AboutPage() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <SectionHeading
          eyebrow="About"
          title={`${site.clinician}, ${site.credential}`}
          description="A calm, nonjudgmental space focused on meaningful and lasting change—helping you understand the patterns shaping your life while building healthier ways of relating to yourself and others."
        />
      </section>

      <section className="mx-auto grid max-w-6xl gap-12 px-5 pb-20 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <figure className="space-y-4">
          <div className="relative aspect-[4/5] overflow-hidden bg-[#aca5a1]">
            <Image
              src="/images/josh-headshot.jpg"
              alt="Joshua Koch, Licensed Marriage and Family Therapist Associate and Certified Life Coach"
              fill
              className="object-cover object-[center_18%]"
              sizes="(max-width: 1024px) 100vw, 40vw"
              priority
            />
          </div>
          <figcaption className="space-y-1 px-1">
            <p className="font-serif text-xl text-forest">Stay grounded. Grow forward.</p>
            <p className="text-sm text-muted-foreground">
              {site.clinician}, {site.credential}
            </p>
          </figcaption>
        </figure>

        <div className="space-y-8 text-base leading-relaxed text-muted-foreground">
          <p>
            Seeking therapy can feel uncomfortable, uncertain, or even overwhelming. My goal
            is to create a space where you can show up honestly—without feeling judged,
            pressured, or forced to fit someone else’s idea of who you should be.
          </p>
          <p>
            I work with individuals, couples, and families navigating anxiety, relationships,
            identity, life transitions, emotional disconnection, stress, communication
            difficulties, family dynamics, and personal growth. Some people arrive already
            able to name their patterns; others feel stuck without a clear map yet. Either
            way, we work to understand what’s happening, where it comes from, and how to
            respond differently.
          </p>
          <p>
            My approach is grounded, collaborative, and direct while remaining compassionate.
            Meaningful change happens not only through insight, but through learning how to
            stay connected to yourself and others during stress, conflict, uncertainty, and
            emotional intensity.
          </p>
          <p>
            The work pays close attention to how relationships, family dynamics, emotional
            patterns, and life experiences shape the way we think, feel, and respond today.
            Rather than focusing only on symptoms, we explore the larger systems contributing
            to distress while building practical tools for regulation, communication,
            boundaries, self-awareness, and healthier relationships.
          </p>
          <p>
            Before entering the therapy field, I spent over two decades serving in the
            military, working extensively in leadership, mentorship, training, and supporting
            people through high-pressure environments. Those experiences shaped my ability to
            stay calm and present in difficult moments—and reinforced the importance of
            authenticity, trust, accountability, and human connection.
          </p>
          <p>
            As someone who served as a gay service member before it was widely accepted to do
            so openly, I also understand what it can feel like to navigate identity, belonging,
            self-protection, and the tension between who we are internally and how we present
            externally.
          </p>
          <p className="font-medium text-forest">
            I do not believe therapy is about “fixing” people. I believe it is about increasing
            awareness, understanding patterns more clearly, building stronger relationships,
            and helping people live more intentionally and authentically.
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
