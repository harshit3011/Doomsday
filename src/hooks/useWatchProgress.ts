import { useCallback, useSyncExternalStore } from 'react'

const STORAGE_KEY = 'doomsday-prep:watched:v1'
const listeners = new Set<() => void>()

let cache: string[] = read()

function read(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const parsed: unknown = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : []
  } catch {
    return []
  }
}

function write(next: string[]) {
  cache = next
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  } catch {
    // Storage unavailable (private mode / quota): keep in-memory state only.
  }
  listeners.forEach((l) => l())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  // Keep multiple open tabs in sync.
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) {
      cache = read()
      listener()
    }
  }
  window.addEventListener('storage', onStorage)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('storage', onStorage)
  }
}

/** Watched-title progress, persisted to localStorage and shared across components. */
export function useWatchProgress() {
  const watched = useSyncExternalStore(subscribe, () => cache, () => cache)

  const isWatched = useCallback((slug: string) => watched.includes(slug), [watched])

  const toggle = useCallback((slug: string) => {
    write(cache.includes(slug) ? cache.filter((s) => s !== slug) : [...cache, slug])
  }, [])

  const reset = useCallback(() => write([]), [])

  return { watched, isWatched, toggle, reset }
}
