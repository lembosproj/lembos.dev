import data from "./release.json"

/** A chart release lembosproj/deploy has published, with the platform release it installs. */
export type Release = {
  chart: string
  platform: string
  publishedAt: string
  url: string
}

/**
 * lib/release.json, typed: tools/release.mjs writes it before every build. `latest` is null until the first chart
 * release, and the site then says that none is out rather than naming a version.
 */
export const releases = data as { latest: Release | null; releases: Release[] }
