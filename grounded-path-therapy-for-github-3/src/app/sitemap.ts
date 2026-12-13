import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/blog";

const siteUrl = "https://groundedpaththerapy.org";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  const latestPost = posts[0]?.date ?? "2026-12-13";

  const pages: MetadataRoute.Sitemap = [
    { url: siteUrl, lastModified: latestPost, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/approach`, lastModified: latestPost, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/about`, lastModified: latestPost, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/services`, lastModified: latestPost, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/blog`, lastModified: latestPost, changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/resources`, lastModified: latestPost, changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteUrl}/contact`, lastModified: latestPost, changeFrequency: "monthly", priority: 0.9 },
  ];

  const postEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${siteUrl}/blog/${post.slug}`,
    lastModified: post.date,
    changeFrequency: "yearly",
    priority: 0.7,
  }));

  return [...pages, ...postEntries];
}
