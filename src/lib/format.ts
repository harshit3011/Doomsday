export function formatRuntime(minutes: number): string {
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  if (h === 0) return `${m}m`
  return m === 0 ? `${h}h` : `${h}h ${m}m`
}

export const yearOf = (isoDate: string) => isoDate.slice(0, 4)

/**
 * JustWatch search link for the viewer's likely country (from the browser locale).
 * Streaming availability differs by country, so this is a best guess, not a promise.
 */
export function streamingUrl(title: string): string {
  let region = 'us'
  try {
    const locale = new Intl.Locale(navigator.language)
    const r = (locale.region ?? locale.maximize().region ?? 'US').toLowerCase()
    region = r === 'gb' ? 'uk' : r
  } catch {
    // fall back to US
  }
  return `https://www.justwatch.com/${region}/search?q=${encodeURIComponent(title)}`
}
