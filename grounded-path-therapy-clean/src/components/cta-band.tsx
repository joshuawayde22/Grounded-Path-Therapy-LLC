import Link from "next/link";
import { site } from "@/lib/site";

export function CtaBand({
  title = "Ready to take the next step?",
  description = "Whether you’re feeling stuck in familiar patterns or simply ready for clearer connection, we can explore what therapy might look like for you.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="border-y border-border/70 bg-mist/70">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-5 py-16 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl space-y-3">
          <h2 className="font-serif text-3xl text-forest sm:text-4xl">{title}</h2>
          <p className="text-pretty leading-relaxed text-muted-foreground">
            {description}
          </p>
        </div>
        <Link
          href="/contact"
          className="inline-flex h-12 shrink-0 items-center rounded-md bg-primary px-6 text-base font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          {site.consultationCta}
        </Link>
      </div>
    </section>
  );
}
