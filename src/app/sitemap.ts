import type { MetadataRoute } from "next"
import { site, sitePages } from "@/data/site"
import { getProjectArticles } from "@/lib/projects"

export const dynamic = "force-static"

/**
 * Every exported page (`pnpm check:static` compares this list with `out/`).
 * No lastmod: a build-time date would mark every page as changed on each deploy.
 * The blog lives on a separate Astro site with its own sitemap.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url },
    ...sitePages.map((page) => ({ url: `${site.url}${page.href}` })),
    ...getProjectArticles().map((project) => ({ url: `${site.url}/projects/${project.slug}` })),
  ]
}
