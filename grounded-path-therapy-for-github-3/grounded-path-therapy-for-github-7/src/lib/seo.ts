import { site } from "@/lib/site";
import type { BlogPost } from "@/lib/blog";

export function absoluteUrl(path = "/") {
  if (path.startsWith("http")) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${site.url}${normalized === "/" ? "" : normalized}`;
}

export function practiceJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": `${site.url}/#practice`,
        name: site.legalName,
        url: site.url,
        email: site.email,
        image: absoluteUrl(site.ogImage),
        description: site.supporting,
        slogan: site.tagline,
        priceRange: `${site.consultationFee}–${site.sessionFee}`,
        founder: { "@id": `${site.url}/#clinician` },
        employee: { "@id": `${site.url}/#clinician` },
        areaServed: "US",
        knowsAbout: [
          "Individual therapy",
          "Couples therapy",
          "Family therapy",
          "Anxiety",
          "Relationship counseling",
          "Life transitions",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Therapy services",
          itemListElement: [
            {
              "@type": "Offer",
              name: "Consultation",
              description: "One-hour getting-started consultation",
              price: "25.00",
              priceCurrency: "USD",
              url: absoluteUrl("/contact"),
            },
            {
              "@type": "Offer",
              name: "Individual therapy session",
              price: "160.00",
              priceCurrency: "USD",
              url: absoluteUrl("/services"),
            },
            {
              "@type": "Offer",
              name: "Family therapy session",
              price: "160.00",
              priceCurrency: "USD",
              url: absoluteUrl("/services"),
            },
          ],
        },
      },
      {
        "@type": "Person",
        "@id": `${site.url}/#clinician`,
        name: site.clinician,
        jobTitle: "Licensed Marriage and Family Therapist Associate and Certified Life Coach",
        honorificSuffix: "LMFTA",
        email: site.email,
        url: absoluteUrl("/about"),
        image: absoluteUrl(site.ogImage),
        worksFor: { "@id": `${site.url}/#practice` },
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.legalName,
        description: site.supporting,
        publisher: { "@id": `${site.url}/#practice` },
        inLanguage: "en-US",
      },
    ],
  };
}

export function blogPostJsonLd(post: BlogPost) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.date,
    image: absoluteUrl(post.image),
    url: absoluteUrl(`/blog/${post.slug}`),
    author: {
      "@type": "Person",
      name: site.clinician,
      url: absoluteUrl("/about"),
    },
    publisher: {
      "@type": "Organization",
      name: site.legalName,
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl(site.ogImage),
      },
    },
    mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`),
  };
}
