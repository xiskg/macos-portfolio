// Bunker Outreach — reviewed public export (github.com/xiskg/bunker-outreach-public), carried over from /dev/bunker-outreach.html
const IMG = '/cases/bunker-outreach'
const PUBLIC_EXPORT = 'https://github.com/xiskg/bunker-outreach-public'
const SNAPSHOT = 'https://github.com/xiskg/bunker-outreach-public/tree/8b5a8ecf6eefad3e7f8e4b1f9b53428191933cab'

export const bunkerOutreach = {
  id: 'bunker-outreach',
  name: 'Bunker Outreach',
  year: '2026',
  kind: 'Backend & Workflow Engineering',
  categories: ['Engineering', 'AI'],
  tagline: 'From a list of prospects to an inspectable delivery workflow.',
  role: 'Backend and workflow engineering — data boundaries, queue state and reliability trade-offs.',
  team: 'Self-hosted application, documented through a reviewed public export.',
  scope: 'Authenticated API boundaries, per-user PostgreSQL data access, message state, email worker and SMTP adapter',
  status: 'Reviewed public export (snapshot 8b5a8ecf6eef). The public demo runs on fictional data and never contacts a mail provider; the original repository remains private.',
  stack: ['Node.js', 'Express', 'PostgreSQL', 'JWT', 'Nodemailer / SMTP', 'React'],
  contribution:
    'Backend and workflow engineering visible in the reviewed public export: authenticated API boundaries, per-user PostgreSQL data access, explicit message state and the SMTP worker loop.',
  sections: [
    {
      title: 'The problem',
      text: 'Prospecting creates several kinds of state: which contacts exist, which messages are ready and what happened when delivery was attempted. Combining those actions into one opaque operation makes errors difficult to inspect. Bunker separates discovery jobs from an email worker with drafting and sending modes; a PostgreSQL-backed status field connects preparation, queue visibility and delivery outcomes. The engineering contribution explored here is that data and workflow boundary — a source-based case, not a measured business-results claim.',
    },
    {
      title: 'One application, distinct responsibilities',
      text: 'Web client → authenticated Express API with JWT middleware → PostgreSQL per-user data tables and an in-process email worker → SMTP adapter. Discovery jobs run separately from the email loop. The background worker is an in-process loop scheduled with timers; PostgreSQL persists contact and message state, but it is not a separate durable message broker. A provider accepting a message is distinct from that message reaching an inbox.',
    },
    {
      title: 'Make the user’s data boundary explicit',
      text: 'The leads route passes the authenticated user ID to the database layer, and a helper validates that ID as a safe positive integer before constructing the dedicated leads_user_<id> table name; pagination values are bound separately. This is application-mediated isolation through per-user tables, not PostgreSQL row-level security. It makes ownership visible in the access path at the cost of more tables, indexes and migration work — and consistent use of the authenticated ID remains essential.',
    },
    {
      title: 'Model what happens before and after SMTP',
      text: 'Sending looks for queued messages (status 3); a successful mail-adapter result writes status 1 (sent) and a failed result writes status 4 (failed) with the provider error. Drafting and sending are separate modes. This is observable application state, not proof of inbox delivery.',
    },
    {
      title: 'What this design buys — and what I would change next',
      text: 'Separate modes do not imply mandatory human review: drafting currently saves generated messages directly as queued, and the implementation also has a manual send-now endpoint. Persisted state does not make the loop durable: the timer and last-send timestamp live in memory, the sending worker applies a 30-minute cooldown within its lifetime, and restart recovery or a single system-wide rate limit are not established. Selecting a queued message is not an atomic claim — concurrent workers, retries or a crash after SMTP acceptance could produce duplicate attempts. Dedicated tables keep ownership concrete but increase schema-management work. An atomic claim, recovery policy, idempotency design and systematic migration tests would be my next reliability work.',
    },
    {
      title: 'Evidence and scope',
      text: 'This case is built on short, unchanged selections from a fixed implementation snapshot (public export 8b5a8ecf6eef; reviewed paths include db.js, auth.js, server.js and mailer.js). The original repository remains private. The reviewed public export contains the application and a reproducible fictional demo — fictional accounts, reserved example domains and simulated delivery. No private source links, credentials, configuration values or customer records are included. The queue screenshot is an illustrative reconstruction with fictional data, not captured from a live account. This review does not claim production load testing, a security certification, sole authorship or measured conversion gains.',
    },
  ],
  deliverables: ['Authenticated API boundaries', 'Per-user PostgreSQL data access', 'Explicit message state machine', 'Email worker and SMTP adapter', 'Public export with fictional demo'],
  gallery: [`${IMG}/bunker-demo.png`, `${IMG}/architecture.svg`],
  artworks: {
    [`${IMG}/bunker-demo.png`]: {
      alt: 'Reconstructed Bunker Outreach queue with fictitious contacts and draft, queued and failed states',
      caption: 'Illustrative queue reconstruction with fictional data — not a screenshot of a live account.',
      credit: 'Bunker Outreach public export',
    },
    [`${IMG}/architecture.svg`]: {
      alt: 'Bunker backend flow: web client, authenticated Express API, per-user PostgreSQL tables, in-process email worker and SMTP adapter',
      caption: 'Request and background-work boundaries, reconstructed from the reviewed implementation.',
      credit: 'Bunker Outreach public export',
    },
  },
  hero: `${IMG}/bunker-demo.png`,
  thumb: `${IMG}/bunker-demo.png`,
  image: { from: '#3b2f22', to: '#b0894f', glyph: 'code' },
  links: [
    { label: 'Public export on GitHub', url: PUBLIC_EXPORT },
    { label: 'Reviewed snapshot', url: SNAPSHOT, resumeSkip: true },
  ],
  topHero: true,
  featured: true,
  order: 6,
}
