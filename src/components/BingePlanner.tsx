import { useState } from 'react'
import { RELEASE_DATE } from '../data/doomsday'
import type { Title } from '../data/types'
import { useCountdown } from '../hooks/useCountdown'

const DAY = 86_400_000

interface Props {
  titles: Title[]
  isWatched: (slug: string) => boolean
}

export function BingePlanner({ titles, isWatched }: Props) {
  const [includeOptional, setIncludeOptional] = useState(false)
  const { totalMs, isPast } = useCountdown(RELEASE_DATE)

  const scope = titles.filter((t) => includeOptional || t.tier === 'essential')
  const remaining = scope.filter((t) => !isWatched(t.slug))
  const minutesLeft = remaining.reduce((sum, t) => sum + t.runtimeMinutes, 0)
  const totalMinutes = scope.reduce((sum, t) => sum + t.runtimeMinutes, 0)
  const hoursLeft = minutesLeft / 60
  const daysLeft = Math.max(1, Math.ceil(totalMs / DAY))
  const perDay = hoursLeft / daysLeft
  const pct = totalMinutes === 0 ? 0 : Math.round(((totalMinutes - minutesLeft) / totalMinutes) * 100)

  let verdict: string
  if (minutesLeft === 0) verdict = 'Homework complete. You’re ready for Doom.'
  else if (isPast) verdict = 'It’s out! Watch what you can, or lean on the recaps.'
  else if (perDay <= 1) verdict = 'Very doable: about one episode’s worth a day.'
  else if (perDay <= 2.5) verdict = 'A movie a night keeps you on track.'
  else if (perDay <= 4) verdict = 'Weekend marathons recommended.'
  else verdict = 'Tough schedule. Consider the recaps for some titles.'

  return (
    <section aria-labelledby="planner-title" className="card relative overflow-hidden p-5 sm:p-7">
      <div className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full bg-ember/10 blur-3xl" aria-hidden="true" />
      <div className="relative flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow">Binge planner</p>
          <h2 id="planner-title" className="mt-1 font-display text-3xl tracking-wide uppercase sm:text-4xl">
            {minutesLeft === 0 ? (
              'All caught up'
            ) : isPast ? (
              'Now in theaters'
            ) : (
              <>
                Watch <span className="text-ember">{perDay.toFixed(1)} hrs</span>/day
              </>
            )}
          </h2>
          <p className="mt-2 text-iron-300">
            {hoursLeft.toFixed(1)} hours left ÷ {isPast ? 0 : daysLeft} day{daysLeft === 1 ? '' : 's'} until release.{' '}
            {verdict}
          </p>
        </div>
        <label className="flex cursor-pointer items-center gap-2 text-sm font-medium text-iron-300">
          <input
            type="checkbox"
            checked={includeOptional}
            onChange={(e) => setIncludeOptional(e.target.checked)}
            className="h-5 w-5 cursor-pointer accent-[var(--color-ember)]"
          />
          Include optional extras
        </label>
      </div>

      <div className="relative mt-6">
        <div className="flex justify-between text-xs font-semibold tracking-wider text-iron-400 uppercase">
          <span>
            {scope.length - remaining.length} of {scope.length} watched
          </span>
          <span>{pct}%</span>
        </div>
        <div
          className="mt-2 h-2.5 overflow-hidden rounded-full bg-iron-800"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={pct}
          aria-label="Watch progress"
        >
          <div className="h-full rounded-full bg-gradient-to-r from-moss-500 to-ember transition-[width] duration-500" style={{ width: `${pct}%` }} />
        </div>
      </div>
    </section>
  )
}
