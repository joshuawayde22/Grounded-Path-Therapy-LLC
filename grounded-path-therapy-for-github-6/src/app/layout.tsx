import type { Metadata } from "next";
import { DM_Sans, Source_Serif_4 } from "next/font/google";
import { PageViewTracker } from "@/components/page-view-tracker";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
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
    "Compassionate, collaborative therapy for individuals, couples, and families. Understanding your patterns. Strengthening your relationships. Finding your own direction.",
  metadataBase: new URL("https://groundedpaththerapy.org"),
  openGraph: {
    title: "Grounded Path Therapy, PLLC",
    description:
      "Understanding your patterns. Strengthening your relationships. Finding your own direction.",
    url: "https://groundedpaththerapy.org",
    siteName: "Grounded Path Therapy, PLLC",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${sourceSerif.variable} h-full`}
    >
      <body className="min-h-full flex flex-col">
        <SiteHeader />
        <PageViewTracker />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
