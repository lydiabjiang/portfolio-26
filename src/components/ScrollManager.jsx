import { useLayoutEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * On navigation: jump to the #section in the URL if there is one
 * (e.g. "/#work" from a project page), otherwise start at the top.
 */
export default function ScrollManager() {
  const { pathname, hash } = useLocation()

  useLayoutEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])

  return null
}
