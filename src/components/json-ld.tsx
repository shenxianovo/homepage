import type { Project } from "#site/content"
import { site, socials } from "@/data/site"

const personId = `${site.url}/#person`
const websiteId = `${site.url}/#website`

/** Renders schema.org data as an inline JSON-LD script. */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD must be inlined as a script tag; content is static and not user-derived
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ "@context": "https://schema.org", ...data }),
      }}
    />
  )
}

/**
 * The site owner (Person), the site and the blog, rendered once in the root layout.
 * `sameAs` ties the external profiles and the blog to the same person, so search
 * and AI engines attribute them correctly.
 */
export function SiteJsonLd() {
  const sameAs = [
    ...socials.map((s) => s.href).filter((href) => /^https?:\/\//.test(href)),
    site.blogUrl,
  ]

  return (
    <JsonLd
      data={{
        "@graph": [
          {
            "@type": "Person",
            "@id": personId,
            name: site.name,
            url: site.url,
            image: `${site.url}${site.avatar}`,
            description: site.bio,
            affiliation: { "@type": "CollegeOrUniversity", name: "Wuhan University" },
            // Languages and frameworks from the GitHub profile README.
            knowsAbout: ["C#", ".NET", "TypeScript", "React", "Next.js", "Python", "Go", "Swift"],
            sameAs,
          },
          {
            "@type": "WebSite",
            "@id": websiteId,
            url: site.url,
            name: site.name,
            description: site.description,
            inLanguage: "zh-CN",
            author: { "@id": personId },
            hasPart: { "@id": `${site.blogUrl}/#blog` },
          },
          {
            "@type": "Blog",
            "@id": `${site.blogUrl}/#blog`,
            url: site.blogUrl,
            name: `${site.name}'s Blog`,
            author: { "@id": personId },
          },
        ],
      }}
    />
  )
}

/** Marks a page as being about the site owner (About, Resume). */
export function profilePageJsonLd(path: string) {
  return {
    "@type": "ProfilePage",
    url: `${site.url}${path}`,
    isPartOf: { "@id": websiteId },
    mainEntity: { "@id": personId },
  }
}

/** A project article: source code when it has a repository, otherwise a creative work. */
export function projectJsonLd(project: Project) {
  const { slug, title, description, tags, cover, icon, github, live } = project
  const image = cover ?? icon
  return {
    "@type": github ? "SoftwareSourceCode" : "CreativeWork",
    name: title,
    description,
    url: `${site.url}/projects/${slug}`,
    ...(github ? { codeRepository: github } : {}),
    ...(live ? { sameAs: live } : {}),
    ...(image ? { image: `${site.url}${image.src}` } : {}),
    keywords: tags.join(", "),
    inLanguage: "zh-CN",
    author: { "@id": personId },
    isPartOf: { "@id": websiteId },
  }
}
