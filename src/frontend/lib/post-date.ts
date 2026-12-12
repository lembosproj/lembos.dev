/** A post's YYYY-MM-DD date as people read it: 12 December 2026. Read as UTC, so no reader's zone moves the day. */
export function formatPostDate(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  })
}
