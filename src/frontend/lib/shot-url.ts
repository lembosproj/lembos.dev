import { createHash } from "node:crypto"
import { readFileSync } from "node:fs"
import { join } from "node:path"

const publicDir = join(process.cwd(), "public")
const versions = new Map<string, string>()

/**
 * The address of a file in public/, with a hash of its content added. GitHub Pages lets browsers keep a file for
 * hours, and a retaken screenshot keeps its name, so without the hash a reader goes on seeing the old picture.
 * With it, a changed file gets a new address and an unchanged one keeps its cached copy. It reads the file when
 * the page is built, so it runs on the server only.
 */
export function shotUrl(src: string): string {
  let version = versions.get(src)
  if (version === undefined) {
    const content = readFileSync(join(publicDir, src))
    version = createHash("sha256").update(content).digest("hex").slice(0, 10)
    versions.set(src, version)
  }
  return `${src}?v=${version}`
}
