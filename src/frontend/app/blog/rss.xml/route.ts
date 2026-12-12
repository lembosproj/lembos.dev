import { site } from "@/lib/site"
import { blogPosts } from "@/lib/source"

/* A static export has no request to generate this on. */
export const dynamic = "force-static"

const escape = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")

/** The blog as RSS 2.0, for readers and the newsletters that follow it. */
export function GET() {
  const items = blogPosts()
    .map((post) => {
      const url = `${site.url}${post.url}`
      return `    <item>
      <title>${escape(post.data.title)}</title>
      <link>${url}</link>
      <guid>${url}</guid>
      <pubDate>${new Date(`${post.data.date}T00:00:00Z`).toUTCString()}</pubDate>
      <description>${escape(post.data.description ?? "")}</description>
    </item>`
    })
    .join("\n")

  const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${escape(site.name)} blog</title>
    <link>${site.url}/blog</link>
    <description>Releases, design notes and what is next for Lembos.</description>
    <language>en</language>
${items}
  </channel>
</rss>
`
  return new Response(feed, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } })
}
