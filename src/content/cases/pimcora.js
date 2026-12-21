// Pimcora — public, sanitized case study (github.com/xiskg/pimcora-case)
const IMG = '/cases/pimcora'

export const pimcora = {
  id: 'pimcora',
  name: 'Pimcora',
  year: '2026',
  kind: 'Brand + Product Design + Engineering',
  categories: ['Brand', 'Product', 'Engineering'],
  tagline: 'A handmade notebook atelier where the storefront, the configurator, the checkout, and the back office are one designed system.',
  role: 'Founder, product designer and engineer — brand, product, frontend, backend and operations tooling.',
  team: 'My own brand, built with the atelier’s day-to-day team.',
  scope: 'Brand identity, 3D configurator, storefront, checkout, shipping, internal manager, MCP operations',
  status: 'Live at pimcora.com.br. Business data — pricing, costs, suppliers and margins — is intentionally not included.',
  stack: ['Next.js', 'React', 'TypeScript', 'Cloudflare Workers', 'D1', 'Mercado Pago', 'Melhor Envio', 'Resend', 'MCP'],
  contribution:
    'Founder, product designer and engineer: brand, product, frontend, backend and operations tooling — designed and built by the same person who binds the notebooks.',
  sections: [
    {
      title: 'The idea',
      text: 'A handbound notebook is a configurable physical product: cover material, paper, grammage, binding, size, extras. Most small ateliers sell that conversation over chat messages. Pimcora turns it into an interface: the customer builds the notebook on a digital workbench, sees it in 3D, gets a real price and shipping quote, and checks out — while the atelier receives a production-ready order.',
    },
    {
      title: 'What was built',
      text: 'Bancada, the heart of the store, is a configurator where materials, papers and options are picked from a living library with stock awareness and instant quoting — designed like a craftsperson’s bench, not a generic product form. The configured notebook is rendered in 3D so material, color and proportions can be judged before ordering, closing the gap between a handmade object and a screen. A curated ready collection sits alongside the made-to-order workbench, sharing catalog, stock and checkout. Checkout respects Brazil: Pix and cards through Mercado Pago Payment Brick in the store’s own checkout, with inventory reservation so a one-of-one material is never sold twice. Real freight quotes via Melhor Envio, order tracking entered by the atelier, and transactional e-mail with retry queues so a failed e-mail never undoes an approved payment. An internal manager covers catalog, materials library, stock, orders, coupons and production state — and management capabilities are exposed as MCP tools, so the atelier’s catalog and workbench can be operated with an AI assistant under human direction.',
    },
    {
      title: 'Design',
      text: 'Brand, photography direction, interface and motion were designed as one system: a paper-goods identity that carries from the physical object (cover, label, packaging) to the store, the workbench and the order e-mails. Product photography is shot and treated in-house; the 3D view complements it where configuration makes photography impossible.',
    },
    {
      title: 'Engineering',
      text: 'Next.js (static export) for the store, React and TypeScript throughout, with a hand-built design system. Cloudflare Workers and D1 for API, catalog, quoting, checkout state and order data; the public store and the protected manager are separate surfaces. Mercado Pago for Pix and cards, Melhor Envio for freight, Resend for transactional e-mail with a persistent retry queue. Type checking, lint, tests, accessibility checks on public surfaces, and end-to-end tests for the manager and checkout in CI.',
    },
    {
      title: 'What it demonstrates',
      text: 'End-to-end design engineering on a real business: brand identity, physical product thinking, configurator UX, 3D visualization, commerce engineering, operations tooling, and AI-assisted management — designed and built by the same person who binds the notebooks.',
    },
  ],
  deliverables: ['Brand identity', 'Bancada 3D configurator', 'Storefront and checkout', 'Shipping and transactional e-mail', 'Internal manager and MCP tooling'],
  gallery: [
    `${IMG}/bancada-3d-configurator.jpg`,
    `${IMG}/store-home.jpg`,
    `${IMG}/dois-cadernos-1600.webp`,
    `${IMG}/a5-caju-frente.webp`,
  ],
  artworks: {
    [`${IMG}/bancada-3d-configurator.jpg`]: {
      alt: 'Pimcora Bancada — 3D notebook configurator',
      caption: 'Bancada: the 3D notebook configurator, the heart of the store.',
      credit: 'Pimcora case study',
    },
    [`${IMG}/store-home.jpg`]: {
      alt: 'Pimcora store home',
      caption: 'The public store: collection and made-to-order workbench in one place.',
      credit: 'Pimcora case study',
    },
    [`${IMG}/dois-cadernos-1600.webp`]: {
      alt: 'Two handbound Pimcora notebooks',
      caption: 'Handbound notebooks from the atelier.',
      credit: 'Pimcora case study',
    },
    [`${IMG}/a5-caju-frente.webp`]: {
      alt: 'Pimcora A5 Caju notebook, front cover',
      caption: 'A5 Caju — a notebook from the ready collection.',
      credit: 'Pimcora case study',
    },
  },
  hero: `${IMG}/bancada-3d-configurator.jpg`,
  thumb: `${IMG}/bancada-3d-configurator.jpg`,
  image: { from: '#4a3728', to: '#d6b370', glyph: 'note' },
  links: [
    { label: 'Case on GitHub', url: 'https://github.com/xiskg/pimcora-case' },
    { label: 'Live store', url: 'https://pimcora.com.br' },
  ],
  topHero: true,
  featured: true,
  order: 2,
  resumeLine:
    'my handmade notebook atelier as one designed system: 3D personalization workbench, store, Pix/card checkout, shipping, internal manager, and MCP operations tooling. Next.js, TypeScript, Cloudflare.',
}
