import { useEffect, useRef } from 'react'
import { useMediaQuery } from '@/hooks/useMediaQuery'

/** Thin reading-progress line along the bottom edge of the sticky header. Hidden for reduced motion. */
export function ScrollProgress() {
  const reduce = useMediaQuery('(prefers-reduced-motion: reduce)')
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (reduce) return
    let raf = 0
    const update = () => {
      raf = 0
      const el = ref.current
      if (!el) return
      const max = document.documentElement.scrollHeight - window.innerHeight
      el.style.transform = `scaleX(${max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0})`
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [reduce])

  if (reduce) return null
  return <div ref={ref} className="scroll-progress" data-testid="scroll-progress" aria-hidden="true" />
}
