import { useState } from 'react'
import { TimelineNode } from '../components/TimelineNode'
import { timeline } from '../data/timeline'

export default function StorySoFar() {
  const [revealed, setRevealed] = useState<Record<string, boolean>>({})
  const allRevealed = timeline.every((n) => revealed[n.id])

  const setAll = (value: boolean) => setRevealed(Object.fromEntries(timeline.map((n) => [n.id, value])))

  return (
    <div>
      <header className="mb-10 max-w-3xl">
        <p className="eyebrow">The road to Doom</p>
        <h1 className="mt-2 font-display text-5xl tracking-wide uppercase sm:text-6xl">The Story So Far</h1>
        <p className="mt-4 text-lg text-iron-300">
          Twelve chapters, from a wartime super-soldier to a multiverse on the edge of collapse. Each chapter shows a
          spoiler-free teaser. Reveal the recap when you’re ready.
        </p>
        <button type="button" className="btn-ghost mt-6" aria-pressed={allRevealed} onClick={() => setAll(!allRevealed)}>
          {allRevealed ? 'Hide all recaps' : 'Reveal all recaps'}
        </button>
      </header>

      <ol aria-label="Timeline" className="max-w-3xl">
        {timeline.map((node, i) => (
          <TimelineNode
            key={node.id}
            node={node}
            index={i}
            isLast={i === timeline.length - 1}
            revealed={!!revealed[node.id]}
            onRevealedChange={(next) => setRevealed((r) => ({ ...r, [node.id]: next }))}
          />
        ))}
      </ol>
    </div>
  )
}
