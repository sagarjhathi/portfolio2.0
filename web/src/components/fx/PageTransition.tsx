import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { viewTransitionActive } from '@/lib/viewTransition'

export function PageTransition({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion()
  if (reduce || viewTransitionActive()) return <>{children}</>
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}
