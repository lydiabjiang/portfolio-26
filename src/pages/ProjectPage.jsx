import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Arrow from '../components/Arrow'
import ProjectImage from '../components/ProjectImage'
import ProjectVisual from '../components/ProjectVisual'
import Reveal from '../components/Reveal'
import { site } from '../content'
import { getProject, projects } from '../projects'
import { useReveal } from '../useReveal'
import NotFound from './NotFound'

// Case-study blocks can be several screens tall, so reveal them by how far their top edge has
// scrolled in, not by how much of them is visible.
const REVEAL_TALL = { threshold: 0, rootMargin: '0px 0px -12% 0px' }

const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

const sentenceCase = (text) => text.charAt(0).toUpperCase() + text.slice(1)

const DETAIL_LABELS = {
  role: 'My role',
  duration: 'Duration',
  users: 'Users',
  outcomes: 'Outcomes',
  timeline: 'Timeline',
  team: 'Team',
  tools: 'Tools',
}

/** Gives each section an id for its link; repeated titles get -2, -3… */
const withIds = (sections) => {
  const seen = {}
  return sections.map((s) => {
    const id = slugify(s.title)
    seen[id] = (seen[id] ?? 0) + 1
    return { ...s, id: seen[id] > 1 ? `${id}-${seen[id]}` : id }
  })
}

export default function ProjectPage() {
  const { slug } = useParams()
  const project = getProject(slug)
  const sections = useMemo(
    () => (project ? withIds(project.sections) : []),
    [project]
  )

  useEffect(() => {
    if (project) document.title = `${project.title} — ${site.name}`
  }, [project])

  if (!project) return <NotFound />

  return (
    <main className={`case accent-${project.accent}`}>
      <CaseHeader project={project} />
      <div className="container case__body">
        {/* A one-section page doesn't need a table of contents, but keeps the column for alignment */}
        {sections.length > 1 ? <Toc key={project.slug} sections={sections} /> : <div className="case__toc-col" />}
        <div className="case__prose">
          {sections.map((section) => (
            <Reveal
              as="section"
              key={section.id}
              id={section.id}
              className="case__section"
              options={REVEAL_TALL}
            >
              <h2 className="case__section-title">{section.title}</h2>
              {section.blocks.map((block, i) => (
                <Block key={i} block={block} project={project} />
              ))}
            </Reveal>
          ))}
        </div>
      </div>
      <ProjectNav slug={project.slug} />
    </main>
  )
}

function CaseHeader({ project }) {
  return (
    <header className="case__header container">
      <Reveal>
        <Link to="/#work" className="case__back">
          <span aria-hidden="true">←</span> All work
        </Link>
      </Reveal>
      <Reveal as="ul" className="tags case__tags" aria-label="Tags" delay={60}>
        {project.tags.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </Reveal>
      <Reveal as="h1" className="case__title" delay={120}>
        {project.title}
      </Reveal>
      <Reveal as="p" className="case__summary" delay={180}>
        {sentenceCase(project.outcome.replace(/^—\s*/, ''))}
      </Reveal>
      {Object.keys(project.details).length > 0 && (
        <Reveal as="dl" className="case__details" delay={240}>
          {Object.entries(project.details).map(([key, value]) => (
            <div key={key}>
              <dt>{DETAIL_LABELS[key] ?? key}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </Reveal>
      )}
      <Reveal delay={300}>
        <ProjectImage project={project} cover className="case__cover" />
      </Reveal>
    </header>
  )
}

/** Sticky table of contents that highlights the section being read. */
function Toc({ sections }) {
  const [active, setActive] = useState(sections[0]?.id)

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const line = window.innerHeight * 0.35
      let current = sections[0]?.id
      for (const s of sections) {
        const el = document.getElementById(s.id)
        if (el && el.getBoundingClientRect().top <= line) current = s.id
      }
      setActive(current)
    }
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', schedule)
    }
  }, [sections])

  const jump = (e, id) => {
    e.preventDefault()
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <aside className="case__toc-col">
      <nav className="case__toc" aria-label="On this page">
        {sections.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className={s.id === active ? 'is-active' : ''}
            aria-current={s.id === active ? 'location' : undefined}
            onClick={(e) => jump(e, s.id)}
          >
            {s.title}
          </a>
        ))}
      </nav>
    </aside>
  )
}

