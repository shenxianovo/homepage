"use client"

import Image from "next/image"
import { type CSSProperties, type RefObject, useEffect, useRef } from "react"
import { site } from "@/data/site"
import { cn } from "@/lib/utils"

interface LayerPart {
  name: string
  file: string
  alt?: string
  className?: string
}

interface Layer {
  name: string
  depth: number
  file?: string
  className?: string
  parts?: LayerPart[]
}

/**
 * The hero illustration split into depth layers (public/images/hero/), with
 * hidden parts painted in so shifted layers never show holes. `depth` scales
 * how far a layer follows the pointer: far layers barely move, near ones move
 * most. The mascot layer stacks sclera, left/right pupils, and the eye-cutout
 * head together so pupils glide inside the sockets without ever poking out.
 * Stacked at rest they reproduce site.hero.image, which stays the share card.
 */
const layers: Layer[] = [
  { name: "sky", file: "sky.webp", depth: 0.12 },
  { name: "canopy", file: "canopy.webp", depth: 0.35 },
  {
    name: "mascot",
    depth: 0.65,
    parts: [
      { name: "mascot-sclera", file: "mascot-sclera.png" },
      { name: "mascot-pupil-left", file: "mascot-pupil-left.png", className: "mascot-pupil-left" },
      {
        name: "mascot-pupil-right",
        file: "mascot-pupil-right.png",
        className: "mascot-pupil-right",
      },
      { name: "mascot", file: "mascot.png", alt: site.hero.alt },
      { name: "mascot-mouth", file: "mascot-mouth.png", className: "mascot-mouth" },
    ],
  },
  { name: "hill", file: "hill.png", depth: 0.9 },
  { name: "lights", file: "lights.png", depth: 1.15, className: "lights-drift" },
]

const totalImages = layers.reduce((sum, layer) => sum + (layer.parts?.length ?? 1), 0)

// Source artwork geometry (1536×1024) for mapping pointer gaze onto the mascot's eyes and mouth.
const HERO_W = 1536
const HERO_H = 1024
const PARALLAX_SCALE = 1.08
const EYE_ORIGIN_X = 1089
const EYE_ORIGIN_Y = 421
const MOUTH_ORIGIN_X = 1075
const MOUTH_ORIGIN_Y = 496
// Viewport distance (px) from the cat's eyes at which gaze reaches 50% of full travel.
const GAZE_SOFT_RADIUS = 160
// Distance (px) within which the pointer makes the mascot perk its mouth open curiously.
const MOUTH_NEAR_RADIUS = 280

// Per-eye travel in 1536×1024 source pixels relative to the rest artwork (where
// Xiaohei looks up-right at the butterfly). Center offsets recenter each pupil in
// its socket; right-eye horizontal travel is narrower due to 3/4 perspective.
const LEFT_EYE = { cx: -4.5, cy: 10.5, rx: 14.5, ry: 13.5 }
const RIGHT_EYE = { cx: -1.0, cy: 7.5, rx: 5.0, ry: 12.5 }

/**
 * Feeds the pointer position (−1…1 from the window centre) into `--px` / `--py`
 * for depth parallax, computes per-eye pupil offsets (`--elx`/`--ely`,
 * `--erx`/`--ery`) aimed from the mascot's actual eye position on screen toward
 * the pointer, and animates a subtle curious mouth reaction (`--mx`/`--my`,
 * `--msx`/`--msy`). Only for a fine pointer and when the visitor has not asked
 * for less motion.
 */
