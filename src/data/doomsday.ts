import type { CastMember, IntelItem, TrailerItem } from './types'

/** Release target: midnight local time on release day (month is 0-indexed). */
export const RELEASE_DATE = new Date(2026, 11, 18, 0, 0, 0)

export const keyFacts: IntelItem[] = [
  {
    label: 'Release date',
    detail: 'December 18, 2026 (theatrical). Moved from May 1, 2026, in an announcement on May 22, 2025.',
    status: 'CONFIRMED',
    source: 'Disney release-calendar announcement, widely reported',
  },
  {
    label: 'Directors',
    detail: 'Anthony and Joe Russo, who also directed Infinity War and Endgame.',
    status: 'CONFIRMED',
    source: 'Marvel Studios',
  },
  {
    label: 'Villain',
    detail: 'Robert Downey Jr. plays Victor von Doom / Doctor Doom. Announced at San Diego Comic-Con, July 2024.',
    status: 'CONFIRMED',
    source: 'Marvel Studios SDCC 2024 panel',
  },
  {
    label: 'Title change',
    detail: 'The fifth Avengers film was first announced as "The Kang Dynasty" and was retitled "Doomsday" in July 2024.',
    status: 'CONFIRMED',
    source: 'Marvel Studios SDCC 2024 panel',
  },
  {
    label: 'Sequel',
    detail: 'Avengers: Secret Wars, December 17, 2027, also directed by the Russos.',
    status: 'CONFIRMED',
    source: 'Disney release calendar',
  },
  {
    label: 'Doom is a Tony Stark variant',
    detail: 'A popular fan theory. Marvel has cast Downey as Victor von Doom and has not said whether there is any link to Tony Stark.',
    status: 'RUMOR',
    source: 'Fan speculation and entertainment press',
  },
  {
    label: 'Steve Rogers has a family',
    detail: 'Early teasers appear to show Steve with a baby, and reports name a young actor as Steve’s son. Marvel has not confirmed the role.',
    status: 'RUMOR',
    source: 'Teaser footage and trade reports',
  },
]

/** The 27 names revealed in Marvel’s chair livestream on March 26, 2025. */
const chairReveal: [string, string][] = [
  ['Robert Downey Jr.', 'Victor von Doom / Doctor Doom'],
  ['Chris Hemsworth', 'Thor'],
  ['Anthony Mackie', 'Sam Wilson / Captain America'],
  ['Sebastian Stan', 'Bucky Barnes'],
  ['Tom Hiddleston', 'Loki'],
  ['Paul Rudd', 'Scott Lang / Ant-Man'],
  ['Simu Liu', 'Shang-Chi'],
  ['Letitia Wright', 'Shuri / Black Panther'],
  ['Winston Duke', 'M’Baku'],
  ['Tenoch Huerta Mejía', 'Namor'],
  ['Pedro Pascal', 'Reed Richards / Mister Fantastic'],
  ['Vanessa Kirby', 'Sue Storm / Invisible Woman'],
  ['Joseph Quinn', 'Johnny Storm / Human Torch'],
  ['Ebon Moss-Bachrach', 'Ben Grimm / The Thing'],
  ['Florence Pugh', 'Yelena Belova'],
  ['David Harbour', 'Alexei Shostakov / Red Guardian'],
  ['Wyatt Russell', 'John Walker / U.S. Agent'],
  ['Hannah John-Kamen', 'Ava Starr / Ghost'],
  ['Lewis Pullman', 'Bob Reynolds / Sentry'],
  ['Danny Ramirez', 'Joaquin Torres / Falcon'],
  ['Patrick Stewart', 'Charles Xavier / Professor X'],
  ['Ian McKellen', 'Erik Lehnsherr / Magneto'],
  ['James Marsden', 'Scott Summers / Cyclops'],
  ['Rebecca Romijn', 'Raven Darkhölme / Mystique'],
  ['Alan Cumming', 'Kurt Wagner / Nightcrawler'],
  ['Kelsey Grammer', 'Hank McCoy / Beast'],
  ['Channing Tatum', 'Remy LeBeau / Gambit'],
]

export const cast: CastMember[] = [
  ...chairReveal.map(([actor, character]) => ({
    actor,
    character,
    status: 'CONFIRMED' as const,
    note: 'Chair-reveal livestream, Mar 26, 2025',
  })),
  {
    actor: 'Chris Evans',
    character: 'Steve Rogers',
    status: 'CONFIRMED',
    note: 'Revealed in the first official teaser, Dec 2025',
  },
  {
    actor: 'Hayley Atwell',
    character: 'Peggy Carter',
    status: 'CONFIRMED',
    note: 'Appears in official trailers (which version of Peggy is not stated)',
  },
  {
    actor: 'Hailee Steinfeld',
    character: 'Kate Bishop (reported)',
    status: 'CONFIRMED',
    note: 'Marvel announced her casting in Nov 2026, per news reports. Her role was not stated in what we found',
  },
  {
    actor: 'India Rose Hemsworth',
    character: 'Love',
    status: 'RUMOR',
    note: 'Stated by Chris Hemsworth in an interview, not by Marvel',
  },
  {
    actor: 'Owen Wilson',
    character: 'Mobius',
    status: 'RUMOR',
    note: 'Listed by fan trackers, no official casting announcement found',
  },
  {
    actor: 'Kathryn Newton',
    character: 'Cassie Lang',
    status: 'RUMOR',
    note: 'Listed by fan trackers, no official casting announcement found',
  },
  {
    actor: 'Mark Ruffalo',
    character: 'Bruce Banner / Hulk',
    status: 'RUMOR',
    note: 'Not officially announced for Doomsday',
  },
  {
    actor: 'Sandra Hüller',
    character: 'Unknown',
    status: 'RUMOR',
    note: 'A cameo reported by trade press, not confirmed by Marvel',
  },
]

export const trailers: TrailerItem[] = [
  {
    date: 'Dec 2025',
    name: 'Teaser run in theaters',
    detail:
      'A series of short teasers ran in theaters ahead of Avatar: Fire and Ash and were later posted online. The first one confirmed Chris Evans’ return as Steve Rogers.',
    status: 'CONFIRMED',
  },
  {
    date: 'Jul 2026',
    name: 'First full trailer',
    detail: 'Released around San Diego Comic-Con.',
    status: 'CONFIRMED',
  },
  {
    date: 'Aug 2026',
    name: 'D23 special look',
    detail: 'Shown at the Disney Entertainment Showcase at D23.',
    status: 'CONFIRMED',
  },
  {
    date: 'Oct–Nov 2026',
    name: 'TV spots & featurettes',
    detail: 'Several short TV spots, a cinema “silence your phones” spot and a featurette. Some smaller clips were posted by regional or partner accounts.',
    status: 'CONFIRMED',
  },
  {
    date: 'Nov 23, 2026',
    name: 'Final trailer',
    detail: 'A roughly three-minute final trailer from Marvel Studios.',
    status: 'CONFIRMED',
  },
]

export const disneyPlusCollection = {
  name: 'Countdown to Avengers: Doomsday',
  launched: 'August 2026',
  count: '14 films + 1 series',
  totalHours: 'about 41–42 hours',
}
