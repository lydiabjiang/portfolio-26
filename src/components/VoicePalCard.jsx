import { useEffect, useRef, useState } from 'react'
import Arrow from './Arrow'
import BlobButton from './BlobButton'

const SCENE_MS = 6500
const SPEAK_MS = 2600

const BARS = 96
const INNER = 76
const stillMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/** Radial bars around the portrait, mirrored left to right. `level` is loudness, 0 to 1. */
function bars(level, t) {
  let d = ''
  for (let i = 0; i < BARS; i++) {
    const a = (i / BARS) * Math.PI * 2 - Math.PI / 2
    const k = Math.abs((((i / BARS) * 2 + 1) % 2) - 1) * 9
    const shape = 0.5 + 0.28 * Math.sin(k * 1.9 + t * 5.1) + 0.22 * Math.sin(k * 4.3 - t * 7.7)
    const r = INNER + 1.5 + level * 20 * shape
    const x = Math.cos(a)
    const y = Math.sin(a)
    d += `M${(x * INNER).toFixed(2)},${(y * INNER).toFixed(2)}L${(x * r).toFixed(2)},${(y * r).toFixed(2)}`
  }
  return d
}

/**
 * A look inside VoicePal: a character speaks, and their line comes into focus —
 * Mandarin first, then how it sounds, then what it means.
 * Scenes change on their own until the visitor picks one; hovering or focusing pauses them.
 * Give it an `href` in content.js to swap the status label for a button.
 */
export default function VoicePalCard({ eyebrow, title, body, status, cta, href, scenes }) {
  const cardRef = useRef(null)
  const [visible, setVisible] = useState(false)
  const [started, setStarted] = useState(false)
  const [turn, setTurn] = useState({ scene: 0, n: 0 }) // n replays the line when the same scene is picked
  const [auto, setAuto] = useState(true)
  const [held, setHeld] = useState(false)

  useEffect(() => {
    const io = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting)
        if (entry.isIntersecting) setStarted(true)
      },
      { rootMargin: '0px 0px -30% 0px' }
    )
    io.observe(cardRef.current)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!visible || !auto || held || stillMotion()) return
    const id = setTimeout(
      () => setTurn((t) => ({ scene: (t.scene + 1) % scenes.length, n: t.n + 1 })),
      SCENE_MS
    )
    return () => clearTimeout(id)
  }, [visible, auto, held, turn, scenes.length])

  const pick = (scene) => {
    setAuto(false)
    setTurn((t) => ({ scene, n: t.n + 1 }))
  }

  const scene = scenes[turn.scene]

  return (
    <article
      ref={cardRef}
      className="voicepal"
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      <div className="voicepal__copy">
        <div className="voicepal__top">
          <p className="eyebrow voicepal__eyebrow">{eyebrow}</p>
          {href ? (
            <BlobButton as="a" href={href} className="voicepal__action">
              {cta} <Arrow />
            </BlobButton>
          ) : (
            <p className="voicepal__status">{status}</p>
          )}
        </div>
        <h3 className="voicepal__title">
          {title.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </h3>
        <p className="voicepal__body">{body}</p>
      </div>

      <div className="voicepal__stage">
        <div className="voicepal__person" aria-hidden="true">
          {scenes.map((s, i) => (
            <img
              key={s.plant}
              className={`voicepal__plant voicepal__plant--${s.id} ${started && i === turn.scene ? 'is-on' : ''}`}
              src={s.plant}
              alt=""
              loading="lazy"
            />
          ))}
          <Wave speaking={visible} turn={turn.n} />
          <div className="voicepal__face">
            {scenes.map((s, i) => (
              <img key={s.portrait} className={i === turn.scene ? 'is-on' : ''} src={s.portrait} alt="" loading="lazy" />
            ))}
          </div>
        </div>

        <div className={`voicepal__line ${started ? 'is-in' : ''}`} key={turn.n}>
          <p className="voicepal__zh" lang="zh-CN">
            <span className="sr-only">{scene.zh}</span>
            <span aria-hidden="true">
              {[...scene.zh].map((c, i) => (
                <span key={i} className="voicepal__char" style={{ '--i': i }}>
                  {c}
                </span>
              ))}
            </span>
          </p>
          <p className="voicepal__pinyin" lang="zh-Latn">
            {scene.pinyin}
          </p>
          <p className="voicepal__en">{scene.en}</p>
        </div>

        <div className="voicepal__scenes" role="group" aria-label="Preview a scene">
          {scenes.map((s, i) => (
            <button key={s.id} type="button" aria-pressed={i === turn.scene} onClick={() => pick(i)}>
              {s.name}
            </button>
          ))}
        </div>
      </div>
    </article>
  )
}

/** Sound waves that rise while a line is spoken, then settle into a thin ring. */
function Wave({ speaking, turn }) {
  const path = useRef(null)
  const level = useRef(0)

  useEffect(() => {
    if (stillMotion()) {
      path.current.setAttribute('d', bars(0.6, 0))
      return
    }
    if (!speaking) return
    let raf = 0
    const start = performance.now()
    const tick = (now) => {
      const t = now / 1000
      const talking = now - start > 300 && now - start < SPEAK_MS
      // Uneven, like syllables; rises fast and falls slowly, as a voice does.
      const target = talking ? 0.55 + 0.45 * Math.sin(t * 9) * Math.sin(t * 3.7) : 0.06
      level.current += (target - level.current) * (target > level.current ? 0.25 : 0.08)
      path.current.setAttribute('d', bars(level.current, t))
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [speaking, turn])

  return (
    <svg className="voicepal__wave" viewBox="-100 -100 200 200">
      <path ref={path} />
    </svg>
  )
}
