import { loader } from "fumadocs-core/source"
import { pageSchema } from "fumadocs-core/source/schema"
import { applyMdxPreset } from "fumadocs-mdx/config"
import { defineCollections, defineDocs } from "fumadocs-mdx/macro"

import { remarkRelease } from "./remark-release.mjs"

// First, so the numbers are in place before the preset reads the text for headings, search and code blocks.
const docs = defineDocs({
  dir: "../../docs",
  docs: {
    mdxOptions: applyMdxPreset({ remarkPlugins: (preset) => [remarkRelease, ...preset] }),
  },
})

export const source = loader({
  baseUrl: "/docs",
  source: docs.toFumadocsSource(),
})

// The blog, beside the docs at the repository root. A post's date and author are plain strings, typed as the title is:
// the date as YYYY-MM-DD, which also sorts.
const posts = defineCollections({
  type: "doc",
  dir: "../../blog",
  schema: pageSchema.extend({ date: pageSchema.shape.title, author: pageSchema.shape.title }),
  mdxOptions: applyMdxPreset({ remarkPlugins: (preset) => [remarkRelease, ...preset] }),
})

export const blog = loader({
  baseUrl: "/blog",
  source: posts.toFumadocsSource(),
})

/** The blog's posts, newest first. */
export function blogPosts() {
  return blog.getPages().sort((a, b) => b.data.date.localeCompare(a.data.date))
}
