import { useEffect, useRef } from 'react'
import Arrow from './Arrow'

/** Full-screen viewer. Arrow keys or the buttons move between pieces; Escape or a click outside closes it. */
export default function Lightbox({ pieces, index, onChange }) {
  const ref = useRef(null)
  const isOpen = index !== null
  const piece = isOpen ? pieces[index] : null

  // <dialog> keeps focus inside while open and returns it to the clicked piece afterwards.
  useEffect(() => {
    if (!isOpen) return
    const dialog = ref.current
    dialog.showModal()
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.documentElement.style.overflow = ''
      dialog.close()
    }
  }, [isOpen])

  const step = (by) => onChange((index + by + pieces.length) % pieces.length)
  const close = () => onChange(null)

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') step(1)
    if (e.key === 'ArrowLeft') step(-1)
  }

  return (
    <dialog
      ref={ref}
      className="lightbox"
      aria-label="Artwork viewer"
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
      onKeyDown={isOpen ? onKeyDown : undefined}
      onClick={(e) => !e.target.closest('button, img') && close()}
    >
      {piece && (
        <>
          <img
            key={piece.src}
            className="lightbox__image"
            src={piece.src}
            width={piece.width}
            height={piece.height}
            alt={piece.alt}
            style={{ backgroundImage: `url(${piece.thumb})` }}
          />
          <div className="lightbox__bar">
            <button type="button" className="lightbox__btn lightbox__btn--prev" aria-label="Previous" onClick={() => step(-1)}>
              <Arrow size={18} />
            </button>
            <span aria-live="polite">
              {index + 1} / {pieces.length}
            </span>
            <button type="button" className="lightbox__btn" aria-label="Next" onClick={() => step(1)}>
              <Arrow size={18} />
            </button>
          </div>
          <button type="button" className="lightbox__btn lightbox__close" aria-label="Close" onClick={close}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </>
      )}
    </dialog>
  )
}
