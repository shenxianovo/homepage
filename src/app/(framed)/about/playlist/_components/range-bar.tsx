import { cn } from "@/lib/utils"
import { parseNote } from "@/lib/vocal-range"

// Fixed scale for every bar so rows compare at a glance.
const SCALE_LOW = parseNote("C2")
const SCALE_HIGH = parseNote("C6")

function position(note: number) {
  return Math.max(0, Math.min(100, ((note - SCALE_LOW) / (SCALE_HIGH - SCALE_LOW)) * 100))
}

function span(low: number, high: number) {
  const left = position(low)
  return { left: `${left}%`, width: `${position(high) - left}%` }
}

/** Swatches shared by the bars and their legend. */
export const rangeSwatch = {
  mine: "rounded bg-primary-soft outline-1 outline-primary/45 outline-dashed",
  original: "rounded-full bg-muted-foreground/40",
  shifted: "rounded-full bg-primary",
  outOfRange: "rounded-full bg-destructive/60",
}

type Range = { low: number; high: number }

/**
 * One row's range picture: my range as a dashed box, the song where I'd sing
 * it (green, red if it still sticks out), and the original pitch in grey when
 * it was moved.
 */
export function RangeBar({
  mine,
  song,
  shift,
  fits,
}: {
  mine: Range
  song: Range
  shift: number
  fits: boolean
}) {
  return (
    <span aria-hidden="true" className="relative block h-[18px] w-full">
      <span className="absolute inset-x-0 top-2 h-0.5 rounded-full bg-border" />
      <span
        className={cn("absolute top-[3px] h-3", rangeSwatch.mine)}
        style={span(mine.low, mine.high)}
      />
      {shift !== 0 ? (
        <span
          className={cn("absolute top-[7px] h-1", rangeSwatch.original)}
          style={span(song.low, song.high)}
        />
      ) : null}
      <span
        className={cn(
          "absolute top-1.5 h-1.5",
          fits ? rangeSwatch.shifted : rangeSwatch.outOfRange,
        )}
        style={span(song.low - shift, song.high - shift)}
      />
    </span>
  )
}
