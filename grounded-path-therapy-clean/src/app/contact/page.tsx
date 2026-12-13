import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { SectionHeading } from "@/components/section-heading";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Schedule a Consultation",
  description:
    "Schedule a $25 one-hour consultation with Joshua Koch, LMFTA. Individual and family sessions are $160. Ask questions or take the first step.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Schedule a Consultation | Grounded Path Therapy, PLLC",
    description:
      "A $25 consultation to ask questions and see whether therapy together is a good fit.",
    url: "/contact",
  },
};

export default function ContactPage() {
  return (
    <section className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1fr_1.05fr]">
      <div className="space-y-8">
        <SectionHeading
          eyebrow="Contact"
          title="Connect with me"
          description="Whether you’re ready to begin therapy or simply have questions, I’m here to help you explore the next step."
        />

        <div className="space-y-6">
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-gold uppercase">
              Fees
            </p>
            <ul className="mt-4 space-y-3">
              <li className="flex items-baseline justify-between gap-4 border-b border-border/70 py-3">
                <span className="text-forest">
                  Consultation
                  <span className="mt-1 block text-sm text-muted-foreground">
                    One hour · getting started
                  </span>
                </span>
                <span className="shrink-0 font-serif text-2xl text-forest">
                  $25
                </span>
              </li>
              <li className="flex items-baseline justify-between gap-4 border-b border-border/70 py-3">
                <span className="text-forest">
                  Individual therapy
                  <span className="mt-1 block text-sm text-muted-foreground">
                    Session fee
                  </span>
                </span>
                <span className="shrink-0 font-serif text-2xl text-forest">
                  $160
                </span>
              </li>
              <li className="flex items-baseline justify-between gap-4 border-b border-border/70 py-3">
                <span className="text-forest">
                  Family therapy
                  <span className="mt-1 block text-sm text-muted-foreground">
                    Session fee
                  </span>
                </span>
                <span className="shrink-0 font-serif text-2xl text-forest">
                  $160
                </span>
              </li>
            </ul>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Couples session fees, insurance details, and telehealth availability can be
              shared during intake.
            </p>
          </div>

          <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
            <p>
              <span className="font-medium text-forest">Email</span>
              <br />
              <a
                href={`mailto:${site.email}`}
                className="underline-offset-4 hover:text-forest hover:underline"
              >
                {site.email}
              </a>
            </p>
            <p>
              Use the form and I’ll receive your message by email. Response times may vary;
              urgent or crisis needs should go through local emergency services or the 988
              Suicide &amp; Crisis Lifeline.
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-border/80 bg-card/80 p-6 sm:p-8">
        <ContactForm />
      </div>
    </section>
  );
}
