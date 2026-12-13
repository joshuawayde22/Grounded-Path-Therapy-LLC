import type { Metadata } from "next";
import { DM_Sans, Source_Serif_4 } from "next/font/google";
import { JsonLd } from "@/components/json-ld";
import { PageViewTracker } from "@/components/page-view-tracker";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { practiceJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default:
      "Grounded Path Therapy, PLLC | Joshua Koch, LMFTA, Certified Life Coach",
    template: "%s | Grounded Path Therapy, PLLC",
  },
  description:
    "Individual, couples, and family therapy with Joshua Koch, LMFTA and Certified Life Coach. A $25 consultation to see whether the work is a good fit.",
  metadataBase: new URL(site.url),
  keywords: [
    "Grounded Path Therapy",
    "Joshua Koch LMFTA",
    "individual therapy",
    "couples therapy",
    "family therapy",
    "life coach",
    "relationship counseling",
  ],
  authors: [{ name: site.clinician, url: `${site.url}/about` }],
  creator: site.clinician,
  publisher: site.legalName,
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Grounded Path Therapy, PLLC",
    description:
      "Understanding your patterns. Strengthening your relationships. Finding your own direction.",
    url: site.url,
    siteName: site.legalName,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: site.ogImage,
        width: 1200,
        height: 1200,
        alt: `${site.clinician}, ${site.credential}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Grounded Path Therapy, PLLC",
    description: site.tagline,
    images: [site.ogImage],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${sourceSerif.variable} h-full`}
    >
      <body className="min-h-full flex flex-col">
        <JsonLd data={practiceJsonLd()} />
        <SiteHeader />
        <PageViewTracker />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
