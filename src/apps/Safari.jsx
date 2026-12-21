import { useEffect, useMemo, useRef, useState } from 'react'
import { profile, projects } from '../content/portfolio.js'
import Icon from '../components/Icon.jsx'

const HOST = 'dealmeida.me'
const CATEGORIES = ['All', 'Product', 'Engineering', 'AI', 'Brand']

function routeFor(url) {
  if (!url || url === 'start') return { type: 'start' }
  if (url.startsWith('case:')) return { type: 'project', id: url.slice(5) }
  const p = projects.find((pr) => pr.hero === url || pr.thumb === url)
  if (p) return { type: 'project', id: p.id }
  return { type: 'external', url }
}

function addressFor(route) {
  if (route.type === 'start') return HOST
  if (route.type === 'project') return `${HOST}/work/${route.id}`
  try {
    return new URL(route.url).host
  } catch {
    return route.url
  }
}

function linkIcon(url) {
  return /github\.com/.test(url) ? 'github' : 'external'
}

function captionText(a) {
  if (!a) return ''
  return `${a.caption}${a.credit ? ` Credit: ${a.credit}.` : ''}`
}

export default function Safari({ url }) {
  const [route, setRoute] = useState(() => routeFor(url))
  const [hist, setHist] = useState(() => ({ stack: [routeFor(url)], idx: 0 }))
  const pageRef = useRef(null)

  useEffect(() => {
    pageRef.current?.scrollTo({ top: 0 })
  }, [route])

  useEffect(() => {
    const r = routeFor(url)
    setRoute(r)
    setHist((h) => ({ stack: [...h.stack.slice(0, h.idx + 1), r], idx: h.idx + 1 }))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [url])

  const nav = (r) => {
    setRoute(r)
    setHist((h) => ({ stack: [...h.stack.slice(0, h.idx + 1), r], idx: h.idx + 1 }))
  }
  const go = (d) => {
    setHist((h) => {
      const idx = Math.min(Math.max(h.idx + d, 0), h.stack.length - 1)
      setRoute(h.stack[idx])
      return { ...h, idx }
    })
  }

  const ext = (u) => window.open(u, '_blank', 'noopener')

  return (
    <div className="safari">
      <div className="safari-toolbar" data-drag-handle>
        <button className="tbtn" disabled={hist.idx === 0} onClick={() => go(-1)} aria-label="Back">
          <Icon name="chevL" size={17} />
        </button>
        <button className="tbtn" disabled={hist.idx >= hist.stack.length - 1} onClick={() => go(1)} aria-label="Forward">
          <Icon name="chevR" size={17} />
        </button>
        <div className="address">
          <Icon name="globeSm" size={13} className="lock" />
          <span>{addressFor(route)}</span>
        </div>
        <button className="tbtn" onClick={() => nav(route)} aria-label="Reload" title="Reload">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M20 12 a8 8 0 1 1 -2.3 -5.6" />
            <path d="M20 3 v4 h-4" />
          </svg>
        </button>
      </div>
      <div className="favorites">
        <button className="fav" onClick={() => nav({ type: 'start' })}>
          <Icon name="safari" size={16} /> Start Page
        </button>
        <button className="fav" onClick={() => ext(profile.linkedin)}>
          <Icon name="linkedin" size={16} /> LinkedIn
        </button>
        <button className="fav" onClick={() => ext(profile.github)}>
          <Icon name="github" size={16} /> GitHub
        </button>
        <button className="fav" onClick={() => (window.location.href = `mailto:${profile.email}`)}>
          <Icon name="mail" size={16} /> Email Me
        </button>
      </div>
      <div className="safari-page" ref={pageRef}>
        {route.type === 'start' && <StartPage nav={nav} ext={ext} />}
        {route.type === 'project' && <ProjectPage id={route.id} nav={nav} />}
        {route.type === 'external' && <ExternalPage url={route.url} ext={ext} />}
      </div>
    </div>
  )
}

function StartPage({ nav, ext }) {
  const [cat, setCat] = useState('All')
  const ordered = useMemo(
    () => [...projects].sort((a, b) => (a.order ?? 99) - (b.order ?? 99)),
    []
  )
  const visible = cat === 'All' ? ordered : ordered.filter((p) => (p.categories ?? []).includes(cat))

  return (
    <div className="safari-start">
      <div className="start-head">
        <h2>Selected Work</h2>
        <div className="start-tabs" role="tablist" aria-label="Filter work by category">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={cat === c}
              className={cat === c ? 'on' : ''}
              onClick={() => setCat(c)}
            >
              {c}
            </button>
          ))}
        </div>
      </div>
      <div className="start-grid">
        {visible.map((p) => (
          <button key={p.id} className="start-item" onClick={() => nav({ type: 'project', id: p.id })}>
            <div
              className="start-thumb"
              style={{ background: `linear-gradient(135deg, ${p.image?.from ?? '#334155'}, ${p.image?.to ?? '#94a3b8'})` }}
            >
              <img src={p.thumb} alt={p.name} loading="lazy" />
            </div>
            <span>{p.name}</span>
          </button>
        ))}
      </div>
      <h2 style={{ marginTop: 40 }}>Around the Web</h2>
      <div className="start-grid">
        <button className="start-item" onClick={() => ext(profile.linkedin)}>
          <div className="start-thumb" style={{ background: '#0a66c2', display: 'grid', placeItems: 'center' }}>
            <Icon name="linkedin" size={52} />
          </div>
          <span>LinkedIn</span>
        </button>
        <button className="start-item" onClick={() => ext(profile.github)}>
          <div className="start-thumb" style={{ background: '#1b1f24', display: 'grid', placeItems: 'center' }}>
            <Icon name="github" size={52} />
          </div>
          <span>GitHub</span>
        </button>
      </div>
    </div>
  )
}

