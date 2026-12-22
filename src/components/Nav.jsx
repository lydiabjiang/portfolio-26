import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { nav, site } from '../content'
import Arrow from './Arrow'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  // On a project page, the scrolled header offers a way back to the work instead of the initials.
  const inProject = useLocation().pathname.startsWith('/work/')
  const showBack = inProject && scrolled

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="nav__inner">
        <Link
          to={showBack ? '/#work' : '/'}
          className="nav__brand"
          aria-label={showBack ? 'Back to selected work' : `${site.name} — home`}
        >
          <span className="nav__name">{site.name}</span>
          <span className="nav__initials" aria-hidden="true">
            {inProject ? (
              <span className="nav__back">
                <Arrow size={18} />
              </span>
            ) : (
              site.initials.split('').join(' ')
            )}
          </span>
        </Link>
        <nav className="nav__links" aria-label="Primary">
          {nav.map((item) => (
            // Links like "/#work" work from any page; ScrollManager scrolls to the section.
            // Links to whole pages stay visible on phones, where section links are hidden.
            <Link key={item.href} to={item.href} className={item.href.includes('#') ? '' : 'nav__page'}>
              {item.label}
            </Link>
          ))}
        </nav>
        <a href={site.linkedin} className="btn btn--light btn--sm" target="_blank" rel="noreferrer">
          LinkedIn <Arrow />
        </a>
      </div>
    </header>
  )
}
