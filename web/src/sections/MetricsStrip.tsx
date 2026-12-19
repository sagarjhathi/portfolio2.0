import { Check } from 'lucide-react'
import { Reveal } from '@/components/fx/Reveal'
import type { Stat } from '@/data/projects'

export interface MetricItem extends Stat {
  /** where an unknown value can be checked; shown as the mono source line */
  href?: string
}

function sourceOf(href: string) {
  try {
    const u = new URL(href)
    return (u.host + u.pathname).replace(/\/$/, '')
  } catch {
    return href
  }
}

/** "Results" rows: check + label on the left, large figure on the right, mono source line below. Shows only provided values. */
export function MetricsStrip({ items, label }: { items: MetricItem[]; label: string }) {
  return (
    <Reveal>
      <ul aria-label={label} className="grid gap-px overflow-hidden rounded-lg border bg-border sm:grid-cols-2">
        {items.map((m) => (
          <li key={m.label} className="flex items-start justify-between gap-4 bg-card p-5 sm:[&:last-child:nth-child(odd)]:col-span-2">
            <div className="flex min-w-0 gap-3">
              <Check className="mt-0.5 size-4 shrink-0 text-success" strokeWidth={2.5} aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-sm leading-snug text-foreground">{m.label}</p>
                {m.href && (
                  <p className="mt-1.5 break-all font-mono text-xs text-muted-foreground">
                    <span aria-hidden="true">src: </span>
                    <a href={m.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-foreground" aria-label={`${m.label}: source ${sourceOf(m.href)} (opens in a new tab)`}>
                      {sourceOf(m.href)}
                    </a>
                  </p>
                )}
              </div>
            </div>
            <p className="shrink-0 text-right font-mono text-3xl font-semibold tabular-nums tracking-tight text-primary">{m.value}</p>
          </li>
        ))}
      </ul>
    </Reveal>
  )
}

