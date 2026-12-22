import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Arrow from '../components/Arrow'
import { site } from '../content'

export default function NotFound() {
  useEffect(() => {
    document.title = `Page not found — ${site.name}`
  }, [])

  return (
    <main className="not-found">
      <div className="container">
        <p className="eyebrow section__label">404</p>
        <h1 className="not-found__title">This page doesn't exist.</h1>
        <Link to="/" className="btn btn--light">
          Back home <Arrow />
        </Link>
      </div>
    </main>
  )
}
