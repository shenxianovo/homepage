/**
 * Pitch math for the playlist page. Notes are written like "G3" or "A#5"
 * (accidentals as sharps only — that's what the songs.yaml schema enforces).
 */

const NOTE_OFFSETS: Record<string, number> = {
  C: 0,
  D: 2,
  E: 4,
  F: 5,
  G: 7,
  A: 9,
  B: 11,
}

/** Absolute semitone index of a note like "G3" (C0 = 0). "#" is +1, so B#5 = C6. */
export function parseNote(note: string): number {
  const match = note.match(/^([A-G])(#?)(\d)$/)
  if (!match) throw new Error(`Bad note: ${note}`)
  return Number(match[3]) * 12 + NOTE_OFFSETS[match[1]] + (match[2] ? 1 : 0)
}

/** Parses "G3-E5" into absolute semitone bounds. */
export function parseRange(range: string): { low: number; high: number } {
  const [low, high] = range.split("-").map(parseNote)
  return { low, high }
}

/**
 * How to fit a song into my range at karaoke. `octaveDown` is sung by me
 * (keeps the key, still sounds like the song); `key` is set on the machine,
 * negative for down. The song lands `shift` semitones lower overall.
 */
export type TransposePlan =
  | { fits: true; octaveDown: boolean; key: number; shift: number }
  | { fits: false }

/** Karaoke machines go at most 6 keys either way; beyond that you sing an octave down. */
const MAX_KEY = 6

/**
 * Finds the shift that fits `songRange` inside `myRange`. Key-preserving
 * options win over any machine key change: original, then octave down. After
 * that the smallest machine key change wins (±k is the same distance on the
 * machine), preferring no octave, then octave down corrected back up by k
 * (a bare octave overshoots the low end), then octave down plus k down.
 */
export function planTranspose(songRange: string, myRange: string): TransposePlan {
  const song = parseRange(songRange)
  const mine = parseRange(myRange)

  const fitsWith = (shift: number) => song.high - shift <= mine.high && song.low - shift >= mine.low
  const candidates: { octaveDown: boolean; key: number }[] = [
    { octaveDown: false, key: 0 },
    { octaveDown: true, key: 0 },
  ]
  for (let k = 1; k <= MAX_KEY; k++) {
    candidates.push(
      { octaveDown: false, key: -k },
      { octaveDown: true, key: k },
      { octaveDown: true, key: -k },
    )
  }
  for (const { octaveDown, key } of candidates) {
    const shift = (octaveDown ? 12 : 0) - key
    if (fitsWith(shift)) return { fits: true, octaveDown, key, shift }
  }
  return { fits: false }
}
