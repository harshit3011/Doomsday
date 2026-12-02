import { Link } from 'react-router-dom'
import { useCountdown } from '../hooks/useCountdown'

function Unit({ value, label }: { value: number; label: string }) {
  const text = String(value).padStart(2, '0')
  return (
    <div className="card flex min-w-0 flex-1 flex-col items-center px-2 py-4 sm:px-4 sm:py-6">
      <span className="flex overflow-hidden font-display text-5xl leading-none tabular-nums sm:text-7xl md:text-8xl">
        {text.split('').map((d, i) => (
          // Keying on the digit value remounts it on change, which replays the flip animation.
          <span key={`${i}-${d}`} className="digit-anim inline-block">
            {d}
          </span>
        ))}
      </span>
      <span className="mt-2 text-[0.65rem] font-semibold tracking-[0.3em] text-iron-400 uppercase sm:text-xs">
        {label}
      </span>
    </div>
  )
}

function Incursion() {
  return (
    <svg
      viewBox="0 0 400 400"
      className="pointer-events-none absolute -top-24 -right-24 h-[28rem] w-[28rem] opacity-70 sm:-right-10"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="g-a" cx="40%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#3fae78" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#0a140f" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="g-b" cx="60%" cy="60%" r="60%">
          <stop offset="0%" stopColor="#f0b44c" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#0a140f" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="170" cy="190" r="120" fill="url(#g-a)" className="glow" />
      <circle cx="240" cy="210" r="110" fill="url(#g-b)" />
      <g className="orbit">
        <circle cx="200" cy="200" r="170" fill="none" stroke="#3fae78" strokeOpacity="0.25" strokeDasharray="2 10" />
        <circle cx="200" cy="200" r="140" fill="none" stroke="#f0b44c" strokeOpacity="0.2" strokeDasharray="40 14 4 14" />
        <circle cx="370" cy="200" r="4" fill="#f0b44c" />
      </g>
    </svg>
  )
}

export function CountdownHero({ target }: { target: Date }) {
  const { days, hours, minutes, seconds, isPast } = useCountdown(target)
  const dateLabel = target.toLocaleDateString(undefined, {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden rounded-3xl border border-iron-800 bg-abyss/60 px-5 py-10 sm:px-10 sm:py-16">
      <Incursion />
      <div className="relative">
        <p className="eyebrow">Avengers: Doomsday · Unofficial countdown</p>

        {isPast ? (
          <>
            <h1 id="hero-title" className="mt-3 font-display text-5xl leading-[0.95] tracking-wide uppercase sm:text-7xl">
              Doomsday is <span className="text-ember">here</span>
            </h1>
            <p className="mt-4 max-w-xl text-lg text-iron-300">
              Now in theaters. Finished your homework? Grab a seat. Still behind? The recaps are here for you.
            </p>
          </>
        ) : (
          <>
            <h1 id="hero-title" className="mt-3 font-display text-5xl leading-[0.95] tracking-wide uppercase sm:text-7xl">
              Doom arrives <span className="text-ember">in</span>
            </h1>
            <div
              role="timer"
              aria-label={`${days} days, ${hours} hours, ${minutes} minutes until release`}
              className="mt-8 flex gap-2 sm:gap-4"
            >
              <Unit value={days} label="Days" />
              <Unit value={hours} label="Hours" />
              <Unit value={minutes} label="Minutes" />
              <Unit value={seconds} label="Seconds" />
            </div>
            <p className="mt-5 text-sm text-iron-400">
              Counting down to midnight on <time dateTime="2026-12-18">{dateLabel}</time>, in your local time zone.
              Showtimes vary by country.
            </p>
          </>
        )}

        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/homework" className="btn-primary">
            Start the homework
          </Link>
          <Link to="/story" className="btn-ghost">
            Catch up on the story
          </Link>
        </div>
      </div>
    </section>
  )
}
