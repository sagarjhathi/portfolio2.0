import { Reveal } from '@/components/fx/Reveal'
import type { Stat } from '@/data/projects'

export interface MetricItem extends Stat {
  /** where an unknown value can be checked */
  href?: string
}

export function MetricsStrip({ items, label }: { items: MetricItem[]; label: string }) {
  return (
    <Reveal>
      <ul aria-label={label} className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border bg-border lg:grid-cols-4">
        {items.map((m) => (
          <li key={m.label} className="bg-card p-5">
            <p className="text-3xl font-bold text-primary">{m.value}</p>
            <p className="mt-1 text-sm text-muted-foreground">
              {m.href ? (
                <a href={m.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-foreground">
                  {m.label}
                </a>
              ) : (
                m.label
              )}
            </p>
          </li>
        ))}
      </ul>
    </Reveal>
  )
}
