import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

/** Scrolls to #hash targets, resets scroll on route change, and moves focus to <main> for screen readers. */
export function ScrollManager() {
  const { pathname, hash } = useLocation()
  const first = useRef(true)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const behavior: ScrollBehavior = reduce ? 'auto' : 'smooth'
    let tries = 0
    let raf = 0
    const go = () => {
      if (hash) {
        const el = document.getElementById(decodeURIComponent(hash.slice(1)))
        if (el) {
          el.scrollIntoView({ behavior: first.current ? 'auto' : behavior, block: 'start' })
          return
        }
        if (tries++ < 20) raf = requestAnimationFrame(go)
        return
      }
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
    go()
    if (!first.current && !hash) document.getElementById('main')?.focus({ preventScroll: true })
    first.current = false
    return () => cancelAnimationFrame(raf)
  }, [pathname, hash])

  return null
}
