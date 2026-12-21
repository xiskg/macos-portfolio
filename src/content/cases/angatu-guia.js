// Angatu Guia — public, sanitized case study (github.com/xiskg/angatu-guia-case)
const IMG = '/cases/angatu-guia'

export const angatuGuia = {
  id: 'angatu-guia',
  name: 'Angatu Guia',
  year: '2026',
  kind: 'Product Design + AI Engineering',
  categories: ['Product', 'AI'],
  tagline: 'Photo of the box. Rules on the table.',
  role: 'Design Engineer — end to end',
  team: 'Angatu, a board game store and play space in Sorocaba, Brazil',
  scope: 'Product concept, UX and visual design, frontend, server and AI pipeline, deployment, iteration',
  status: 'Proof of concept in production use. V2 interface shipped December 2026.',
  stack: ['Astro', 'React', 'TypeScript', 'Cloudflare Workers', 'D1', 'Workers AI'],
  contribution:
    'End to end: product concept, UX and visual design, frontend implementation, server and AI pipeline, deployment, and iteration from real usage. Built with AI-assisted development under my direction and review.',
  sections: [
    {
      title: 'The problem',
      text: "Board game cafés live on a simple friction: a table picks a game from hundreds of titles, opens the box, and then someone has to teach the rules. Staff cannot be at every table, and official rulebooks are written for completeness, not for a group that wants to start playing in five minutes. The opportunity was to turn the box itself into the interface.",
    },
    {
      title: 'What was built',
      text: "A customer photographs a game box — camera, upload or drag-and-drop — and the app identifies the title in the store's collection, then returns a visual, step-by-step guide generated from the game's official rulebook and cached so the next table gets it instantly. Similar titles are different games (\"Sushi Go!\" is not \"Sushi Go Party!\") and the same title has many editions, so the flow asks \"which edition is yours?\" with covers, year, player count and duration instead of guessing. Guides look like a deck of instruction cards: components as indexed cards, setup as numbered steps, turns and endgame as panels, common mistakes, FAQ and a chat that answers from the guide as context. If a game is not in the collection yet, the scan adds it with metadata and cover art from BoardGameGeek. Installable as a PWA with offline access to visited pages.",
    },
    {
      title: 'Design',
      text: "The V2 interface, \"card table\" (mesa de cartas), is built from the store's real identity: the macaw blue table, card-stock surfaces, brand yellow, red and green, Calistoga display type with Archivo for text and indexes, corner-indexed cards and the geometric macaw card-back. References came from player-aid design and assembly manuals (IKEA/Dized): progressive disclosure, numbered steps and \"use this\" chips per step. Accessibility was verified, not assumed: axe-core with zero violations on home, guide and scan modal at desktop and mobile widths, a full keyboard path with visible focus, reduced motion respected and text contrast at or above 4.5:1.",
    },
    {
      title: 'Engineering',
      text: "Astro with React islands, TypeScript and a hand-written CSS design system (no UI framework). Cloudflare Workers, D1 and Workers AI, with an inference-provider fallback chain for vision and guide generation. The pipeline covers rulebook discovery and validation (a fetched page must actually be that game's rules, not a catalog or 404 page), PDF/HTML to markdown conversion, structured generation with schema validation and normalization, adaptive retries with time budgets and clean user-facing failure states. Games, guides and cached manuals live in D1; localized titles and aliases (the Brazilian \"12 Rios\" resolves to \"12 Rivers\") are handled as data, not hacks.",
    },
    {
      title: 'What it demonstrates',
      text: 'Product design, frontend engineering, design systems and applied AI in one continuous process: framing a real business problem, designing the experience, building the interface and the AI pipeline behind it, shipping to production, and iterating from observed failures — truncated model responses, wrong editions, localized titles, rulebook sources that were not rulebooks.',
    },
  ],
  deliverables: ['Product concept', 'UX/UI and design system', 'Photo scan and edition disambiguation', 'AI guide pipeline', 'Installable PWA'],
  gallery: [`${IMG}/angatu-home.jpg`, `${IMG}/angatu-catan-guide.jpg`],
  artworks: {
    [`${IMG}/angatu-home.jpg`]: {
      alt: 'Angatu Guia home — search and the store’s game collection',
      caption: 'Home: search and the store’s game collection.',
      credit: 'Angatu Guia case study',
    },
    [`${IMG}/angatu-catan-guide.jpg`]: {
      alt: 'Angatu Guia — Catan quick guide showing what is in the box',
      caption: 'A generated Catan guide: what is in the box, setup and first turns.',
      credit: 'Angatu Guia case study',
    },
  },
  hero: `${IMG}/angatu-home.jpg`,
  thumb: `${IMG}/angatu-home.jpg`,
  image: { from: '#17427a', to: '#f2b705', glyph: 'note' },
  links: [
    { label: 'Case on GitHub', url: 'https://github.com/xiskg/angatu-guia-case' },
    { label: 'Live demo', url: 'https://angatu-guia-v2.joao-cbc.workers.dev', resumeSkip: true },
  ],
  topHero: true,
  featured: true,
  order: 1,
  resumeLine:
    'PWA for a board game store: photograph a game box, get a visual guide generated by AI from the official rulebook, cached for every customer. Astro, React, Cloudflare Workers/D1/Workers AI.',
}