function ProjectPage({ id, nav }) {
  const p = useMemo(() => projects.find((x) => x.id === id), [id])
  if (!p) return <div className="safari-start"><h2>404 — Not Found</h2></div>

  const contactMe = () => {
    window.location.href =
      `mailto:${profile.email}?subject=${encodeURIComponent(`Let's work together — inspired by ${p.name}`)}` +
      `&body=${encodeURIComponent(`Hi ${profile.shortName},\n\nI saw the ${p.name} case study and would love to talk about a project.\n\n`)}`
  }
  const openLink = (u) => window.open(u, '_blank', 'noopener')

  // Top interface image + the rest of the gallery interleaved with the text.
  const gallery = p.gallery ?? []
  const topImage = p.topHero ? gallery[0] : null
  const rest = p.topHero ? gallery.slice(1) : gallery
  const sections = p.sections ?? []
  const interleaved = []
  sections.forEach((s, i) => {
    interleaved.push({ type: 'section', data: s, key: `s-${i}` })
    if (rest[i]) interleaved.push({ type: 'image', data: rest[i], key: `i-${i}` })
  })
  rest.slice(sections.length).forEach((u, i) => {
    interleaved.push({ type: 'image', data: u, key: `i-x-${i}` })
  })

  const details = [
    ['Role', p.role],
    ['Team', p.team],
    ['Scope', p.scope],
    ['Stack', p.stack?.join(', ')],
  ].filter(([, v]) => v)
  const chips = p.deliverables ?? []
  const metaLine = [p.client, p.year].filter(Boolean).join(' · ')

  return (
    <div>
      <div className="proj-body">
        <div className="proj-hero">
          <span className="proj-rule" style={{ background: p.image?.from ?? '#334155' }} />
          <h1>{p.name}</h1>
          <p className="proj-tag">{p.tagline}</p>
          <span className="proj-kind">{p.kind}</span>
        </div>
        <p className="proj-meta">{metaLine}</p>

        {topImage && (
          <figure style={{ margin: '0 0 24px' }}>
            <img className="case-img" style={{ background: '#fff', marginTop: 0 }} src={topImage} alt={p.artworks?.[topImage]?.alt || `${p.name} — interface`} />
            {p.artworks?.[topImage] && <figcaption className="proj-caption">{captionText(p.artworks[topImage])}</figcaption>}
          </figure>
        )}

        {details.length > 0 && (
          <dl className="proj-details">
            {details.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        )}

        {p.contribution && <p>{p.contribution}</p>}
        {p.status && <p>{p.status}</p>}

        {interleaved.map((block) =>
          block.type === 'section' ? (
            <section key={block.key} className="case-section">
              <h3>{block.data.title}</h3>
              <p className="desc">{block.data.text}</p>
            </section>
          ) : (
            <figure key={block.key} style={{ margin: '20px 0' }}>
              <img className="case-img" style={{ background: '#fff' }} src={block.data} alt={p.artworks?.[block.data]?.alt || `${p.name} — case artwork`} loading="lazy" />
              {p.artworks?.[block.data] && <figcaption className="proj-caption">{captionText(p.artworks[block.data])}</figcaption>}
            </figure>
          )
        )}

        {p.video && (
          <figure style={{ margin: '20px 0' }}>
            <video className="case-img proj-video" controls playsInline preload="metadata" poster={p.video.poster} src={p.video.src} aria-label={p.video.caption || `${p.name} walkthrough`} />
            {p.video.caption && <figcaption className="proj-caption">{p.video.caption}</figcaption>}
          </figure>
        )}

        {chips.length > 0 && (
          <div className="chips">
            {chips.map((t) => <span key={t} className="chip">{t}</span>)}
          </div>
        )}
        {p.testimonial && (
          <blockquote className="proj-quote">
            {p.testimonial}
            <footer>— {p.testimonialAuthor}</footer>
          </blockquote>
        )}
        {p.credits && <p style={{ fontSize: 12, lineHeight: 1.6 }}>{p.credits}</p>}
        <div className="proj-actions">
          {(p.links ?? []).map((l, i) => (
            <button key={l.url} className={`abtn${i > 0 ? ' secondary' : ''}`} onClick={() => openLink(l.url)}>
              <Icon name={linkIcon(l.url)} size={15} /> {l.label}
            </button>
          ))}
          <button className={`abtn${(p.links?.length ?? 0) > 0 ? ' secondary' : ''}`} onClick={contactMe}>
            <Icon name="mailGlyph" size={16} /> Let's Work Together
          </button>
          <button className="abtn secondary" onClick={() => nav({ type: 'start' })}>
            <Icon name="gridView" size={15} /> Back to All Work
          </button>
        </div>
      </div>
    </div>
  )
}

function ExternalPage({ url, ext }) {
  return (
    <div className="safari-start" style={{ textAlign: 'center', paddingTop: 90 }}>
      <h2>This link lives outside this Mac</h2>
      <p style={{ color: 'var(--text-2)', margin: '0 0 22px' }}>{url}</p>
      <button className="abtn" onClick={() => ext(url)}>
        <Icon name="external" size={15} /> Open in Real Browser
      </button>
    </div>
  )
}
