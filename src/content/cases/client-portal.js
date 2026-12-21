// Client Portal — anonymized, sanitized case study (github.com/xiskg/client-portal-case)
const IMG = '/cases/client-portal'

export const clientPortal = {
  id: 'client-portal',
  name: 'Client Portal',
  year: '2026',
  kind: 'Product Design + Frontend Engineering',
  categories: ['Product', 'Engineering'],
  tagline: 'Inventory, purchase orders and scheduled releases — without the e-mail threads.',
  role: 'Product design and frontend engineering, end to end, in collaboration with the company’s team.',
  team: 'A US print and signage company (anonymized) and its team',
  scope: 'Domain modeling, information architecture, interface design, frontend, data views and access flows',
  status: 'Anonymized at the client’s request: no brand, client names, internal data, real screenshots or source code are included.',
  stack: ['React', 'TypeScript', 'PocketBase', 'Azure Static Web Apps'],
  contribution:
    'Product design and frontend engineering, end to end, in collaboration with the company’s team.',
  sections: [
    {
      title: 'The problem',
      text: 'A US print and signage company stores printed materials for its clients and ships them in scheduled releases against purchase orders. For years that ran on e-mail: clients asking what is in stock, what has shipped, what is left on their PO, and when the next release can go out. The domain is deceptively complex. Materials are stocked by carton across multiple warehouses. Each client has purchase orders with validity windows and per-item balances: ordered, already released, scheduled, and remaining. A "release" is a scheduled shipment drawn against a PO, with line items, quantities, status and delivery dates. Clients request releases; the company confirms, adjusts or declines with a reason — and requests also arrive by e-mail and must land in the same queue. Clients must see their world clearly, and never the company’s internal fields, other clients, or who internally handled a request.',
    },
    {
      title: 'What was built',
      text: 'A client overview shows stock, open POs, upcoming releases and balances at a glance, per warehouse. Every PO has per-item accounting — ordered, released, scheduled and what is left, including after scheduled releases, so nobody double-spends a balance. Clients build a release request item by item against a PO and warehouse, pick a date, and track it through scheduled → delivered, with notes and cancellation reasons when plans change. On the company side, portal and e-mail requests land in one queue; the team confirms them into releases or declines with a reason the client can read. Messaging threads attach to a release, a PO or the account, so conversation lives next to the record it is about. Client-facing views are separate database views that expose only what a client may read — internal fields never reach the client API, by construction rather than by filtering in the UI. Sign-in, welcome and password reset are designed as part of the product, for clients who log in a few times a month and forget how.',
    },
    {
      title: 'Design',
      text: 'An operations tool used by non-technical clients and a busy internal team. The design work was mostly information architecture: making balances, stock and release states legible at a glance; keeping the request flow to a few confident steps; and giving the internal side density without clutter. Status language is plain and consistent across both sides of the portal.',
    },
    {
      title: 'Engineering',
      text: 'React and TypeScript, component-driven, with tested domain logic for dates, budgets, messages and release requests. PocketBase as the data and auth layer, with schema migrations and purpose-built views per audience. Azure Static Web Apps, as part of the company’s web platform. Unit tests sit around the money-and-quantity logic — balances, release math and request state — where a silent bug becomes a wrong shipment.',
    },
    {
      title: 'What it demonstrates',
      text: 'Design engineering on unglamorous, high-trust software: modeling a real operations domain, designing for two audiences with different permissions, and implementing the interface and its logic with the care the domain demands.',
    },
  ],
  deliverables: ['Domain model and information architecture', 'Client overview and PO balances', 'Release scheduling flow', 'Request inbox and contextual messaging', 'Role-shaped database views and access flows'],
  gallery: [`${IMG}/portal-overview-recreation.png`],
  artworks: {
    [`${IMG}/portal-overview-recreation.png`]: {
      alt: 'Client portal overview — interface recreation with fictional data',
      caption: 'Interface recreation with fictional data. Not a screenshot of the client system.',
      credit: 'Client Portal case study',
    },
  },
  hero: `${IMG}/portal-overview-recreation.png`,
  thumb: `${IMG}/portal-overview-recreation.png`,
  image: { from: '#1e3a5f', to: '#7c9cbf', glyph: 'shapes' },
  links: [{ label: 'Case on GitHub', url: 'https://github.com/xiskg/client-portal-case' }],
  topHero: true,
  featured: true,
  order: 3,
  resumeLine:
    'anonymized B2B portal for inventory, purchase orders, and scheduled releases, designed for two audiences with different permissions. React, TypeScript, PocketBase, Azure.',
}
