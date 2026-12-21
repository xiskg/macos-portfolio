// FastGovBid — approved case copy carried over from product-design/content/CASE-FASTGOVBID-EN.md
const IMG = '/cases/fastgovbid'

export const fastGovBid = {
  id: 'fastgovbid',
  name: 'FastGovBid',
  year: '2026',
  kind: 'Product Design + Design Systems',
  categories: ['Product', 'Engineering'],
  tagline: 'One opportunity, from search to proposal.',
  role: 'Product and interface design',
  team: 'Go Creative Studios — product stakeholders and engineers',
  scope: 'Interaction design, information architecture, visual design and engineering handoff',
  status: 'Design and handoff delivered in 2026; engineering merged the proposal workspace in May 2026. A task-based evaluation is proposed, not yet run.',
  stack: ['Figma', 'Paper', 'Tailwind CSS', 'React', 'ClickUp', 'GitHub'],
  contribution:
    'I designed the product interfaces and interactions; engineers built and integrated the application. Other areas shown here include design proposals. I designed and revised the interfaces, explored alternate directions, worked through states and behavior with the team, and prepared files and guidance for engineering — across onboarding, documents, account settings, administration and the visual system.',
  sections: [
    {
      title: 'Following the work',
      text: 'FastGovBid is a B2B government contracting platform. I designed product interfaces for businesses pursuing government contracts, from finding an opportunity to preparing a response. Finding a contract is only the start: a business has to judge whether the work fits, check what the buyer requires, decide if it can respond in time, and keep the details together while preparing a proposal. This case covers three parts of that work — search, pursuit tracking and proposal authoring — and the systems around them. Project briefs, design records, delivery files and implementation discussions informed the decisions.',
    },
    {
      title: 'Search that keeps its place',
      text: 'Government contracting has its own vocabulary. Someone new to the process may know the kind of work and the places they serve, but not which classification codes to enter; an experienced bid manager may want those codes and detailed filters immediately. The direction I developed pairs a guided sentence with Advanced search. I specified both modes around one shared query so filters remain consistent across views: conditions selected in Advanced stay applied and appear beneath the sentence on return, and saved searches stay intact across views. The tradeoff was maintaining two ways into the same search. The inbox concept was parked, but its email digest carried forward; the faceted rail contributed its live-count logic without becoming the main layout.',
    },
    {
      title: 'A proposal workspace for the unfinished draft',
      text: 'Proposal writing rarely moves in a straight line. I organized the workspace around the active section: an outline for document structure, a main writing canvas and a contextual panel for assistance and sources. Section states and a review step show unfinished work; saved drafts provide a way back. Engineering feedback refined the panel order — AI assistance first, Sources in a separate tab, and Preview reserved for the document view. I delivered the revised design files on May 11, 2026, with Tailwind exports for engineering; engineering confirmed the editor workspace was merged on May 21. Document Preview remained a follow-up, and production release and usage results have not been verified for this case.',
    },
    {
      title: 'Reframing partner discovery',
      text: 'Partner discovery began as Teaming Radar, an exploration organized around the timing of potential teaming opportunities. When the requirements changed, I reworked the direction as Prime List: a catalog of prime contractors — companies that hold government contracts — with awards grouped beneath each company. I separated Browse, the open catalog, from For You, personalized recommendations based on a shared matching profile, so profile setup never blocks exploration. The available contract data also shaped the language: a recorded end date can show when the longest listed contract term ends; it cannot establish that a company is recruiting subcontractors or will rebid. I designed the timing information as a dated record with its source and freshness visible, without turning it into a prediction. Prime List remains a design proposal.',
    },
    {
      title: 'The systems around the journey',
      text: 'Onboarding and settings: workspace setup, company targeting, personal preferences and paths for joining or switching organizations, with individual choices separated from organization controls. Documents and access: folder sharing, uploads and file details that make inherited permissions legible. Capability Statement: an editing flow that starts with company information already in the profile, then asks for what is missing — the document beside the questions on desktop, a separate preview on mobile. Industry news: a V4 proposal rebuilt around images, topic tags and a visible reason each story is relevant, with attribution and fallbacks when an image or feed fails. Shared visual system: tokens, reusable components, light and dark themes and common navigation, with implementation guidance and exports for engineering.',
    },
    {
      title: 'What I would look at next',
      text: 'Across the work, I focused on keeping key context in view: the search design preserves filters across modes, section states identify unfinished work, and company records state only what the available data supports. To evaluate the connected journey, I would ask someone to find an eligible opportunity, switch search modes, add it to a pursuit, open its source material and resume an unfinished proposal section — and watch for lost filters, unclear access and places where they have to reconstruct context. That evaluation remains to be done. The first round would use three tasks — preserve a search while changing modes, recover an unfinished proposal, and identify who can open a shared folder — and record completion, points requiring help and misunderstandings. Those are proposed measures, not results from a study already run.',
    },
  ],
  deliverables: ['Guided and Advanced search on one query', 'Proposal workspace and review states', 'Prime List contractor catalog', 'Onboarding, documents, settings and news', 'Shared design system and handoff'],
  gallery: [
    `${IMG}/proposal-editor.webp`,
    `${IMG}/search-guided.webp`,
    `${IMG}/search-advanced.webp`,
    `${IMG}/proposal-review.webp`,
    `${IMG}/prime-browse.webp`,
    `${IMG}/onboarding.webp`,
    `${IMG}/prime-for-you.webp`,
    `${IMG}/prime-detail.webp`,
    `${IMG}/documents-share.webp`,
    `${IMG}/capability.webp`,
    `${IMG}/newsfeed.webp`,
    `${IMG}/system.webp`,
  ],
  artworks: {
    [`${IMG}/proposal-editor.webp`]: {
      alt: 'Proposal editor with an outline on the left, the active draft in the center and contextual tools on the right.',
      caption: 'The outline, active draft and contextual panel stay in view together while a section is being edited.',
      credit: '',
    },
    [`${IMG}/search-guided.webp`]: {
      alt: 'Guided search with editable phrases and a list of matching opportunities.',
      caption: 'Guided search: editable phrases and matching opportunities.',
      credit: '',
    },
    [`${IMG}/search-advanced.webp`]: {
      alt: 'Advanced search showing the query and active filter chips.',
      caption: 'Advanced search: the query and active filter chips. Criteria carry across modes.',
      credit: '',
    },
    [`${IMG}/proposal-review.webp`]: {
      alt: 'Proposal review listing incomplete sections and the contents of the document package.',
      caption: 'The design makes unfinished sections visible at final review, before generation.',
      credit: '',
    },
    [`${IMG}/prime-browse.webp`]: {
      alt: 'Contractor catalog with search, filters and company rows.',
      caption: 'Prime List proposal: browse the contractor catalog before setting up a matching profile.',
      credit: '',
    },
    [`${IMG}/onboarding.webp`]: {
      alt: 'Workspace setup showing opportunity-targeting preferences.',
      caption: 'Workspace and targeting setup within the onboarding journey.',
      credit: '',
    },
    [`${IMG}/prime-for-you.webp`]: {
      alt: 'Proposed contractor recommendations based on a company matching profile.',
      caption: 'For You adds recommendations on top of the same catalog.',
      credit: '',
    },
    [`${IMG}/prime-detail.webp`]: {
      alt: 'Prime contractor detail showing award history and dated source information.',
      caption: 'A dated record supports a decision without promising what a company will do next.',
      credit: '',
    },
    [`${IMG}/documents-share.webp`]: {
      alt: 'Folder-sharing dialog showing who has access to a shared folder.',
      caption: 'Sharing controls show who has access.',
      credit: '',
    },
    [`${IMG}/capability.webp`]: {
      alt: 'Capability-statement proposal with service choices and a document preview.',
      caption: 'Proposed flow: use company information already held in the profile, then add what is missing.',
      credit: '',
    },
    [`${IMG}/newsfeed.webp`]: {
      alt: 'Proposed industry-news feed showing rule changes as dated information cards.',
      caption: 'V4 proposal: rule changes use dated information cards, with filters and source details.',
      credit: '',
    },
    [`${IMG}/system.webp`]: {
      alt: 'FastGovBid design-system specimen showing typography, colors and reusable interface components.',
      caption: 'Tokens and reusable patterns support a consistent foundation across the product.',
      credit: '',
    },
  },
  video: {
    src: `${IMG}/fastgovbid-walkthrough.mp4`,
    poster: `${IMG}/poster.png`,
    caption: 'Animated walkthrough of intended interactions, using demonstration data. 60 seconds · sound optional.',
  },
  hero: `${IMG}/proposal-editor.webp`,
  thumb: `${IMG}/proposal-editor.webp`,
  image: { from: '#16264a', to: '#2f6fed', glyph: 'shapes' },
  links: [],
  topHero: true,
  featured: true,
  order: 8,
}
