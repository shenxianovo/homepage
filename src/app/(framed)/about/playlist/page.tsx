import { PageHeading } from "@/components/layout/page-heading"
import { myVocalRange, playlist } from "@/data/site"
import { pageMetadata } from "@/lib/metadata"
import { getSongs } from "@/lib/songs"
import { cn } from "@/lib/utils"
import { rangeSwatch } from "./_components/range-bar"
import { SongList } from "./_components/song-list"

export const metadata = pageMetadata({
  title: playlist.title,
  path: "/about/playlist",
  description: playlist.metaDescription,
})

const legend = [
  { label: playlist.legend.mine, swatch: rangeSwatch.mine },
  { label: playlist.legend.original, swatch: rangeSwatch.original },
  { label: playlist.legend.shifted, swatch: rangeSwatch.shifted },
]

export default function PlaylistPage() {
  const songs = getSongs()

  return (
    <>
      <div
        id="playlist-top"
        className="flex flex-col gap-5 md:flex-row md:flex-wrap md:items-end md:justify-between"
      >
        <div className="flex flex-col gap-3">
          <PageHeading title={playlist.title} />
          <p className="max-w-xl text-muted-foreground leading-relaxed">{playlist.description}</p>
        </div>
        <div className="rounded-lg border border-border bg-card px-4 py-3 text-muted-foreground text-sm">
          <p>
            {playlist.rangeLabel} <b className="font-mono text-foreground">{myVocalRange}</b>，
            {playlist.rangeNote}
          </p>
          <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs">
            {legend.map((item) => (
              <li key={item.label} className="flex items-center gap-1.5">
                <span aria-hidden="true" className={cn("inline-block h-1.5 w-4", item.swatch)} />
                {item.label}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-6 md:mt-8">
        <SongList songs={songs} />
      </div>
    </>
  )
}
