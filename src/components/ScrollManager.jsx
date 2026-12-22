import { useLayoutEffect } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

/**
 * On navigation: jump to the #section in the URL if there is one
 * (e.g. "/#work" from a project page), otherwise start at the top.
 */
export default function ScrollManager() {
  const { pathname, hash } = useLocation()
  const type = useNavigationType()

  useLayoutEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) {
        // POP is a fresh load or the back button. Browsers cancel a smooth scroll while a page is loading.
        el.scrollIntoView({ behavior: type === 'POP' ? 'instant' : 'smooth' })
        return
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash, type])

  return null
}