function useParallax(sceneRef: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const scene = sceneRef.current
    const fine = matchMedia("(pointer: fine)").matches
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches
    if (!scene || !fine || reduced) return

    const lgQuery = matchMedia("(min-width: 64rem)")
    const target = { px: 0, py: 0, elx: 0, ely: 0, erx: 0, ery: 0, mx: 0, my: 0, msx: 1, msy: 1 }
    const current = { px: 0, py: 0, elx: 0, ely: 0, erx: 0, ery: 0, mx: 0, my: 0, msx: 1, msy: 1 }
    let imgScale = 1
    let eyeScreenX = innerWidth * 0.72
    let eyeScreenY = innerHeight * 0.42
    let nearSmooth = 0
    let pressing = false
    let frame = 0

    function measure() {
      if (!scene) return
      const rect = scene.getBoundingClientRect()
      if (rect.width === 0 || rect.height === 0) return
      imgScale = Math.max(rect.width / HERO_W, rect.height / HERO_H)
      const objPosX = lgQuery.matches ? 1 : 0.6
      const offsetX = (rect.width - HERO_W * imgScale) * objPosX
      const offsetY = (rect.height - HERO_H * imgScale) * 0.5
      const localX = offsetX + EYE_ORIGIN_X * imgScale
      const localY = offsetY + EYE_ORIGIN_Y * imgScale
      eyeScreenX = rect.left + rect.width / 2 + (localX - rect.width / 2) * PARALLAX_SCALE
      eyeScreenY = rect.top + rect.height / 2 + (localY - rect.height / 2) * PARALLAX_SCALE

      const mouthLocalX = offsetX + MOUTH_ORIGIN_X * imgScale
      const mouthLocalY = offsetY + MOUTH_ORIGIN_Y * imgScale
      scene.style.setProperty("--mox", `${mouthLocalX.toFixed(2)}px`)
      scene.style.setProperty("--moy", `${mouthLocalY.toFixed(2)}px`)
    }

    function updateMouthScale() {
      if (pressing) {
        target.msx = 1.15
        target.msy = 1.45
      } else {
        target.msx = 0.94 + nearSmooth * 0.18
        target.msy = 0.88 + nearSmooth * 0.5
      }
    }

    function step() {
      current.px += (target.px - current.px) * 0.08
      current.py += (target.py - current.py) * 0.08
      // Eyes and mouth track slightly quicker than heavy parallax layers so the mascot feels alert.
      current.elx += (target.elx - current.elx) * 0.14
      current.ely += (target.ely - current.ely) * 0.14
      current.erx += (target.erx - current.erx) * 0.14
      current.ery += (target.ery - current.ery) * 0.14
      current.mx += (target.mx - current.mx) * 0.14
      current.my += (target.my - current.my) * 0.14
      current.msx += (target.msx - current.msx) * 0.16
      current.msy += (target.msy - current.msy) * 0.16

      scene?.style.setProperty("--px", current.px.toFixed(4))
      scene?.style.setProperty("--py", current.py.toFixed(4))
      scene?.style.setProperty("--elx", `${current.elx.toFixed(2)}px`)
      scene?.style.setProperty("--ely", `${current.ely.toFixed(2)}px`)
      scene?.style.setProperty("--erx", `${current.erx.toFixed(2)}px`)
      scene?.style.setProperty("--ery", `${current.ery.toFixed(2)}px`)
      scene?.style.setProperty("--mx", `${current.mx.toFixed(2)}px`)
      scene?.style.setProperty("--my", `${current.my.toFixed(2)}px`)
      scene?.style.setProperty("--msx", current.msx.toFixed(4))
      scene?.style.setProperty("--msy", current.msy.toFixed(4))

      const delta =
        Math.abs(target.px - current.px) +
        Math.abs(target.py - current.py) +
        Math.abs(target.elx - current.elx) +
        Math.abs(target.ely - current.ely) +
        Math.abs(target.erx - current.erx) +
        Math.abs(target.ery - current.ery) +
        Math.abs(target.mx - current.mx) +
        Math.abs(target.my - current.my) +
        Math.abs(target.msx - current.msx) +
        Math.abs(target.msy - current.msy)
      frame = delta < 0.004 ? 0 : requestAnimationFrame(step)
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(step)
    }

    function onMove(event: PointerEvent) {
      target.px = (event.clientX / innerWidth) * 2 - 1
      target.py = (event.clientY / innerHeight) * 2 - 1

      const vx = event.clientX - eyeScreenX
      const vy = event.clientY - eyeScreenY
      const dist = Math.hypot(vx, vy)
      const mag = dist > 0 ? dist / (dist + GAZE_SOFT_RADIUS) : 0
      const gx = dist > 0 ? (vx / dist) * mag : 0
      const gy = dist > 0 ? (vy / dist) * mag : 0

      target.elx = (LEFT_EYE.cx + gx * LEFT_EYE.rx) * imgScale
      target.ely = (LEFT_EYE.cy + gy * LEFT_EYE.ry) * imgScale
      target.erx = (RIGHT_EYE.cx + gx * RIGHT_EYE.rx) * imgScale
      target.ery = (RIGHT_EYE.cy + gy * RIGHT_EYE.ry) * imgScale

      target.mx = gx * 2.2 * imgScale
      target.my = gy * 1.4 * imgScale
      const near = Math.max(0, 1 - dist / MOUTH_NEAR_RADIUS)
      nearSmooth = near * near * (3 - 2 * near)
      updateMouthScale()
      schedule()
    }

    function onDown() {
      pressing = true
      updateMouthScale()
      schedule()
    }

    function onUp() {
      if (!pressing) return
      pressing = false
      updateMouthScale()
      schedule()
    }

    function onLeave() {
      // Return gaze and expression to the original artwork pose (looking up-right at the butterfly).
      pressing = false
      nearSmooth = 0
      target.elx = 0
      target.ely = 0
      target.erx = 0
      target.ery = 0
      target.mx = 0
      target.my = 0
      target.msx = 1
      target.msy = 1
      schedule()
    }

    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(scene)
    addEventListener("scroll", measure, { passive: true })
    addEventListener("pointermove", onMove)
    addEventListener("pointerdown", onDown)
    addEventListener("pointerup", onUp)
    document.documentElement.addEventListener("pointerleave", onLeave)
    return () => {
      ro.disconnect()
      removeEventListener("scroll", measure)
      removeEventListener("pointermove", onMove)
      removeEventListener("pointerdown", onDown)
      removeEventListener("pointerup", onUp)
      document.documentElement.removeEventListener("pointerleave", onLeave)
      cancelAnimationFrame(frame)
    }
  }, [sceneRef])
}

/**
 * Home-only backdrop: the masked mascot scene behind the FramedShell card.
 *
 * Once every layer has loaded the scene fades in (no replay on route changes).
 * Layers follow the pointer at different depths and the mascot's eyes track it.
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
    if (loaded.current >= totalImages) sceneRef.current?.setAttribute("data-ready", "")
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
            {layer.parts ? (
              layer.parts.map((part) => (
                <div key={part.name} className={cn("absolute inset-0", part.className)}>
                  <Image
                    src={`/images/hero/${part.file}`}
                    alt={part.alt ?? ""}
                    fill
                    loading="lazy"
                    onLoad={onLayerLoad}
                    sizes="(max-width: 768px) 100vw, 1480px"
                    className="object-cover object-[60%_center] lg:object-right"
                  />
                </div>
              ))
            ) : (
              <div className={cn("absolute inset-0", layer.className)}>
                <Image
                  src={`/images/hero/${layer.file}`}
                  alt=""
                  fill
                  loading="lazy"
                  onLoad={onLayerLoad}
                  sizes="(max-width: 768px) 100vw, 1480px"
                  className="object-cover object-[60%_center] lg:object-right"
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </>
  )
}
