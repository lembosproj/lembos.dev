// Writes lib/release.json: the chart releases lembosproj/deploy has published, newest first, each with the
// platform release it installs. The docs read their version numbers from it (lib/remark-release.mjs), and the
// banner its "is out" line, so a release reaches the site on its next build without anybody editing a page.
//
// The chart version is the release's tag. The platform version is the chart's appVersion at that tag, read
// from Chart.yaml rather than parsed out of the release notes: the notes are prose and have changed shape
// before, and Chart.yaml is what the chart actually installs.
//
// Before the first release there is nothing to read, and that is a state of its own rather than a failure:
// `latest` is null, and the site says no release is out yet. Not being able to read the repository at all is a
// failure: a private repository answers 404 to a token that cannot see it, the same as one that does not exist.
//
// Run before `next build` and `next dev`. In CI a failure fails the build, so the site is never published
// with numbers nobody fetched. Locally, offline or rate-limited, the last file written is kept.

import { existsSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

const REPOSITORY = "lembosproj/deploy"
const KEEP = 10

// A workflow's own token reads only its own repository, so while deploy is private the build is given one that
// may read it; GITHUB_TOKEN still spares a public repository's reads the anonymous rate limit.
const TOKEN = process.env.DEPLOY_READ_TOKEN || process.env.GITHUB_TOKEN

const out = join(dirname(fileURLToPath(import.meta.url)), "..", "lib", "release.json")

async function get(path, accept) {
  const headers = { Accept: accept, "User-Agent": "lembos.dev" }
  if (TOKEN) headers.Authorization = `Bearer ${TOKEN}`

  const url = `https://api.github.com/repos/${REPOSITORY}/${path}`
  const response = await fetch(url, { headers })

  if (response.status === 404)
    throw new Error(
      `${url} answered 404: the repository is private and the build has no token that may read it (DEPLOY_READ_TOKEN)`,
    )

  if (!response.ok) throw new Error(`${url} answered ${response.status}`)
  return response
}

// Through the API rather than raw.githubusercontent.com, which takes no token, so a private repository is read too.
async function appVersionAt(tag) {
  const chart = await get(
    `contents/charts/lembos/Chart.yaml?ref=${encodeURIComponent(tag)}`,
    "application/vnd.github.raw+json",
  ).then((r) => r.text())

  const match = chart.match(/^appVersion:\s*["']?([^"'\s]+)["']?\s*$/m)
  if (!match) throw new Error(`charts/lembos/Chart.yaml at ${tag} names no appVersion`)
  return match[1]
}

async function fetchReleases() {
  const published = await get("releases?per_page=30", "application/vnd.github+json").then((r) => r.json())

  // Drafts are not out, and a pre-release is not what the docs should tell anyone to install.
  const releases = published.filter((r) => !r.draft && !r.prerelease).slice(0, KEEP)

  return Promise.all(
    releases.map(async (r) => ({
      chart: r.tag_name.replace(/^v/, ""),
      platform: await appVersionAt(r.tag_name),
      publishedAt: r.published_at,
      url: r.html_url,
    })),
  )
}

try {
  const releases = await fetchReleases()
  writeFileSync(out, JSON.stringify({ latest: releases[0] ?? null, releases }, null, 2) + "\n")
  console.log(
    releases.length > 0
      ? `release.json: chart ${releases[0].chart}, platform ${releases[0].platform}`
      : `release.json: ${REPOSITORY} has published no release yet`,
  )
} catch (error) {
  if (process.env.CI || !existsSync(out)) {
    console.error(`Could not read ${REPOSITORY}'s releases: ${error.message}`)
    process.exit(1)
  }
  console.warn(`Could not read ${REPOSITORY}'s releases (${error.message}); keeping the last release.json.`)
}
