# Doomsday Prep

An unofficial fan-made guide for catching up on the MCU before **Avengers: Doomsday** (December 18, 2026).
Unofficial fan project. Not affiliated with Marvel or Disney.

**Live site:** https://doomsday-prep-nine.vercel.app

## Stack
React 19 + Vite + TypeScript, Tailwind CSS v4, React Router. No backend: all content lives in `src/data/`.

```bash
npm install
npm run dev      # local dev server
npm run build    # type-check + production build into dist/
```

## Deploying
Static site. `vercel.json` (Vercel) and `public/_redirects` (Netlify) rewrite every route to `index.html`
so deep links like `/summary/thunderbolts` work.

## Structure
- `src/data/`: `types.ts` (interfaces), `titles.ts` (watch list and summaries), `timeline.ts`, `doomsday.ts` (release date, cast, trailers, rumors)
- `src/hooks/`: `useCountdown(targetDate)`, `useWatchProgress()` (localStorage, synced across tabs)
- `src/components/`: `CountdownHero`, `TimelineNode`, `TitleCard`, `SpoilerBlock`, `BingePlanner`, `Filters`, `Layout`
- `src/pages/`: `Home`, `StorySoFar`, `Homework`, `Summaries`, `Summary`, `Intel`, `NotFound`

## Content rules
All summaries are original writing. The site uses no official logos, posters, stills or character art.
Everything beyond a title's basic premise is hidden behind a spoiler toggle.
Update `src/data/doomsday.ts` as new information is confirmed.
