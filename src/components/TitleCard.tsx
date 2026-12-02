import { Link } from 'react-router-dom'
import type { Title } from '../data/types'
import { formatRuntime, streamingUrl, yearOf } from '../lib/format'

interface Props {
  title: Title
  position: number
  watched: boolean
  onToggle: () => void
}

export function TitleCard({ title: t, position, watched, onToggle }: Props) {
  const checkboxId = `watched-${t.slug}`
  return (
    <li className={`card flex flex-col p-5 transition-opacity ${watched ? 'opacity-70' : ''}`}>
      <div className="flex items-start gap-3">
        <span className="font-display text-3xl leading-none text-iron-600 tabular-nums" aria-hidden="true">
          {String(position).padStart(2, '0')}
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="font-display text-xl leading-tight tracking-wide uppercase">
            <Link to={`/summary/${t.slug}`} className="hover:text-ember">
              {t.title}
            </Link>
          </h3>
          <p className="mt-1 text-sm text-iron-400">
            {yearOf(t.releaseDate)} · {formatRuntime(t.runtimeMinutes)}
            {t.episodes ? ` · ${t.episodes} episodes` : ''}
          </p>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        <span
          className={`badge ${
            t.tier === 'essential' ? 'border-ember/60 bg-ember/10 text-ember' : 'border-iron-600 text-iron-300'
          }`}
        >
          {t.tier}
        </span>
        <span className="badge border-moss-700 text-moss-300">{t.type}</span>
        {t.disneyPlusOrder && (
          <span className="badge border-iron-700 text-iron-400" title="Position in Disney+'s Countdown collection">
            Disney+ list #{t.disneyPlusOrder}
          </span>
        )}
      </div>

      <p className="mt-3 flex-1 text-sm leading-relaxed text-iron-300">{t.premise}</p>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-iron-800 pt-4">
        <label htmlFor={checkboxId} className="flex cursor-pointer items-center gap-2 text-sm font-medium">
          <input
            id={checkboxId}
            type="checkbox"
            checked={watched}
            onChange={onToggle}
            className="h-5 w-5 cursor-pointer rounded accent-[var(--color-ember)]"
          />
          {watched ? 'Watched' : 'Mark watched'}
        </label>
        <div className="flex gap-3 text-sm">
          <Link to={`/summary/${t.slug}`} className="text-moss-300 underline-offset-4 hover:underline">
            Summary
          </Link>
          <a
            href={streamingUrl(t.title)}
            target="_blank"
            rel="noopener noreferrer"
            className="text-moss-300 underline-offset-4 hover:underline"
          >
            Where to stream<span className="sr-only"> {t.title} (opens JustWatch in a new tab)</span> ↗
          </a>
        </div>
      </div>
    </li>
  )
}
