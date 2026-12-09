import Image from "next/image"
import type { ComponentType } from "react"
import { compileMdx } from "@/lib/mdx"

// Velite rewrites relative image paths to hashed /static/ files, which the image build optimizes.
function ArticleImage({ src, alt = "" }: { src: string; alt?: string }) {
  return (
    <Image
      src={src}
      alt={alt}
      width={0}
      height={0}
      sizes="(max-width: 768px) 100vw, 768px"
      className="h-auto w-full"
    />
  )
}

export function ProjectArticle({ code }: { code: string }) {
  const Content = compileMdx(code)

  return (
    <div className="prose">
      <Content components={{ img: ArticleImage as ComponentType<never> }} />
    </div>
  )
}
