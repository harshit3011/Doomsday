import { useMemo, useState } from 'react'
import { BingePlanner } from '../components/BingePlanner'
import { Filters, type FilterState } from '../components/Filters'
import { TitleCard } from '../components/TitleCard'
import { titles } from '../data/titles'
import { useWatchProgress } from '../hooks/useWatchProgress'

export default function Homework() {
  const { isWatched, toggle, reset, watched } = useWatchProgress()
  const [filters, setFilters] = useState<FilterState>({ tier: 'all', type: 'all', order: 'release' })

  const visible = useMemo(() => {
    const list = titles.filter(
      (t) => (filters.tier === 'all' || t.tier === filters.tier) && (filters.type === 'all' || t.type === filters.type),
    )
    return list.sort((a, b) =>
      filters.order === 'story' ? a.storyOrder - b.storyOrder : a.releaseDate.localeCompare(b.releaseDate),
    )
  }, [filters])

  return (
    <div className="space-y-8">
      <header className="max-w-3xl">
        <p className="eyebrow">Your watch list</p>
        <h1 className="mt-2 font-display text-5xl tracking-wide uppercase sm:text-6xl">Homework</h1>
        <p className="mt-4 text-lg text-iron-300">
          <strong className="text-iron-100">Essential</strong> titles are Disney+’s official countdown list (14 films
          plus both seasons of Loki). <strong className="text-iron-100">Optional</strong> extras fill in useful
          background. Streaming availability varies by country, so the “Where to stream” links open JustWatch for your
          region.
        </p>
      </header>

      <BingePlanner titles={titles} isWatched={isWatched} />

      <section aria-labelledby="list-title" className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="list-title" className="sr-only">
            Titles
          </h2>
          <Filters state={filters} onChange={setFilters} />
          {watched.length > 0 && (
            <button
              type="button"
              className="text-sm text-iron-400 underline-offset-4 hover:text-iron-100 hover:underline"
              onClick={() => {
                if (window.confirm('Clear all watched progress?')) reset()
              }}
            >
              Reset progress
            </button>
          )}
        </div>

        {filters.order === 'story' && (
          <p className="text-sm text-iron-400">
            Story order follows in-universe events. Titles set on other Earths (the X-Men, Deadpool, the Fantastic
            Four) are placed where they tie into the main story.
          </p>
        )}

        <p className="text-sm text-iron-400" aria-live="polite">
          Showing {visible.length} of {titles.length} titles
        </p>

        {visible.length === 0 ? (
          <p className="card p-6 text-iron-300">No titles match these filters.</p>
        ) : (
          <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((t, i) => (
              <TitleCard
                key={t.slug}
                title={t}
                position={i + 1}
                watched={isWatched(t.slug)}
                onToggle={() => toggle(t.slug)}
              />
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
