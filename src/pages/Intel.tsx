import { SpoilerBlock } from '../components/SpoilerBlock'
import { cast, keyFacts, trailers } from '../data/doomsday'
import type { IntelStatus } from '../data/types'

function StatusBadge({ status }: { status: IntelStatus }) {
  return status === 'CONFIRMED' ? (
    <span className="badge border-moss-500 bg-moss-800 text-moss-300">✓ Confirmed</span>
  ) : (
    <span className="badge border-ember/70 bg-ember/10 text-ember">? Rumor</span>
  )
}

export default function Intel() {
  const confirmedFacts = keyFacts.filter((f) => f.status === 'CONFIRMED')
  const rumorFacts = keyFacts.filter((f) => f.status === 'RUMOR')
  const confirmedCast = cast.filter((c) => c.status === 'CONFIRMED')
  const rumoredCast = cast.filter((c) => c.status === 'RUMOR')

  return (
    <div className="space-y-12">
      <header className="max-w-3xl">
        <p className="eyebrow">Briefing · last checked Dec 2, 2026</p>
        <h1 className="mt-2 font-display text-5xl tracking-wide uppercase sm:text-6xl">What We Know</h1>
        <p className="mt-4 text-lg text-iron-300">
          Everything here is labeled. <StatusBadge status="CONFIRMED" /> means it comes from Marvel/Disney or is
          consistently reported by major outlets. <StatusBadge status="RUMOR" /> means it is unofficial, single-source or
          fan-tracked.
        </p>
      </header>

      <section aria-labelledby="facts-h">
        <h2 id="facts-h" className="font-display text-3xl tracking-wide uppercase">
          Key facts
        </h2>
        <dl className="mt-4 grid gap-3 sm:grid-cols-2">
          {confirmedFacts.map((f) => (
            <div key={f.label} className="card p-5">
              <div className="flex items-center justify-between gap-2">
                <dt className="font-semibold text-moss-300">{f.label}</dt>
                <StatusBadge status={f.status} />
              </div>
              <dd className="mt-2 text-iron-100">{f.detail}</dd>
              <dd className="mt-2 text-xs text-iron-400">Source: {f.source}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="cast-h">
        <h2 id="cast-h" className="font-display text-3xl tracking-wide uppercase">
          Cast
        </h2>
        <p className="mt-2 text-iron-400">
          {confirmedCast.length} confirmed. Twenty-seven were revealed in Marvel’s March 26, 2025 chair livestream, and
          more were added later.
        </p>
        <div className="card mt-4 overflow-x-auto">
          <table className="w-full min-w-[36rem] text-left text-sm">
            <caption className="sr-only">Confirmed and rumored Avengers: Doomsday cast</caption>
            <thead className="border-b border-iron-700 text-xs tracking-wider text-iron-400 uppercase">
              <tr>
                <th scope="col" className="px-4 py-3">Actor</th>
                <th scope="col" className="px-4 py-3">Character</th>
                <th scope="col" className="px-4 py-3">Status</th>
                <th scope="col" className="px-4 py-3">Note</th>
              </tr>
            </thead>
            <tbody>
              {[...confirmedCast, ...rumoredCast].map((c) => (
                <tr key={c.actor} className="border-b border-iron-800 last:border-0">
                  <th scope="row" className="px-4 py-2.5 font-semibold">{c.actor}</th>
                  <td className="px-4 py-2.5 text-iron-300">{c.character}</td>
                  <td className="px-4 py-2.5">
                    <StatusBadge status={c.status} />
                  </td>
                  <td className="px-4 py-2.5 text-iron-400">{c.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="trailers-h">
        <h2 id="trailers-h" className="font-display text-3xl tracking-wide uppercase">
          Trailers so far
        </h2>
        <ol className="mt-4 space-y-3">
          {trailers.map((tr) => (
            <li key={tr.name} className="card flex flex-col gap-2 p-5 sm:flex-row sm:items-start sm:gap-6">
              <span className="font-display text-xl tracking-wide text-ember sm:w-36 sm:shrink-0">{tr.date}</span>
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-semibold">{tr.name}</h3>
                  <StatusBadge status={tr.status} />
                </div>
                <p className="mt-1 text-iron-300">{tr.detail}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-3 text-sm text-iron-400">
          Watch trailers on Marvel Entertainment’s official channels. This site doesn’t host or embed any official
          footage.
        </p>
      </section>

      <section aria-labelledby="rumors-h">
        <h2 id="rumors-h" className="font-display text-3xl tracking-wide uppercase">
          Rumors &amp; theories
        </h2>
        <p className="mt-2 text-iron-400">These may hint at plot details, so they stay hidden until you reveal them.</p>
        <SpoilerBlock className="mt-4" label="rumors">
          <ul className="grid gap-3 sm:grid-cols-2">
            {rumorFacts.map((f) => (
              <li key={f.label} className="card p-5">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-semibold text-ember-soft">{f.label}</p>
                  <StatusBadge status={f.status} />
                </div>
                <p className="mt-2 text-iron-100">{f.detail}</p>
                <p className="mt-2 text-xs text-iron-400">Source: {f.source}</p>
              </li>
            ))}
          </ul>
        </SpoilerBlock>
      </section>
    </div>
  )
}
