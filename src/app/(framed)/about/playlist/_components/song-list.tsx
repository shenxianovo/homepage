"use client"

import { ArrowUp, Dices, Headphones, MicVocal, Search } from "lucide-react"
import { useEffect, useMemo, useRef, useState } from "react"
import type { Song } from "#site/content"
import { myVocalRange, playlist } from "@/data/site"
import { platformFor } from "@/lib/platform-icons"
import { cn } from "@/lib/utils"
import { parseRange, planTranspose, type TransposePlan } from "@/lib/vocal-range"
import { RangeBar } from "./range-bar"

const FILTERS = ["all", "direct", "key", "out", "none"] as const
type Filter = (typeof FILTERS)[number]
type Kind = Exclude<Filter, "all">

type Row = Song & { key: string; plan?: TransposePlan; kind: Kind; groupId: string }

const mine = parseRange(myVocalRange)

function kindOf(plan?: TransposePlan): Kind {
  if (!plan) return "none"
  if (!plan.fits) return "out"
  return plan.key === 0 ? "direct" : "key"
}

/** I sing an octave down by default, so only deviations from that get a chip. */
function planChip(plan?: TransposePlan) {
  if (!plan) return { ...playlist.plan.none, highlight: false }
  if (!plan.fits) return { ...playlist.plan.out, highlight: false }
  if (plan.key !== 0) {
    return {
      text: `${plan.key > 0 ? "+" : "−"}${Math.abs(plan.key)}`,
      tip: playlist.plan.keyTip(plan.key, plan.octaveDown),
      highlight: true,
    }
  }
  return plan.octaveDown ? null : { ...playlist.plan.original, highlight: true }
}

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2"

