import type { MetadataRoute } from "next"

import { site } from "@/lib/site"
import { blogPosts, source } from "@/lib/source"

/* A static export has no request to generate this on. */
export const dynamic = "force-static"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: site.url,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    ...source.getPages().map((page) => ({
      url: `${site.url}${page.url}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    { url: `${site.url}/blog`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.7 },
    ...blogPosts().map((post) => ({
      url: `${site.url}${post.url}`,
      lastModified: new Date(`${post.data.date}T00:00:00Z`),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ]
}
