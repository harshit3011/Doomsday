import { Link, useParams } from 'react-router-dom'
import { SpoilerBlock } from '../components/SpoilerBlock'
import { titleBySlug, titles } from '../data/titles'
import { useWatchProgress } from '../hooks/useWatchProgress'
import { formatRuntime, streamingUrl, yearOf } from '../lib/format'
import NotFound from './NotFound'

export default function Summary() {
  const { slug = '' } = useParams()
  const t = titleBySlug(slug)
  const { isWatched, toggle } = useWatchProgress()

  if (!t) return <NotFound />

  const byRelease = [...titles].sort((a, b) => a.releaseDate.localeCompare(b.releaseDate))
  const idx = byRelease.findIndex((x) => x.slug === t.slug)
  const prev = byRelease[idx - 1]
  const next = byRelease[idx + 1]

  return (
    <article className="mx-auto max-w-3xl" aria-labelledby="summary-title">
      <Link to="/summaries" className="text-sm text-moss-300 underline-offset-4 hover:underline">
        ← All summaries
      </Link>

      <header className="mt-4">
        <div className="flex flex-wrap gap-1.5">
          <span
            className={`badge ${t.tier === 'essential' ? 'border-ember/60 bg-ember/10 text-ember' : 'border-iron-600 text-iron-300'}`}
          >
            {t.tier}
          </span>
          <span className="badge border-moss-700 text-moss-300">{t.type}</span>
        </div>
        <h1 id="summary-title" className="mt-3 font-display text-4xl leading-tight tracking-wide uppercase sm:text-6xl">
          {t.title}
        </h1>
        <p className="mt-2 text-iron-400">
          {yearOf(t.releaseDate)} · {formatRuntime(t.runtimeMinutes)}
          {t.episodes ? ` · ${t.episodes} episodes` : ''} · {t.setting}
        </p>
      </header>

      <section aria-labelledby="premise-h" className="card mt-6 p-5 sm:p-6">
        <h2 id="premise-h" className="eyebrow">
          The premise (no spoilers)
        </h2>
        <p className="mt-2 text-lg leading-relaxed">{t.premise}</p>
        <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-iron-800 pt-4 text-sm">
          <label className="flex cursor-pointer items-center gap-2 font-medium">
            <input
              type="checkbox"
              checked={isWatched(t.slug)}
              onChange={() => toggle(t.slug)}
              className="h-5 w-5 cursor-pointer accent-[var(--color-ember)]"
            />
            {isWatched(t.slug) ? 'Watched' : 'Mark watched'}
          </label>
          <a href={streamingUrl(t.title)} target="_blank" rel="noopener noreferrer" className="text-moss-300 underline-offset-4 hover:underline">
            Where to stream (varies by country) ↗
          </a>
        </div>
      </section>

      <SpoilerBlock key={t.slug} className="mt-8" label="full spoilers">
        <section aria-labelledby="recap-h">
          <h2 id="recap-h" className="font-display text-2xl tracking-wide uppercase">
            Full recap
          </h2>
          <div className="mt-3 space-y-4 leading-relaxed text-iron-100">
            {t.spoilers.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </section>

        {t.creditScenes && t.creditScenes.length > 0 && (
          <section aria-labelledby="credits-h" className="mt-8">
            <h2 id="credits-h" className="font-display text-2xl tracking-wide uppercase">
              End-credits scenes
            </h2>
            <ul className="mt-3 space-y-3">
              {t.creditScenes.map((s) => (
                <li key={s.kind} className={`card p-4 ${s.important ? 'border-ember/50' : ''}`}>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="badge border-moss-700 text-moss-300">{s.kind}</span>
                    {s.important && <span className="badge border-ember/60 bg-ember/10 text-ember">The important one</span>}
                  </div>
                  <p className="mt-2 leading-relaxed text-iron-100">{s.summary}</p>
                  {s.whyItMatters && (
                    <p className="mt-3 rounded-lg border-l-2 border-ember bg-ember/5 px-3 py-2 text-sm text-iron-300">
                      <strong className="text-ember">Why it matters for Doomsday:</strong> {s.whyItMatters}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </section>
        )}

        <section aria-labelledby="chars-h" className="mt-8">
          <h2 id="chars-h" className="font-display text-2xl tracking-wide uppercase">
            Key characters
          </h2>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2">
            {t.keyCharacters.map((c) => (
              <li key={c.name} className="card p-4">
                <p className="font-semibold text-moss-300">{c.name}</p>
                <p className="mt-1 text-sm text-iron-300">{c.note}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="threads-h" className="mt-8">
          <h2 id="threads-h" className="font-display text-2xl tracking-wide uppercase">
            Threads that carry into <span className="text-ember">Doomsday</span>
          </h2>
          <ul className="mt-3 space-y-2">
            {t.doomsdayThreads.map((th) => (
              <li key={th} className="rounded-lg border-l-2 border-ember bg-ember/5 px-3 py-2 text-iron-300">
                {th}
              </li>
            ))}
          </ul>
        </section>
      </SpoilerBlock>

      <nav aria-label="More summaries" className="mt-12 flex justify-between gap-4 border-t border-iron-800 pt-6 text-sm">
        {prev ? (
          <Link to={`/summary/${prev.slug}`} className="text-moss-300 hover:text-ember">
            ← {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link to={`/summary/${next.slug}`} className="text-right text-moss-300 hover:text-ember">
            {next.title} →
          </Link>
        )}
      </nav>
    </article>
  )
}
