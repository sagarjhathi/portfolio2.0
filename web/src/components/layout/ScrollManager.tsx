import { useEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

// scroll offsets per history entry, so Back returns to where you were on the home page
const positions = new Map<string, number>()

/**
 * - saves scroll per history entry and restores it on Back/Forward
 * - scrolls to #hash targets (honours the root scroll-padding under the sticky header)
 * - on a real route change: scrolls to top and moves focus to the page <h1> (falls back to <main>)
 */
export function ScrollManager() {
  const { pathname, hash, key } = useLocation()
  const navType = useNavigationType()
  const keyRef = useRef(key)
  const prevPath = useRef<string | null>(null)

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => positions.set(keyRef.current, window.scrollY))
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  useEffect(() => {
    keyRef.current = key
    const routeChanged = prevPath.current !== null && prevPath.current !== pathname
    const firstLoad = prevPath.current === null
    prevPath.current = pathname

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const behavior: ScrollBehavior = reduce || firstLoad || routeChanged ? 'instant' : 'smooth'
    const saved = navType === 'POP' ? positions.get(key) : undefined
    let tries = 0
    let raf = 0
    let afterMenu = false

    const go = () => {
      if (saved !== undefined) {
        window.scrollTo({ top: saved, behavior: 'instant' })
        // content may still be mounting (lazy routes, reveal): retry until the page is tall enough
        if (Math.abs(window.scrollY - saved) > 2 && tries++ < 40) raf = requestAnimationFrame(go)
        return
      }
      if (hash) {
        // the mobile menu locks page scroll while it closes: a scroll started now is cancelled when the lock lifts
        if (document.body.hasAttribute('data-scroll-locked') && tries++ < 60) {
          afterMenu = true
          raf = requestAnimationFrame(go)
          return
        }
        const el = document.getElementById(decodeURIComponent(hash.slice(1)))
        if (el) {
          // after the mobile menu closes a smooth scroll can be cancelled by the unlock: jump instead
          el.scrollIntoView({ behavior: afterMenu ? 'instant' : behavior, block: 'start' })
          return
        }
        if (tries++ < 40) raf = requestAnimationFrame(go)
        return
      }
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
    go()

    let focusRaf = 0
    if (routeChanged) {
      let n = 0
      const focusHeading = () => {
        const h1 = document.querySelector<HTMLElement>('main h1')
        if (h1) {
          h1.setAttribute('tabindex', '-1')
          h1.focus({ preventScroll: true })
        } else if (n++ < 90) focusRaf = requestAnimationFrame(focusHeading)
        else document.getElementById('main')?.focus({ preventScroll: true })
      }
      focusHeading()
    }
    return () => {
      cancelAnimationFrame(raf)
      cancelAnimationFrame(focusRaf)
    }
  }, [pathname, hash, key, navType])

  return null
}
