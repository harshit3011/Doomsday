/** Original mark: two overlapping worlds, an "incursion". */
export function Logo({ className = 'h-8 w-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <circle cx="26" cy="32" r="15" fill="none" stroke="var(--color-moss-500)" strokeWidth="4" />
      <circle cx="38" cy="32" r="15" fill="none" stroke="var(--color-ember)" strokeWidth="4" />
    </svg>
  )
}
