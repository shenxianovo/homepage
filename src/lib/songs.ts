import { songs } from "#site/content"

/**
 * All songs sorted by first artist then title, so the playlist can group
 * consecutive songs by `artist[0]` regardless of the order in songs.yaml.
 */
export function getSongs() {
  return [...songs].sort(
    (a, b) => a.artist[0].localeCompare(b.artist[0], "ja") || a.title.localeCompare(b.title, "ja"),
  )
}
