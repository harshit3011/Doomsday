import { useEffect, useState } from 'react'

export interface Countdown {
  days: number
  hours: number
  minutes: number
  seconds: number
  /** Milliseconds remaining (0 once the target has passed). */
  totalMs: number
  isPast: boolean
}

const MS = { s: 1000, m: 60_000, h: 3_600_000, d: 86_400_000 }

export function getCountdown(target: Date, now: number = Date.now()): Countdown {
  const totalMs = Math.max(0, target.getTime() - now)
  return {
    days: Math.floor(totalMs / MS.d),
    hours: Math.floor((totalMs % MS.d) / MS.h),
    minutes: Math.floor((totalMs % MS.h) / MS.m),
    seconds: Math.floor((totalMs % MS.m) / MS.s),
    totalMs,
    isPast: totalMs === 0,
  }
}

/**
 * Live countdown to `targetDate`. Ticks once per second, aligned to the wall-clock second,
 * and stops ticking once the date has passed.
 */
export function useCountdown(targetDate: Date): Countdown {
  const targetMs = targetDate.getTime()
  const [state, setState] = useState(() => getCountdown(targetDate))

  useEffect(() => {
    const target = new Date(targetMs)
    let timer: number | undefined

    const tick = () => {
      const next = getCountdown(target)
      setState(next)
      if (!next.isPast) {
        // Align to the next whole second so digits flip in sync with the clock.
        timer = window.setTimeout(tick, 1000 - (Date.now() % 1000) + 5)
      }
    }
    tick()
    return () => window.clearTimeout(timer)
  }, [targetMs])

  return state
}
