import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl py-16 text-center">
      <p className="eyebrow">Error 404</p>
      <h1 className="mt-2 font-display text-5xl tracking-wide uppercase">Pruned from the timeline</h1>
      <p className="mt-4 text-iron-300">This page doesn’t exist in any universe we know of.</p>
      <Link to="/" className="btn-primary mt-8">
        Back to the countdown
      </Link>
    </div>
  )
}