export function SongList({ songs }: { songs: Song[] }) {
  const [query, setQuery] = useState("")
  const [learnedOnly, setLearnedOnly] = useState(false)
  const [filter, setFilter] = useState<Filter>("all")
  const [picked, setPicked] = useState<string | null>(null)
  const [activeGroup, setActiveGroup] = useState<string | null>(null)
  const rootRef = useRef<HTMLDivElement>(null)
  const barRef = useRef<HTMLElement>(null)
  const navRef = useRef<HTMLElement>(null)
  const rowRefs = useRef(new Map<string, HTMLLIElement>())

  // Songs arrive sorted by first artist; ids stay stable across filters.
  const rows = useMemo(() => {
    const groupIds = new Map<string, string>()
    return songs.map((song): Row => {
      const plan = song.range ? planTranspose(song.range, myVocalRange) : undefined
      const artist = song.artist[0]
      if (!groupIds.has(artist)) groupIds.set(artist, `artist-${groupIds.size}`)
      return {
        ...song,
        key: `${song.title}|${song.artist.join(",")}`,
        plan,
        kind: kindOf(plan),
        groupId: groupIds.get(artist) as string,
      }
    })
  }, [songs])

  const searched = useMemo(() => {
    const q = query.trim().toLowerCase()
    return rows.filter((song) => {
      if (learnedOnly && song.status !== "learned") return false
      if (!q) return true
      return (
        song.title.toLowerCase().includes(q) || song.artist.some((a) => a.toLowerCase().includes(q))
      )
    })
  }, [rows, query, learnedOnly])

  const visible = filter === "all" ? searched : searched.filter((song) => song.kind === filter)

  const groups = useMemo(() => {
    const result: { id: string; artist: string; songs: Row[] }[] = []
    for (const song of visible) {
      const last = result.at(-1)
      if (last?.id === song.groupId) last.songs.push(song)
      else result.push({ id: song.groupId, artist: song.artist[0], songs: [song] })
    }
    return result
  }, [visible])

  const pickable = visible.filter((song) => song.status === "learned")

  // Sticky group headers sit right under the toolbar, whose height changes as it wraps.
  useEffect(() => {
    const bar = barRef.current
    const root = rootRef.current
    if (!bar || !root) return
    const observer = new ResizeObserver(() =>
      root.style.setProperty("--bar-h", `${bar.offsetHeight}px`),
    )
    observer.observe(bar)
    return () => observer.disconnect()
  }, [])

  // Highlight the artist whose group is just under the toolbar.
  useEffect(() => {
    const root = rootRef.current
    if (!root || groups.length === 0) return
    const top = (barRef.current?.offsetHeight ?? 64) + 40
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActiveGroup(entry.target.id)
      },
      { rootMargin: `-${top}px 0px -70% 0px` },
    )
    for (const el of root.querySelectorAll("[data-group]")) observer.observe(el)
    return () => observer.disconnect()
  }, [groups])

  // Keep the highlighted artist visible inside the scrolling index.
  useEffect(() => {
    const nav = navRef.current
    const link = activeGroup ? nav?.querySelector<HTMLElement>(`[href="#${activeGroup}"]`) : null
    if (!nav || !link) return
    if (
      link.offsetTop < nav.scrollTop ||
      link.offsetTop + link.offsetHeight > nav.scrollTop + nav.clientHeight
    ) {
      nav.scrollTop = link.offsetTop - nav.clientHeight / 2
    }
  }, [activeGroup])

  const pickRandom = () => {
    if (pickable.length === 0) return
    const key = pickable[Math.floor(Math.random() * pickable.length)].key
    setPicked(key)
    rowRefs.current.get(key)?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
      block: "center",
    })
  }

  const chipClass = (active: boolean) =>
    cn(
      "flex h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 font-medium text-sm transition-colors",
      focusRing,
      active
        ? "bg-primary text-primary-foreground shadow-glow"
        : "border border-border text-muted-foreground hover:bg-muted hover:text-foreground",
    )

  const filterControls = (
    <>
      <fieldset className="flex max-w-full gap-0.5 overflow-x-auto rounded-full border border-border p-[3px] [scrollbar-width:none] md:order-1 md:shrink-0">
        <legend className="sr-only">{playlist.filtersLabel}</legend>
        {FILTERS.map((id) => (
          <button
            key={id}
            type="button"
            aria-pressed={filter === id}
            aria-controls="playlist-songs"
            onClick={() => {
              setFilter(id)
              setPicked(null)
            }}
            className={cn(
              "flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3 font-medium text-sm transition-colors md:h-8",
              focusRing,
              filter === id
                ? "bg-primary-soft text-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {playlist.filters[id]}
            <span className="font-mono text-[11px] text-muted-foreground">
              {id === "all" ? searched.length : searched.filter((s) => s.kind === id).length}
            </span>
          </button>
        ))}
      </fieldset>
      <button
        type="button"
        aria-pressed={learnedOnly}
        aria-controls="playlist-songs"
        onClick={() => {
          setLearnedOnly((v) => !v)
          setPicked(null)
        }}
        className={cn(chipClass(learnedOnly), "md:order-2")}
      >
        <MicVocal aria-hidden="true" className="size-4" />
        {playlist.learnedOnly}
      </button>
    </>
  )

  return (
    <div ref={rootRef}>
      <search
        ref={barRef}
        aria-label={playlist.searchLabel}
        className="sticky top-0 z-20 -mx-6 flex flex-wrap items-center gap-2 border-border border-y bg-card/90 px-6 py-2.5 backdrop-blur-md sm:-mx-10 sm:px-10 md:py-3"
      >
        <div className="flex min-w-0 flex-1 items-center gap-2 md:contents">
          <label className="relative min-w-0 flex-1 md:min-w-56 md:max-w-xs">
            <span className="sr-only">{playlist.searchLabel}</span>
            <Search
              aria-hidden="true"
              className="absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value)
                setPicked(null)
              }}
              aria-controls="playlist-songs"
              placeholder={playlist.searchPlaceholder}
              className="h-10 w-full rounded-full border border-border bg-background py-2 pr-4 pl-10 text-base outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-ring md:text-sm"
            />
          </label>
          <button
            type="button"
            onClick={pickRandom}
            disabled={pickable.length === 0}
            aria-label={playlist.random}
            className={cn(
              chipClass(false),
              "w-10 justify-center px-0 disabled:cursor-not-allowed disabled:opacity-40 md:order-3 md:w-auto md:px-3.5",
            )}
          >
            <Dices aria-hidden="true" className="size-4" />
            <span className="hidden md:inline">{playlist.random}</span>
          </button>
          <a
            href="#playlist-top"
            aria-label={playlist.backToTop}
            className={cn(
              "flex size-10 shrink-0 items-center justify-center rounded-full text-muted-foreground hover:bg-muted md:hidden",
              focusRing,
            )}
          >
            <ArrowUp aria-hidden="true" className="size-4" />
          </a>
        </div>

        <div className="hidden md:contents">{filterControls}</div>

        <p
          role="status"
          className="sr-only text-muted-foreground text-sm md:not-sr-only md:order-4 md:ml-auto"
        >
          {playlist.count(visible.length, rows.length)}
        </p>
      </search>

      {/* Phones keep only the search row sticky; filters are set once, then scroll away. */}
      <div className="mt-3 flex flex-wrap items-center gap-2 md:hidden">{filterControls}</div>

      <div className="mt-2 lg:grid lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-8">
        <nav
          ref={navRef}
          aria-label={playlist.artistsLabel}
          className="sticky top-[calc(var(--bar-h,4rem)+0.5rem)] hidden max-h-[calc(100dvh-var(--bar-h,4rem)-2rem)] self-start overflow-y-auto py-3 text-[13px] [scrollbar-width:thin] lg:block"
        >
          {groups.map((group) => (
            <a
              key={group.id}
              href={`#${group.id}`}
              aria-current={activeGroup === group.id ? "location" : undefined}
              className={cn(
                "flex justify-between gap-2 whitespace-nowrap rounded-md px-2.5 py-1 transition-colors",
                activeGroup === group.id
                  ? "bg-primary-soft font-semibold text-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              <span className="truncate">{group.artist}</span>
              <span className="font-mono text-muted-foreground/70 text-xs">
                {group.songs.length}
              </span>
            </a>
          ))}
        </nav>

        <div id="playlist-songs" className="max-w-5xl">
          {groups.map((group) => (
            <section
              key={group.id}
              id={group.id}
              data-group
              aria-labelledby={`${group.id}-name`}
              className="scroll-mt-[var(--bar-h,4rem)]"
            >
              {/* An opaque band: the frame is translucent over a gradient, so no fill can blend in. */}
              <div className="sticky top-[var(--bar-h,4rem)] z-10 -mx-3 mt-3 flex items-baseline gap-2 rounded-md bg-muted px-3 py-1.5">
                <h2 id={`${group.id}-name`} className="font-bold font-sans text-[15px]">
                  {group.artist}
                </h2>
                <span className="text-muted-foreground text-xs">
                  {playlist.groupCount(group.songs.length)}
                </span>
              </div>
              <ul>
                {group.songs.map((song) => (
                  <SongRow
                    key={song.key}
                    song={song}
                    picked={picked === song.key}
                    rowRef={(el) => {
                      if (el) rowRefs.current.set(song.key, el)
                      else rowRefs.current.delete(song.key)
                    }}
                  />
                ))}
              </ul>
            </section>
          ))}
          {visible.length === 0 ? (
            <p className="py-10 text-muted-foreground">{playlist.empty}</p>
          ) : null}
        </div>
      </div>
    </div>
  )
}

function SongRow({
  song,
  picked,
  rowRef,
}: {
  song: Row
  picked: boolean
  rowRef: (el: HTMLLIElement | null) => void
}) {
  const learning = song.status === "learning"
  const [link, ...moreLinks] = song.links
  const featuring = song.artist.slice(1).join(" × ")
  const chip = planChip(song.plan)
  const plan = song.plan
  const StatusIcon = learning ? Headphones : MicVocal
  // Phones can't hover, so tapping the chip reveals its explanation.
  const [showTip, setShowTip] = useState(false)

  const titleText = (
    <>
      {song.title}
      {featuring ? (
        <span className="ml-2 font-normal text-muted-foreground text-sm">× {featuring}</span>
      ) : null}
      {song.note ? (
        <span className="ml-2 font-normal text-muted-foreground text-sm">{song.note}</span>
      ) : null}
    </>
  )

  return (
    <li
      ref={rowRef}
      className={cn(
        "-mx-3 grid grid-cols-[1rem_minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1 rounded-lg px-3 py-2 transition-colors hover:bg-muted md:min-h-11 md:grid-cols-[1rem_minmax(0,1fr)_13rem_3.5rem] md:py-1",
        picked && "bg-primary-soft outline-1 outline-primary/40 hover:bg-primary-soft",
      )}
    >
      <StatusIcon
        role="img"
        aria-label={learning ? playlist.learning : playlist.learned}
        className={cn("size-3.5", learning ? "text-muted-foreground/70" : "text-primary")}
      />
      <span
        className={cn(
          "flex min-w-0 items-center gap-1.5 font-medium",
          learning && "text-muted-foreground",
        )}
      >
        {link ? (
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            title={playlist.openIn(platformFor(link).label)}
            className={cn(
              "min-w-0 break-words underline-offset-4 hover:text-primary-dark hover:underline md:truncate dark:hover:text-primary",
              focusRing,
            )}
          >
            {titleText}
          </a>
        ) : (
          <span className="min-w-0 break-words md:truncate">{titleText}</span>
        )}
        {moreLinks.map((url) => {
          const platform = platformFor(url)
          return (
            <a
              key={url}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${song.title} — ${platform.label}`}
              className={cn("shrink-0 text-muted-foreground hover:text-foreground", focusRing)}
            >
              <platform.icon className="size-3.5" />
            </a>
          )
        })}
      </span>
      {song.range ? (
        <span className="max-md:col-span-2 max-md:col-start-2 max-md:row-start-2">
          <RangeBar
            mine={mine}
            song={parseRange(song.range)}
            shift={plan?.fits ? plan.shift : 12}
            fits={plan?.fits ?? false}
          />
        </span>
      ) : (
        <span className="max-md:hidden" />
      )}
      {chip ? (
        <button
          type="button"
          title={chip.tip}
          aria-label={`${chip.text}：${chip.tip}`}
          aria-expanded={showTip}
          onClick={() => setShowTip((v) => !v)}
          className={cn(
            "cursor-help justify-self-start whitespace-nowrap rounded-md px-2 py-0.5 text-xs max-md:col-start-3 max-md:row-start-1",
            focusRing,
            chip.highlight ? "bg-warn/25 font-mono font-semibold" : "text-muted-foreground",
          )}
        >
          {chip.text}
        </button>
      ) : (
        <span className="max-md:col-start-3 max-md:row-start-1" />
      )}
      {chip && showTip ? (
        <p className="col-start-2 col-end-[-1] text-muted-foreground text-xs">{chip.tip}</p>
      ) : null}
    </li>
  )
}
