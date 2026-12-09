import type { NextConfig } from "next"
import { PHASE_DEVELOPMENT_SERVER } from "next/constants"
import { deviceSizes, imageQuality, imageSizes } from "./src/lib/image-settings"

const nextConfig: NextConfig = {
  output: "export",
  images: {
    loader: "custom",
    loaderFile: "./src/lib/static-image-loader.ts",
    deviceSizes,
    imageSizes,
    qualities: [imageQuality],
  },
}

export default async function config(phase: string): Promise<NextConfig> {
  // `pnpm dev` builds content once first; the dev server then keeps Velite watching `content/`.
  // Next loads this config in more than one process, so the flag starts one watcher.
  if (phase === PHASE_DEVELOPMENT_SERVER && !process.env.VELITE_STARTED) {
    process.env.VELITE_STARTED = "1"
    const { build } = await import("velite")
    await build({ watch: true })
  }
  return nextConfig
}
