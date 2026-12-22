import { useEffect, useState } from 'react'
import { aboutArt, artIntro, galleries, learning } from '../art'
import Lightbox from '../components/Lightbox'
import Reveal from '../components/Reveal'
import { site } from '../content'

const EARLY = { threshold: 0, rootMargin: '0px 0px -8% 0px' }
const allPieces = [...galleries, learning].flatMap((g) => g.rows.flat())

export default function Art() {
  const [open, setOpen] = useState(null) // index into allPieces

  useEffect(() => {
    document.title = `Art — ${site.name}`
  }, [])

  const view = (piece) => setOpen(allPieces.indexOf(piece))

  return (
    <main className="art accent-purple">
      <header className="container art__header">
        <Reveal as="h1" className="case__title">
          Art
        </Reveal>
        <Reveal as="p" className="case__summary" delay={80}>
          {artIntro}
        </Reveal>
      </header>

      {galleries.map((g) => (
        <Gallery key={g.id} {...g} onView={view} />
      ))}

      <section className="container art__section art__about">
        <Reveal as="h2" className="eyebrow section__label art__about-label">
          {aboutArt.title}
        </Reveal>
        <Reveal className="art__about-text" options={EARLY}>
          {aboutArt.blocks.map((b, i) =>
            b.type === 'heading' ? (
              <h3 key={i} className="art__about-heading">
                {b.text}
              </h3>
            ) : b.type === 'list' ? (
              <ul key={i} className="case__list">
                {b.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : (
              <p key={i} className="case__text">
                {b.text}
              </p>
            )
          )}
        </Reveal>
      </section>

      <Gallery {...learning} onView={view} />

      <Lightbox pieces={allPieces} index={open} onChange={setOpen} />
    </main>
  )
}

/** Rows that fill the width: each piece grows in proportion to its shape, so none are cropped. */
function Gallery({ id, title, note, rows, onView }) {
  return (
    <section className={`container art__section art__gallery art__gallery--${id}`} id={id}>
      <Reveal as="h2" className="eyebrow section__label">
        {title}
        {note && <span className="art__note">{note}</span>}
      </Reveal>
      <div className="art__rows">
        {rows.map((row) => (
          <Reveal key={row[0].src} className="art__row" options={EARLY}>
            {row.map((piece) => (
              <button
                key={piece.src}
                type="button"
                className="art__piece"
                style={{ '--ratio': piece.width / piece.height }}
                onClick={() => onView(piece)}
              >
                <img src={piece.thumb} width={piece.width} height={piece.height} alt={piece.alt} loading="lazy" />
              </button>
            ))}
          </Reveal>
        ))}
      </div>
    </section>
  )
}
