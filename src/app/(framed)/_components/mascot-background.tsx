"use client"

import Image from "next/image"
import { type CSSProperties, type RefObject, useEffect, useRef } from "react"
import { site } from "@/data/site"
import { cn } from "@/lib/utils"

/**
 * The hero illustration split into depth layers (public/images/hero/), with
 * hidden parts painted in so shifted layers never show holes. `depth` scales how far a layer follows the pointer: far layers barely
 * move, near ones move most. Stacked in place they reproduce site.hero.image,
 * which stays the share-card picture.
 */
const layers = [
  { name: "sky", file: "sky.webp", depth: 0.12 },
  { name: "canopy", file: "canopy.webp", depth: 0.35 },
  { name: "mascot", file: "mascot.png", depth: 0.65 },
  { name: "hill", file: "hill.png", depth: 0.9 },
  { name: "lights", file: "lights.png", depth: 1.15, className: "lights-drift" },
]

/**
 * Feeds the pointer position (−1…1 from the window centre) into `--px` / `--py`
 * on the scene, eased per frame so layers glide instead of jumping. Only for a
 * fine pointer and when the visitor has not asked for less motion.
 */
function useParallax(sceneRef: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const scene = sceneRef.current
    const fine = matchMedia("(pointer: fine)").matches
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches
    if (!scene || !fine || reduced) return

    const target = { x: 0, y: 0 }
    const current = { x: 0, y: 0 }
    let frame = 0

    function step() {
      current.x += (target.x - current.x) * 0.08
      current.y += (target.y - current.y) * 0.08
      scene?.style.setProperty("--px", current.x.toFixed(4))
      scene?.style.setProperty("--py", current.y.toFixed(4))
      const settled = Math.abs(target.x - current.x) + Math.abs(target.y - current.y) < 0.001
      frame = settled ? 0 : requestAnimationFrame(step)
    }

    function onMove(event: PointerEvent) {
      target.x = (event.clientX / innerWidth) * 2 - 1
      target.y = (event.clientY / innerHeight) * 2 - 1
      if (!frame) frame = requestAnimationFrame(step)
    }

    addEventListener("pointermove", onMove)
    return () => {
      removeEventListener("pointermove", onMove)
      cancelAnimationFrame(frame)
    }
  }, [sceneRef])
}

/**
 * Home-only backdrop: the masked mascot scene behind the FramedShell card.
 *
 * Once every layer has loaded the scene fades in (no replay on route changes).
 * Layers follow the pointer at different depths.
 *
 * Hidden below 48rem of site space: on narrow screens the mascot is cropped to a sliver on
 * the right and reads as visual noise, so mobile drops the backdrop entirely.
 */
export function MascotBackground() {
  const sceneRef = useRef<HTMLDivElement>(null)
  const loaded = useRef(0)
  useParallax(sceneRef)

  // The fade-in waits for every layer, so the scene appears as one picture, not layer by layer.
  function onLayerLoad() {
    loaded.current += 1
    if (loaded.current === layers.length) sceneRef.current?.setAttribute("data-ready", "")
  }

  return (
    <>
      {/* Feather mask for the hero image. A blurred, rotatable ellipse.
          Knobs (edit the values directly — SVG masks can't read CSS vars reliably):
            cx / cy            : ellipse center, fraction of the box (0–1)
            rx / ry            : ellipse radii, fraction of the box
            rotate(angle ...)  : tilt in degrees (the angle you asked for)
            stdDeviation       : feather softness (fraction of the box)
          Note: coords live in the box's normalized 1×1 space, so on a wide
          hero the visual tilt looks shallower than the raw angle — tune by eye. */}
      <svg aria-hidden="true" focusable="false" className="absolute h-0 w-0">
        <defs>
          <filter id="hero-feather-blur" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="0.07" />
          </filter>
          <mask
            id="hero-feather-mask"
            maskUnits="objectBoundingBox"
            maskContentUnits="objectBoundingBox"
          >
            <ellipse
              cx="1.15"
              cy="0.1"
              rx="1.05"
              ry="0.45"
              fill="#fff"
              filter="url(#hero-feather-blur)"
              transform="rotate(-42 1.15 0.1)"
            />
          </mask>
        </defs>
      </svg>

      {/* Mascot scene as depth layers, feathered to transparent on the left via
          the SVG mask on the wrapper (so the feather stays put while layers move).
          Hidden on narrow or portrait viewports (including mobile browsers in
          desktop mode, which present a ~980×1960 portrait viewport). */}
      <div
        ref={sceneRef}
        className="hero-scene hero-feather absolute inset-0 z-0 hidden overflow-hidden md:block portrait:hidden"
      >
        {layers.map((layer) => (
          <div
            key={layer.name}
            className="parallax-layer absolute inset-0"
            style={{ "--depth": layer.depth } as CSSProperties}
          >
            <div className={cn("absolute inset-0", layer.className)}>
              <Image
                src={`/images/hero/${layer.file}`}
                alt={layer.name === "mascot" ? site.hero.alt : ""}
                fill
                loading="lazy"
                onLoad={onLayerLoad}
                sizes="(max-width: 768px) 100vw, 1480px"
                className="object-cover object-[60%_center] lg:object-right"
              />
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
