export type TitleType = 'movie' | 'series'
export type Tier = 'essential' | 'optional'

export interface KeyCharacter {
  name: string
  note: string
}

export interface CreditScene {
  kind: 'mid-credits' | 'post-credits'
  summary: string
  /** Marks the scene that sets up Doomsday. */
  important?: boolean
  whyItMatters?: string
}

export interface Title {
  slug: string
  title: string
  /** ISO date of first release (US theatrical / Disney+ premiere). */
  releaseDate: string
  type: TitleType
  tier: Tier
  /** Approximate runtime in minutes (for series: the whole season). */
  runtimeMinutes: number
  episodes?: number
  /** Position in Disney+'s "Countdown to Avengers: Doomsday" collection, if listed. */
  disneyPlusOrder?: number
  /** In-universe story order across this guide (1 = earliest). */
  storyOrder: number
  /** Short note on when/where the story is set. */
  setting: string
  /** Spoiler-free premise: basic setup only. */
  premise: string
  /** Detailed plot recap (spoilers). One string per paragraph. */
  spoilers: string[]
  /** Structured end-credits scenes (spoilers), where they set up Doomsday. */
  creditScenes?: CreditScene[]
  keyCharacters: KeyCharacter[]
  /** Threads that carry into Doomsday (may reference this title's ending). */
  doomsdayThreads: string[]
}

export interface TimelineNode {
  id: string
  era: string
  heading: string
  /** Title slugs this chapter is drawn from. */
  sources: string[]
  /** One spoiler-free line shown by default. */
  teaser: string
  /** 2–3 sentence recap (spoilers). */
  recap: string
  whyItMatters: string
  /** Caveat shown with the recap (spoilers). */
  note?: string
}

export type IntelStatus = 'CONFIRMED' | 'RUMOR'

export interface IntelItem {
  label: string
  detail: string
  status: IntelStatus
  /** Where the information comes from, in plain words. */
  source: string
}

export interface CastMember {
  actor: string
  character: string
  status: IntelStatus
  note?: string
}

export interface TrailerItem {
  date: string
  name: string
  detail: string
  status: IntelStatus
}
