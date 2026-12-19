import type { ReactNode } from 'react'
import { Reveal } from '@/components/fx/Reveal'
import { sectionIds } from '@/data/nav'
import { cn } from '@/lib/utils'

export function Section({
  id,
  title,
  intro,
  children,
  className,
  wide,
}: {
  id: string
  title: string
  intro?: string
  children: ReactNode
  className?: string
  /** wider content column (used by the project cards) */
  wide?: boolean
}) {
  const idx = sectionIds.indexOf(id as (typeof sectionIds)[number])
  const eyebrow = idx >= 0 ? `${String(idx + 1).padStart(2, '0')} / ${id}` : id
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn('scroll-mt-20 py-16 sm:py-24', className)}>
      <div className={cn("mx-auto px-4 sm:px-6", wide ? "max-w-[96rem]" : "max-w-6xl")}>
        <Reveal>
          <p className="eyebrow mb-3" aria-hidden="true">{eyebrow}</p>
          <h2 id={`${id}-title`} className="text-3xl font-semibold tracking-tight sm:text-4xl">
            {title}
          </h2>
          {intro && <p className="mt-3 max-w-2xl text-muted-foreground">{intro}</p>}
        </Reveal>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  )
}

