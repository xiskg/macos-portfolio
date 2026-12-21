// Grimório — public, sanitized case study (github.com/xiskg/grimorio-case)
const IMG = '/cases/grimorio'

export const grimorio = {
  id: 'grimorio',
  name: 'Grimório',
  year: '2026',
  kind: 'Product Design + Engineering — Prototype',
  categories: ['Product', 'Engineering'],
  tagline: 'A tabletop RPG session and combat manager with a skeuomorphic interface — parchment, leather, and gold.',
  role: 'Design Engineer — concept, interface design and full-stack implementation.',
  team: 'Independent prototype.',
  scope: 'Interface design, skeuomorphic design system, character builder, combat view, live sync',
  status: 'Working prototype. It exists and runs, but it is not yet everything I want it to be — this case describes it honestly, including the limits.',
  stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Drizzle ORM', 'Postgres', 'Auth.js', 'Server-Sent Events'],
  contribution:
    'Concept, interface design, skeuomorphic design system and the full-stack implementation — a themed interface that stays usable under time pressure.',
  sections: [
    {
      title: 'The problem',
      text: 'Digital character tools are usually built like spreadsheets or video-game UIs. At a physical table, what a player needs on their turn is narrow and urgent: what can I do, what does it roll, how much health do I have. Everything else is noise. Grimório is an exploration of the opposite approach: an interface that feels like the objects already on the table — a grimoire — while behaving like modern software underneath.',
    },
    {
      title: 'What was built',
      text: 'The game master creates a table and invites players; each player owns their character. Inventory and spells resolve from typed names (type "longsword" and the data arrives ready, icon included) instead of manual form-filling. A focused combat view keeps attacks, spells and hit points at hand — readable at arm’s length in a dim room. Changes propagate between devices in real time, so the table shares one state. Parchment, leather and gold surfaces are built as a deliberate theme: typography, texture and iconography carry the fantasy without sacrificing legibility.',
    },
    {
      title: 'Engineering',
      text: 'Next.js (App Router, React Server Components and Server Actions), React and TypeScript, Tailwind CSS with a custom skeuomorphic theme. Drizzle ORM over Postgres, with an embedded fallback for local development, seed data for reference content and a sample table. Auth.js with social sign-in, and Server-Sent Events for live updates between devices.',
    },
    {
      title: 'Honest limits',
      text: 'This is a prototype that proves the concept and the interface direction; it is not a finished product. Combat flow polish, broader rules coverage and hardening for public multi-table use are still ahead. I keep it in the portfolio because the design exploration — a themed interface that stays usable under time pressure — is the point.',
    },
    {
      title: 'What it demonstrates',
      text: 'Interface design as world-building with engineering underneath: a strong visual concept carried through a modern full-stack implementation, and the judgment to describe a work in progress as exactly that.',
    },
  ],
  deliverables: ['Skeuomorphic design system', 'Auto-filled character builder', 'Combat view', 'Live table sync', 'Working prototype'],
  gallery: [`${IMG}/combat-view-recreation.png`],
  artworks: {
    [`${IMG}/combat-view-recreation.png`]: {
      alt: 'Grimório combat view — interface recreation in the prototype theme',
      caption: 'Combat view — interface recreation in the prototype theme. Not a screenshot of a live session.',
      credit: 'Grimório case study',
    },
  },
  hero: `${IMG}/combat-view-recreation.png`,
  thumb: `${IMG}/combat-view-recreation.png`,
  image: { from: '#3b2a1a', to: '#b08d3f', glyph: 'shapes' },
  links: [{ label: 'Case on GitHub', url: 'https://github.com/xiskg/grimorio-case' }],
  topHero: true,
  featured: true,
  order: 7,
}
