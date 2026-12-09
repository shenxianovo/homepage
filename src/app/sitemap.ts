import type { MetadataRoute } from "next"
import { site } from "@/data/site"
import { getProjectArticles } from "@/lib/projects"

export const dynamic = "force-static"

/**
 * Static sitemap for the indexable routes, including one entry per project
 * article. The blog lives on a separate Astro site (blog.shenxianovo.com) with
 * its own sitemap, so it is not listed here.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()

  return [
    { url: site.url, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/about`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    {
      url: `${site.url}/about/resume`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    { url: `${site.url}/projects`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    ...getProjectArticles().map((project) => ({
      url: `${site.url}/projects/${project.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ]
}
