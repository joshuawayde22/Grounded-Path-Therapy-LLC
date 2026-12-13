import Link from "next/link";
import { navLinks, site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/80 bg-forest text-primary-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr]">
        <div className="space-y-4">
          <p className="font-serif text-2xl tracking-tight">{site.name}</p>
          <p className="max-w-md text-sm leading-relaxed text-primary-foreground/75">
            Individual, couples, and family therapy. {site.tagline}
          </p>
          <p className="text-sm text-primary-foreground/70">
            <a
              href={`mailto:${site.email}`}
              className="underline-offset-4 transition-colors hover:text-primary-foreground hover:underline"
            >
              {site.email}
            </a>
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 text-sm">
          <Link href="/" className="text-primary-foreground/75 hover:text-primary-foreground">
            Home
          </Link>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-primary-foreground/75 hover:text-primary-foreground"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-5 text-xs text-primary-foreground/55 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            © 2026 {site.legalName}
          </p>
          <p>
            {site.clinician}, {site.credential}
          </p>
        </div>
      </div>
    </footer>
  );
}
