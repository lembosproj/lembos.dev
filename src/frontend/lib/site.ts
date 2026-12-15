import { releases } from "./release"

/**
 * One description of the site, so the header, the footer, the metadata and any
 * page added later all agree. Docs pages are expected to join `nav` here rather
 * than growing a second navigation of their own.
 */
export const site = {
  name: "Lembos",
  domain: "lembos.dev",
  url: "https://lembos.dev",
  tagline: "The control plane for how software is deployed, configured and governed.",
  description:
    "Lembos is an open-source internal developer platform built on versioned building blocks. It records what should be running, observes what is, and closes the gap.",
  platform: "https://github.com/lembosproj/platform",
  org: "https://github.com/lembosproj",
  email: "info@lembos.dev",
  license: "Apache 2.0",
  // The platform release the latest chart installs, as the banner announces it — fetched from the deploy
  // repository's releases before every build (tools/release.mjs), so nobody bumps it. Null before the first.
  release: releases.latest?.platform ?? null,
  // Cloudflare Web Analytics' site token: public, since every page carries it. Null loads nothing.
  analyticsToken: "64998373810342deb571eb5b3897b58c" as string | null,
} as const

/** Section links on the landing page, then the docs. */
export const nav = [
  { href: "/#what-it-is", label: "What it is" },
  { href: "/#portal", label: "The Portal" },
  { href: "/#capabilities", label: "Capabilities" },
  { href: "/#how-it-is-used", label: "How it is used" },
  { href: "/docs", label: "Docs" },
  { href: "/blog", label: "Blog" },
] as const

export const docsLinks = [
  { href: "/docs/concepts", label: "Concepts" },
  { href: "/docs/quickstart", label: "Quickstart" },
  { href: "/docs/install", label: "Install" },
  { href: "/docs/use", label: "Using Lembos" },
] as const

export const projectLinks = [
  { href: `${site.platform}/blob/main/CONTRIBUTING.md`, label: "Contributing" },
  { href: `${site.org}/.github/blob/main/CODE_OF_CONDUCT.md`, label: "Code of conduct" },
  { href: `${site.platform}/blob/main/CLA.md`, label: "Contributor licence agreement" },
  { href: `${site.platform}/blob/main/LICENSE`, label: "Apache 2.0 licence" },
] as const
