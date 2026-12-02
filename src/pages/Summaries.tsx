import { Link } from 'react-router-dom'
import { titles } from '../data/titles'
import { yearOf } from '../lib/format'

export default function Summaries() {
  const sorted = [...titles].sort((a, b) => a.releaseDate.localeCompare(b.releaseDate))
  return (
    <div>
      <header className="mb-8 max-w-3xl">
        <p className="eyebrow">Refreshers</p>
        <h1 className="mt-2 font-display text-5xl tracking-wide uppercase sm:text-6xl">Summaries</h1>
        <p className="mt-4 text-lg text-iron-300">
          Pick a title for a spoiler-free premise, then reveal the full recap, key characters and the threads that carry
          into Doomsday.
        </p>
      </header>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {sorted.map((t) => (
          <li key={t.slug}>
            <Link
              to={`/summary/${t.slug}`}
              className="card group flex h-full items-center justify-between gap-3 p-4 transition-colors hover:border-moss-500/70"
            >
              <span>
                <span className="block font-semibold group-hover:text-ember">{t.title}</span>
                <span className="text-sm text-iron-400">
                  {yearOf(t.releaseDate)} · {t.type} · {t.tier}
                </span>
              </span>
              <span aria-hidden="true" className="text-iron-600 group-hover:text-ember">
                →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
