import { pageMetadata } from "@/lib/metadata"
import { Hero } from "./_components/hero"
import { HomeLinks } from "./_components/home-links"

export const metadata = pageMetadata({ path: "/" })

export default function Home() {
  return (
    <>
      <Hero />
      <HomeLinks />
    </>
  )
}
