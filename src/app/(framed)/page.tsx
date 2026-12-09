import { pageMetadata } from "@/lib/metadata"
import { Hero } from "./_components/hero"
import { HomeLinks } from "./_components/home-links"

export const metadata = {
  ...pageMetadata({ path: "/" }),
  verification: { other: { "msvalidate.01": "728994702B56EDBD0C1CBF61BDBA8E3C" } },
}

export default function Home() {
  return (
    <>
      <Hero />
      <HomeLinks />
    </>
  )
}
