import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { createRelativeLink } from "fumadocs-ui/mdx"

import { getMDXComponents } from "@/components/mdx"
import { SiteFooter } from "@/components/site/site-footer"
import { SiteHeader } from "@/components/site/site-header"
import { WipBanner } from "@/components/site/wip-banner"
import { blog } from "@/lib/source"
import { formatPostDate } from "@/lib/post-date"

type Props = { params: Promise<{ slug: string }> }

export default async function Post({ params }: Props) {
  const { slug } = await params
  const post = blog.getPage([slug])
  if (!post) notFound()

  const MDX = post.data.body

  return (
    <div className="flex min-h-screen flex-col">
      <WipBanner />
      <SiteHeader />
      <main className="container flex-1 py-16">
        <article className="mx-auto max-w-3xl">
          <Link href="/blog" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Blog
          </Link>
          <h1 className="mt-6 text-balance text-4xl font-semibold tracking-tight">{post.data.title}</h1>
          <p className="mt-4 text-sm text-muted-foreground">
            <time dateTime={post.data.date}>{formatPostDate(post.data.date)}</time> · {post.data.author}
          </p>
          <div className="prose mt-10 max-w-none">
            <MDX components={getMDXComponents({ a: createRelativeLink(blog, post) })} />
          </div>
        </article>
      </main>
      <SiteFooter />
    </div>
  )
}

export function generateStaticParams() {
  return blog.getPages().map((post) => ({ slug: post.slugs[0] }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = blog.getPage([slug])
  if (!post) notFound()

  return {
    title: post.data.title,
    description: post.data.description,
    openGraph: { type: "article", publishedTime: post.data.date, authors: [post.data.author] },
  }
}
