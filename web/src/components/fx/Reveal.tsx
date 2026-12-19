import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

/**
 * Motion is spent once: the hero opens with a short staggered entrance (pass `intro`).
 * Everywhere else Reveal renders its children as they are, so the page is complete at rest.
 */
export function Reveal({ children, delay = 0, className, intro = false }: { children: ReactNode; delay?: number; className?: string; intro?: boolean }) {
  const reduce = useReducedMotion()
  if (reduce || !intro) return <div className={className}>{children}</div>
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}
