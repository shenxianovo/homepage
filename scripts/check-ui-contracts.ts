import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import path from "node:path"

// Run after `pnpm build`. Verifies core static HTML output and custom token utilities.
const app = path.join(".next", "server", "app")
const home = await readFile(path.join(app, "index.html"), "utf8")
const resume = await readFile(path.join(app, "about", "resume.html"), "utf8")
const projects = await readFile(path.join(app, "projects.html"), "utf8")
const { cn } = await import(new URL("../src/lib/utils.ts", import.meta.url).href)

// Server-rendered text must be visible even when JavaScript is delayed.
const mainWrapper = home.match(/<main\b[^>]*>\s*<div\b[^>]*>/)?.[0]
assert.ok(mainWrapper, "Home has a main content wrapper")
assert.equal(
  /opacity:\s*0(?:;|")/.test(mainWrapper),
  false,
  "Home content is visible before hydration",
)

for (const name of ["panel", "frame"]) {
  const radius = `rounded-${name}`
  assert.equal(cn("rounded-lg", radius), radius, "Custom radii override component defaults")
  assert.equal(cn(radius, "rounded-full"), "rounded-full", "Callers can override custom radii")
}

// The resume reads as one expanded page; its table of contents is derived from
// the MDX at build time, so every in-page link must land on a rendered section.
assert.equal(/<details\b/.test(resume), false, "Resume content is expanded, not folded")
const anchors = [...resume.matchAll(/href="#([^"]+)"/g)].map((match) => match[1])
const sections = [...resume.matchAll(/<section\b[^>]*\bid="([^"]+)"/g)].map((match) => match[1])
assert.ok(sections.length > 0, "The resume renders its sections")
assert.deepEqual(anchors, sections, "The table of contents lists every resume section in order")

const content: { slug: string; draft: boolean; hasArticle: boolean }[] = JSON.parse(
  await readFile(".velite/projects.json", "utf8"),
)
const published = content.filter((project) => !project.draft)
assert.equal(
  (projects.match(/<article\b/g) ?? []).length,
  published.length,
  "Projects retain one card per published project",
)
// A card links to its article exactly when the project has one.
const cardLinks = [...projects.matchAll(/href="\/projects\/([^"/]+)"/g)].map((match) => match[1])
assert.deepEqual(
  cardLinks.sort(),
  published
    .filter((project) => project.hasArticle)
    .map((project) => project.slug)
    .sort(),
  "Project cards link to every article and nothing else",
)

// Shape morphs need finite radii: animating from `rounded-full` (an infinite radius)
// stays round until the last frame, then snaps, and a spring overshoot flashes square.
const { readdir } = await import("node:fs/promises")
const sources = (await readdir("src", { recursive: true })).filter((file) => file.endsWith(".tsx"))
for (const file of sources) {
  const text = await readFile(path.join("src", file), "utf8")
  for (const [literal] of text.matchAll(/"[^"\n]*"/g)) {
    const morphs = /(?:^|[\s:"])(?:[\w-]+:)+rounded-|transition-\[[^\]]*border-radius/.test(literal)
    assert.ok(
      !(morphs && /(?:^|[\s:"])(?:[\w-]+:)*rounded-(?:[trbl]{1,2}-)?full\b/.test(literal)),
      `${file}: a morphing shape uses rounded-full; use half the height in px instead\n${literal}`,
    )
  }
}

console.log(
  "PASS: initial render visibility, custom radius merge, resume anchors, project cards and article links, finite morph radii",
)
