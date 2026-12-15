import { loader } from "fumadocs-core/source"
import { pageSchema } from "fumadocs-core/source/schema"
import { applyMdxPreset } from "fumadocs-mdx/config"
import { defineCollections, defineDocs } from "fumadocs-mdx/macro"

import { remarkRelease } from "./remark-release.mjs"

// remarkRelease first, so the numbers are in place before the preset reads the text for headings, search and code
// blocks. No processed Markdown: nothing reads it, and the code it adds to each page imports fumadocs-core from the
// page's folder at the repository root, where pnpm installs no fumadocs-core.
const docs = defineDocs({
  dir: "../../docs",
  docs: {
    mdxOptions: applyMdxPreset({ remarkPlugins: (preset) => [remarkRelease, ...preset] }),
    postprocess: { includeProcessedMarkdown: false },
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
  postprocess: { includeProcessedMarkdown: false },
})

export const blog = loader({
  baseUrl: "/blog",
  source: posts.toFumadocsSource(),
})

/** The blog's posts, newest first. */
export function blogPosts() {
  return blog.getPages().sort((a, b) => b.data.date.localeCompare(a.data.date))
}
