import { useEffect, useState } from 'react'

/** Returns the id of the section currently crossing the upper third of the viewport. */
export function useActiveSection(ids: readonly string[], enabled = true) {
  const [active, setActive] = useState<string | null>(null)
  const key = ids.join('|')

  useEffect(() => {
    if (!enabled) return
    const els = ids.map((id) => document.getElementById(id)).filter((e): e is HTMLElement => !!e)
    if (!els.length || !('IntersectionObserver' in window)) return
    const visible = new Map<string, number>()
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.set(e.target.id, e.intersectionRatio)
          else visible.delete(e.target.id)
        }
        // pick first (in document order) visible section
        const first = ids.find((id) => visible.has(id))
        setActive(first ?? null)
      },
      { rootMargin: '-30% 0px -60% 0px', threshold: [0, 0.01, 0.5, 1] },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()

  }, [key, enabled])

  return enabled ? active : null
}
