import type { Metadata } from "next";
import { CtaBand } from "@/components/cta-band";
import { SectionHeading } from "@/components/section-heading";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Individual, Couples, and Family Therapy",
  description:
    "Therapy for individuals, couples, and families with Joshua Koch, LMFTA. $25 consultation; $160 individual and family sessions.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Therapy Services | Grounded Path Therapy, PLLC",
    description:
      "Individual, couples, and family therapy focused on patterns, connection, and lasting change.",
    url: "/services",
  },
};

const services = [
  {
    title: "Individual therapy",
    body: "For anxiety, identity questions, emotional disconnection, life transitions, and the patterns that keep you stuck—even when you already “know better.”",
  },
  {
    title: "Couples therapy",
    body: "For partners who want clearer communication, less reactivity, and the ability to stay connected without losing themselves in the relationship.",
  },
  {
    title: "Family therapy",
    body: "For families navigating conflict, distance, shifting roles, or the emotional patterns that get passed from one generation to the next.",
  },
];

const focusAreas = [
  "Anxiety and stress",
  "Relationship and communication challenges",
  "Identity and belonging",
  "Life transitions",
  "Emotional disconnection",
  "Family dynamics",
  "Boundaries and overfunctioning",
  "Personal growth and direction",
];

const fees = [
  {
    label: "Consultation",
    detail: "One hour · getting started",
    amount: site.consultationFee,
  },
  {
    label: "Individual therapy",
    detail: "Session fee",
    amount: site.sessionFee,
  },
  {
    label: "Family therapy",
    detail: "Session fee",
    amount: site.sessionFee,
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <SectionHeading
          eyebrow="Services"
          title="Therapy for individuals, couples, and families"
          description="Sessions are collaborative and practical. We slow down enough to see what’s happening, then practice responding in ways that fit your values—not someone else’s script."
        />

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.title}
              className="border-t-2 border-rose/70 pt-6"
            >
              <h2 className="font-serif text-2xl text-forest">{service.title}</h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                {service.body}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-card/70">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <SectionHeading
            eyebrow="Fees"
            title="Clear rates for consultation and sessions"
            description="A consultation is a low-pressure way to ask questions and see whether we’re a good fit. Ongoing individual and family sessions are listed below."
          />
          <div className="mt-12 grid gap-8 sm:grid-cols-3">
            {fees.map((fee) => (
              <article
                key={fee.label}
                className="border-t-2 border-sage/80 pt-6"
              >
                <p className="text-xs font-semibold tracking-[0.16em] text-gold uppercase">
                  {fee.detail}
                </p>
                <h3 className="mt-3 font-serif text-2xl text-forest">{fee.label}</h3>
                <p className="mt-4 font-serif text-4xl tracking-tight text-forest">
                  {fee.amount}
                </p>
              </article>
            ))}
          </div>
          <p className="mt-10 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Couples session fees, insurance details, and telehealth availability can be
            shared during intake.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <SectionHeading
          eyebrow="Focus areas"
          title="Common reasons people reach out"
          description="You don’t need a perfect description of the problem. If something in this list resonates, we can start there."
        />
        <ul className="mt-10 grid gap-3 sm:grid-cols-2">
          {focusAreas.map((item) => (
            <li
              key={item}
              className="flex items-center gap-3 border-b border-border/70 py-3 text-forest"
            >
              <span className="size-1.5 rounded-full bg-sage" />
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-card/70">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <SectionHeading
            eyebrow="Getting started"
            title="What the first steps look like"
            description="Reach out with questions or to request a consultation. We’ll talk about what’s bringing you in, whether we’re a good fit, and what next steps could look like."
          />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