function Block({ block, project }) {
  switch (block.type) {
    case 'heading':
      return <h3 className="case__heading">{block.text}</h3>
    case 'quote':
      return (
        <blockquote className="case__quote">
          <p>{block.text}</p>
          {block.cite && <cite>{block.cite}</cite>}
        </blockquote>
      )
    case 'image':
      return (
        <figure className="case__figure">
          {block.src ? (
            // Opens the full-size file, since some graphics have small text
            <a
              className={`case__image-link ${block.panel ? 'case__image-link--panel' : ''}`}
              href={block.src}
              target="_blank"
              rel="noreferrer"
            >
              <img
                src={block.src}
                width={block.width}
                height={block.height}
                alt={block.alt ?? ''}
                loading="lazy"
              />
              <span className="sr-only"> (opens full size in a new tab)</span>
            </a>
          ) : (
            // Placeholder until a real image is added (set `src` in projects.js)
            <div className="project__media case__image" role="img" aria-label={block.alt}>
              <ProjectVisual kind={project.visual} />
            </div>
          )}
          {block.caption && <figcaption>{block.caption}</figcaption>}
        </figure>
      )
    case 'outcomes':
      return <Outcomes items={block.items} />
    case 'list':
      return (
        <ul className="case__list">
          {block.items.map((item) => (
            <li key={item}>
              <Rich text={item} />
            </li>
          ))}
        </ul>
      )
    default:
      return (
        <p className="case__text">
          <Rich text={block.text} />
        </p>
      )
  }
}

/** Metric cards: the "before" value is struck through, then the "after" value appears. */
function Outcomes({ items }) {
  const [ref, inView] = useReveal({ threshold: 0, rootMargin: '0px 0px -25% 0px' })
  return (
    <div ref={ref} className={`case__outcomes ${inView ? 'is-in' : ''}`}>
      {items.map((item, i) => (
        <div className="case__outcome" key={item.label} style={{ '--i': i }}>
          <p className="case__metric">
            {item.before && (
              <span className="case__metric-before">
                {item.beforeLabel && <span className="sr-only">{item.beforeLabel}: </span>}
                {item.before}
              </span>
            )}
            <span className="case__metric-after">{item.after}</span>
          </p>
          <p className="case__metric-label">
            {item.label}
            {item.note && <span className="case__metric-note">{item.note}</span>}
          </p>
        </div>
      ))}
    </div>
  )
}

/** Renders **bold**, *italic* and [links](url) inside a string. */
function Rich({ text }) {
  return text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    if (link)
      return (
        <a key={i} className="case__link" href={link[2]} target="_blank" rel="noreferrer">
          {link[1]}
        </a>
      )
    if (part.startsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>
    if (part.startsWith('*') && part.length > 1) return <em key={i}>{part.slice(1, -1)}</em>
    return part
  })
}

/** Previous / next project at the bottom of the page (wraps around). */
function ProjectNav({ slug }) {
  const i = projects.findIndex((p) => p.slug === slug)
  const prev = projects[(i - 1 + projects.length) % projects.length]
  const next = projects[(i + 1) % projects.length]

  return (
    <nav className="container case__nav" aria-label="More projects">
      {[
        { p: prev, label: 'Previous', dir: 'prev' },
        { p: next, label: 'Next', dir: 'next' },
      ].map(({ p, label, dir }) => (
        <Reveal key={dir}>
          <Link to={`/work/${p.slug}`} className={`case__nav-item case__nav-item--${dir}`}>
            <ProjectImage project={p} className="case__nav-thumb" />
            <span className="case__nav-label">
              {dir === 'prev' && <span className="case__nav-arrow case__nav-arrow--back"><Arrow size={12} /></span>}
              {label}
              {dir === 'next' && <span className="case__nav-arrow"><Arrow size={12} /></span>}
            </span>
            <span className="case__nav-title">{p.title}</span>
          </Link>
        </Reveal>
      ))}
    </nav>
  )
}
