import type { Metadata } from "next"
import { site } from "@/data/site"

type OgImage = { src: string; width: number; height: number; alt?: string }

export const siteTitle = `${site.name} — ${site.description}`

const defaultImage: OgImage = { ...site.hero, src: site.hero.image }

type PageMetadata = {
  /** Omit on the home page to keep the site title. */
  title?: string
  description?: string
  path: string
  image?: OgImage
  type?: "website" | "article"
}

/**
 * Per-page metadata. Next replaces, rather than merges, a parent's `openGraph`
 * and `twitter`, so every page sets its own share card here.
 */
export function pageMetadata({
  title,
  description = site.description,
  path,
  image = defaultImage,
  type = "website",
}: PageMetadata): Metadata {
  const shareTitle = title ? `${title} | ${site.name}` : siteTitle
  const images = [
    { url: image.src, width: image.width, height: image.height, alt: image.alt ?? shareTitle },
  ]

  return {
    ...(title ? { title } : { title: { absolute: siteTitle } }),
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      url: path,
      siteName: site.name,
      locale: "zh_CN",
      title: shareTitle,
      description,
      images,
    },
    twitter: {
      // A square app icon reads better as a small card than a cropped banner.
      card: image.width === image.height ? "summary" : "summary_large_image",
      title: shareTitle,
      description,
      images,
    },
  }
}
