import { useId, useState, type ReactNode } from 'react'

interface SpoilerBlockProps {
  children: ReactNode
  /** What's hidden, e.g. "full plot recap". */
  label?: string
  /** Controlled mode: pass revealed + onRevealedChange. */
  revealed?: boolean
  onRevealedChange?: (next: boolean) => void
  className?: string
}

/**
 * Blurs its content until the reader opts in. While hidden, the content is `inert`,
 * so screen readers and keyboard focus skip it as well.
 */
export function SpoilerBlock({ children, label = 'spoilers', revealed, onRevealedChange, className = '' }: SpoilerBlockProps) {
  const [internal, setInternal] = useState(false)
  const isRevealed = revealed ?? internal
  const id = useId()

  const toggle = () => {
    const next = !isRevealed
    if (onRevealedChange) onRevealedChange(next)
    if (revealed === undefined) setInternal(next)
  }

  return (
    <div className={`relative ${className}`}>
      <button
        type="button"
        onClick={toggle}
        aria-expanded={isRevealed}
        aria-controls={id}
        className={`mb-3 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold tracking-wider uppercase transition-colors ${
          isRevealed
            ? 'border-iron-600 text-iron-300 hover:border-iron-400'
            : 'border-ember/60 bg-ember/10 text-ember hover:bg-ember/20'
        }`}
      >
        <EyeIcon open={isRevealed} />
        {isRevealed ? `Hide ${label}` : `Reveal ${label}`}
      </button>
      <div
        id={id}
        inert={!isRevealed}
        aria-hidden={!isRevealed}
        className={`spoiler-transition ${isRevealed ? '' : 'spoiler-hidden'}`}
      >
        {children}
      </div>
    </div>
  )
}

function EyeIcon({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
      {!open && <path d="M3 3l18 18" />}
    </svg>
  )
}
