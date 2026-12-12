import type { Metadata } from "next"
import Link from "next/link"

import { SiteFooter } from "@/components/site/site-footer"
import { SiteHeader } from "@/components/site/site-header"
import { WipBanner } from "@/components/site/wip-banner"
import { blogPosts } from "@/lib/source"
import { formatPostDate } from "@/lib/post-date"

export const metadata: Metadata = {
  title: "Blog",
  description: "Releases, design notes and what is next for Lembos.",
}

export default function BlogIndex() {
  const posts = blogPosts()

  return (
    <div className="flex min-h-screen flex-col">
      <WipBanner />
      <SiteHeader />
      <main className="container flex-1 py-16">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-4xl font-semibold tracking-tight">Blog</h1>
          <p className="mt-3 text-muted-foreground">Releases, design notes and what is next for Lembos.</p>

          <ol className="mt-12 divide-y border-y">
            {posts.map((post) => (
              <li key={post.url} className="py-8">
                <time dateTime={post.data.date} className="text-sm text-muted-foreground">
                  {formatPostDate(post.data.date)}
                </time>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight">
                  <Link href={post.url} className="hover:text-primary">
                    {post.data.title}
                  </Link>
                </h2>
                {post.data.description && <p className="mt-2 text-muted-foreground">{post.data.description}</p>}
              </li>
            ))}
          </ol>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
