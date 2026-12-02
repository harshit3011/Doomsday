import { useEffect } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { Logo } from './Logo'

const links = [
  { to: '/', label: 'Countdown', end: true },
  { to: '/story', label: 'Story So Far' },
  { to: '/homework', label: 'Homework' },
  { to: '/summaries', label: 'Summaries' },
  { to: '/intel', label: 'Doomsday Intel' },
]

export function Layout() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#main"
        className="sr-only z-50 rounded bg-ember px-4 py-2 font-semibold text-void focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-40 border-b border-iron-800 bg-void/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3">
          <NavLink to="/" className="flex shrink-0 items-center gap-2" aria-label="Doomsday Prep home">
            <Logo className="h-7 w-7" />
            <span className="font-display text-lg tracking-wider uppercase">
              Doomsday <span className="text-ember">Prep</span>
            </span>
          </NavLink>
          <nav aria-label="Main" className="-mx-1 min-w-0 flex-1 overflow-x-auto">
            <ul className="flex w-max gap-1 px-1 md:ml-auto">
              {links.map((l) => (
                <li key={l.to}>
                  <NavLink
                    to={l.to}
                    end={l.end}
                    className={({ isActive }) =>
                      `block rounded-full px-3 py-1.5 text-sm font-medium whitespace-nowrap transition-colors ${
                        isActive
                          ? 'bg-moss-800 text-ember'
                          : 'text-iron-300 hover:bg-moss-900 hover:text-iron-100'
                      }`
                    }
                  >
                    {l.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main id="main" className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:py-12">
        <Outlet />
      </main>

      <footer className="border-t border-iron-800 bg-void/80">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-sm text-iron-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            <strong className="text-iron-300">Unofficial fan project. Not affiliated with Marvel or Disney.</strong>
          </p>
          <p>All summaries are original writing. Facts checked December 2026 and may change.</p>
        </div>
      </footer>
    </div>
  )
}
