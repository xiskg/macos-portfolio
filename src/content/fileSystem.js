// ============================================================================
//  VIRTUAL FILE SYSTEM
//  Builds a macOS-like folder tree from portfolio.js. Consumed by Finder,
//  Terminal, Spotlight, Desktop and the Dock.
//
//  Node shape:
//    { name, type, children?, content?, url?, external?, projectId?, expId? }
//  type: 'folder' | 'txt' | 'img' | 'webloc'
// ============================================================================

import {
  profile,
  projects,
  experience,
  education,
  skills,
  resumeText,
  creditsText,
} from './portfolio.js'

export const ROOT = 'Macintosh HD'

const txt = (name, content) => ({ name, type: 'txt', content })
const pdf = (name, url) => ({ name, type: 'pdf', url })
const img = (name, projectId) => ({ name, type: 'img', projectId })
const webloc = (name, url, external = true) => ({ name, type: 'webloc', url, external })
const folder = (name, children) => ({ name, type: 'folder', children })



const projectReadme = (p) => {
  const lines = [p.name.toUpperCase(), '='.repeat(p.name.length), [p.client, p.year, p.kind].filter(Boolean).join(' · '), '', p.tagline, '']
  if (p.role) lines.push(`Role: ${p.role}`)
  if (p.team) lines.push(`Team: ${p.team}`)
  if (p.scope) lines.push(`Scope: ${p.scope}`)
  if (p.role || p.team || p.scope) lines.push('')
  if (p.contribution) lines.push(p.contribution, '')
  if (p.status) lines.push(`Status: ${p.status}`, '')
  if (p.categories?.length) lines.push(`Categories: ${p.categories.join(', ')}`)
  if (p.stack?.length) lines.push(`Stack: ${p.stack.join(', ')}`)
  if (p.categories?.length || p.stack?.length) lines.push('')
  ;(p.sections || []).forEach((s) => {
    lines.push(s.title.toUpperCase(), '-'.repeat(s.title.length), s.text, '')
  })
  if (p.deliverables?.length) {
    lines.push('DELIVERABLES', '------------', ...p.deliverables.map((t) => `  • ${t}`), '')
  }
  if (p.testimonial) lines.push('CLIENT FEEDBACK', `${p.testimonial} — ${p.testimonialAuthor}`, '')
  if (p.credits) lines.push(p.credits, '')
  if (p.artworks) {
    Object.values(p.artworks).forEach((a) => lines.push(`${a.caption} Credit: ${a.credit}.`))
    lines.push('')
  }
  if (p.links?.length) {
    lines.push('LINKS', '-----', ...p.links.map((l) => `  • ${l.label}: ${l.url}`), '')
  }
  lines.push(`Want the full case study walkthrough? Just ask: ${profile.email}`)
  return lines.join('\n')
}

const jobText = (j) => `${j.role.toUpperCase()}
${j.company} · ${j.period}${j.location ? ` · ${j.location}` : ''}
${'='.repeat(40)}
${j.summary ? `\n${j.summary}\n` : ''}
${j.bullets.map((b) => `  • ${b}`).join('\n\n')}
`

// ---------------------------------------------------------------------------
//  The tree
// ---------------------------------------------------------------------------

export function getTree() {
  return folder(ROOT, [
    folder('Portfolio', projects.flatMap((p) => [
      folder(p.name, [
        txt('Case Study.txt', projectReadme(p)),
        ...(p.hero ? [img('Hero Image.png', p.id)] : []),
        webloc('Open in Safari.webloc', `case:${p.id}`, false),
      ]),
    ])),
    ...(experience.length > 0 ? [
      folder('Work Experience', [
        ...experience.map((j) => txt(`${j.company} — ${j.role}.txt`, jobText(j))),
        webloc('LinkedIn Profile.webloc', profile.linkedin, true),
      ])
    ] : []),

    txt('Resume.txt', resumeText),
    pdf('Resume.pdf', '/resume/joao-de-almeida-design-engineer.pdf'),
    txt('Credits.txt', creditsText),
    webloc('GitHub.webloc', profile.github, true),
    webloc('LinkedIn.webloc', profile.linkedin, true),
    webloc('Contact.webloc', `mailto:${profile.email}`, true),
  ])
}

export function getDesktopItemNames() {
  return [
    'Portfolio',
    'Work Experience',
    'Resume.txt',
    'Resume.pdf',
    'Credits.txt',
    'GitHub.webloc',
    'LinkedIn.webloc',
    'Contact.webloc',
  ]
}

// ---------------------------------------------------------------------------
//  Helpers
// ---------------------------------------------------------------------------

export function getNode(pathArr) {
  if (!pathArr || pathArr.length === 0) return null
  if (pathArr[0] !== ROOT) return null
  let node = getTree()
  for (let i = 1; i < pathArr.length; i++) {
    if (node.type !== 'folder') return null
    node = node.children.find((c) => c.name === pathArr[i])
    if (!node) return null
  }
  return node
}

export function getChildren(pathArr) {
  const node = getNode(pathArr)
  return node && node.type === 'folder' ? node.children : []
}

export function flattenTree() {
  const out = []
  const walk = (node, pathArr) => {
    out.push({ node, pathArr })
    if (node.type === 'folder') {
      node.children.forEach((c) => walk(c, [...pathArr, c.name]))
    }
  }
  getTree().children.forEach((c) => walk(c, [ROOT, c.name]))
  return out
}

export function kindOf(node) {
  switch (node.type) {
    case 'folder':
      return 'Folder'
    case 'txt':
      return 'Plain Text'
    case 'pdf':
      return 'PDF Document'
    case 'img':
      return 'PNG Image'
    case 'webloc':
      return 'Web Link'
    default:
      return 'Document'
  }
}

export function sizeOf(node) {
  if (node.type === 'folder') return '—'
  if (node.type === 'txt') return `${(node.content?.length ?? 0) + 512} B`
  if (node.type === 'pdf') return '258 KB'
  if (node.type === 'img') return '2.4 MB'
  return '1 KB'
}

export function iconForNode(node) {
  if (node.type === 'folder') return 'folder'
  if (node.type === 'img') return 'img'
  if (node.type === 'webloc') {
    const name = node.name.toLowerCase()
    if (name.includes('github')) return 'github'
    if (name.includes('linkedin')) return 'linkedin'
    if (name.includes('contact') || name.includes('mail')) return 'mail'
    if (name.includes('safari')) return 'safari'
    return 'webloc'
  }
  return 'txt'
}

// Resolve a terminal-style path against a cwd (array of names).
// Supports: ".", "..", "/", "~", absolute and relative paths, quoted names.
export function resolvePath(cwd, input) {
  if (!input || input === '.' || input === '~') return [...cwd]
  if (input === '/' || input === '~') return [ROOT]
  let parts = input.startsWith('/') || input.startsWith('~')
    ? [ROOT]
    : [...cwd]
  const segs = input.replace(/^~/, '').split('/').filter(Boolean)
  for (const seg of segs) {
    if (seg === '.') continue
    if (seg === '..') {
      if (parts.length > 1) parts.pop()
      continue
    }
    const node = getNode(parts)
    if (!node || node.type !== 'folder') return null
    if (!node.children.some((c) => c.name === seg)) return null
    parts.push(seg)
  }
  return parts
}

export function displayPath(pathArr) {
  if (pathArr.length <= 1) return '/'
  return '/' + pathArr.slice(1).join('/')
}
