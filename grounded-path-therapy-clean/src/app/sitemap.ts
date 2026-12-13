import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/blog";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  const latestPost = posts[0]?.date ?? "2026-12-13";

  const pages: MetadataRoute.Sitemap = [
    { url: site.url, lastModified: latestPost, changeFrequency: "weekly", priority: 1 },
    {
      url: `${site.url}/approach`,
      lastModified: latestPost,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${site.url}/about`,
      lastModified: latestPost,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${site.url}/services`,
      lastModified: latestPost,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${site.url}/blog`,
      lastModified: latestPost,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${site.url}/resources`,
      lastModified: latestPost,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${site.url}/contact`,
      lastModified: latestPost,
      changeFrequency: "monthly",
      priority: 0.9,
    },
  ];

  const postEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${site.url}/blog/${post.slug}`,
    lastModified: post.date,
    changeFrequency: "yearly",
    priority: 0.7,
  }));

  return [...pages, ...postEntries];
}
