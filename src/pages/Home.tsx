import { Link } from 'react-router-dom'
import { CountdownHero } from '../components/CountdownHero'
import { disneyPlusCollection, RELEASE_DATE } from '../data/doomsday'
import { titles } from '../data/titles'
import { useWatchProgress } from '../hooks/useWatchProgress'

const sections = [
  {
    to: '/story',
    title: 'The Story So Far',
    body: 'From the Infinity Saga to the multiverse cracking open: the chain of events that leads to Doom, in twelve spoiler-gated chapters.',
  },
  {
    to: '/homework',
    title: 'Homework',
    body: 'The Disney+ countdown list plus optional extras, with watch tracking and a binge planner that tells you how much to watch each day.',
  },
  {
    to: '/summaries',
    title: 'Summaries',
    body: 'Short refreshers for every title. Spoiler-free by default, with full recaps one click away.',
  },
  {
    to: '/intel',
    title: 'Doomsday Intel',
    body: 'Cast, dates and trailers, each clearly labeled as confirmed or rumor.',
  },
]

export default function Home() {
  const { watched } = useWatchProgress()
  const essentials = titles.filter((t) => t.tier === 'essential')
  const doneEssentials = essentials.filter((t) => watched.includes(t.slug)).length

  return (
    <div className="space-y-12">
      <CountdownHero target={RELEASE_DATE} />

      <section aria-labelledby="progress-title" className="card flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div>
          <h2 id="progress-title" className="font-display text-2xl tracking-wide uppercase">
            Your progress: <span className="text-ember">{doneEssentials}</span>
            <span className="text-iron-400"> / {essentials.length}</span> essentials
          </h2>
          <p className="mt-1 text-sm text-iron-400">
            Disney+’s official “{disneyPlusCollection.name}” collection has {disneyPlusCollection.count},{' '}
            {disneyPlusCollection.totalHours} in total. Progress is saved in this browser only.
          </p>
        </div>
        <Link to="/homework" className="btn-ghost shrink-0">
          Open the planner
        </Link>
      </section>

      <section aria-labelledby="explore-title">
        <h2 id="explore-title" className="sr-only">
          Explore
        </h2>
        <ul className="grid gap-4 sm:grid-cols-2">
          {sections.map((s) => (
            <li key={s.to}>
              <Link to={s.to} className="card group block h-full p-6 transition-colors hover:border-moss-500/70">
                <h3 className="font-display text-2xl tracking-wide uppercase group-hover:text-ember">
                  {s.title} <span aria-hidden="true">→</span>
                </h3>
                <p className="mt-2 text-iron-300">{s.body}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <p className="rounded-xl border border-moss-800 bg-moss-900/40 p-4 text-sm text-iron-300">
        <strong className="text-moss-300">Spoiler-safe by default.</strong> Everything beyond a title’s basic premise is
        blurred until you choose to reveal it.
      </p>
    </div>
  )
}
