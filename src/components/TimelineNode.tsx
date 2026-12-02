import { Link } from 'react-router-dom'
import { titleBySlug } from '../data/titles'
import type { TimelineNode as Node } from '../data/types'
import { SpoilerBlock } from './SpoilerBlock'

interface Props {
  node: Node
  index: number
  isLast: boolean
  revealed: boolean
  onRevealedChange: (next: boolean) => void
}

export function TimelineNode({ node, index, isLast, revealed, onRevealedChange }: Props) {
  const final = node.sources.length === 0
  return (
    <li className="relative grid grid-cols-[2.5rem_1fr] gap-4 sm:grid-cols-[3rem_1fr] sm:gap-6">
      {/* rail */}
      <div className="relative flex justify-center" aria-hidden="true">
        {!isLast && <span className="absolute top-10 bottom-[-2rem] w-px bg-gradient-to-b from-moss-500/70 to-moss-800/30" />}
        <span
          className={`relative z-10 flex h-10 w-10 items-center justify-center rounded-full border font-display text-sm sm:h-12 sm:w-12 sm:text-base ${
            final ? 'border-ember bg-ember text-void' : 'border-moss-500/70 bg-moss-900 text-moss-300'
          }`}
        >
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      <article className={`card mb-8 p-5 sm:p-6 ${final ? 'border-ember/50' : ''}`} aria-labelledby={`tl-${node.id}`}>
        <p className="eyebrow">{node.era}</p>
        <h2 id={`tl-${node.id}`} className="mt-1 font-display text-2xl tracking-wide uppercase sm:text-3xl">
          {node.heading}
        </h2>
        <p className="mt-3 text-iron-300">{node.teaser}</p>

        {node.sources.length > 0 && (
          <p className="mt-3 flex flex-wrap items-center gap-2 text-sm text-iron-400">
            <span>From:</span>
            {node.sources.map((slug) => {
              const t = titleBySlug(slug)
              return t ? (
                <Link
                  key={slug}
                  to={`/summary/${slug}`}
                  className="badge border-moss-700 text-moss-300 normal-case tracking-normal hover:border-moss-500"
                >
                  {t.title}
                </Link>
              ) : null
            })}
          </p>
        )}

        <SpoilerBlock
          className="mt-4"
          label="recap"
          revealed={revealed}
          onRevealedChange={onRevealedChange}
        >
          <p className="leading-relaxed text-iron-100">{node.recap}</p>
          <p className="mt-3 rounded-lg border-l-2 border-ember bg-ember/5 px-3 py-2 text-sm text-iron-300">
            <strong className="text-ember">Why it matters for Doomsday:</strong> {node.whyItMatters}
          </p>
          {node.note && (
            <p className="mt-3 text-sm text-iron-400">
              <span className="badge mr-2 border-iron-600 text-iron-300">Note</span>
              {node.note}
            </p>
          )}
        </SpoilerBlock>
      </article>
    </li>
  )
}
