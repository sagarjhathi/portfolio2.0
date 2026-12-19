import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { Section } from './Section'
import { Reveal } from '@/components/fx/Reveal'
import { Badge } from '@/components/ui/badge'
import { experience, type Job } from '@/data/profile'
import { cn } from '@/lib/utils'

const VISIBLE = 4

function JobEntry({ job }: { job: Job }) {
  const [open, setOpen] = useState(false)
  const moreId = `${job.id}-more`
  const shown = job.points.slice(0, VISIBLE)
  const folded = [...job.points.slice(VISIBLE), ...job.morePoints]
  const bullets = 'space-y-2 text-[0.95rem] leading-relaxed'
  const bullet = (p: string) => (
    <li key={p} className="relative pl-5 before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-3 before:bg-primary">
      {p}
    </li>
  )
  return (
    <div className="relative pl-8 sm:pl-10">
      <span aria-hidden="true" className="absolute left-0 top-2 size-[11px] -translate-x-1/2 rounded-full border-2 border-primary bg-background" />
      <p className="font-mono text-sm text-muted-foreground">{job.date}</p>
      <h3 className="mt-1 text-xl font-semibold">
        {job.role} <span className="text-muted-foreground">@ {job.company}</span>
      </h3>
      <ul aria-label="Focus areas" className="mt-3 flex flex-wrap gap-2">
        {job.tags.map((t) => (
          <li key={t}>
            <Badge variant="outline">{t}</Badge>
          </li>
        ))}
      </ul>
      <ul aria-label="Highlights" className="mt-5 grid gap-px overflow-hidden rounded-md border bg-border sm:grid-cols-2 lg:grid-cols-4">
        {job.impact.map((i) => (
          <li key={i.label} className="bg-card p-3">
            <strong className="block font-mono text-lg font-semibold text-primary">{i.value}</strong>
            <span className="text-sm leading-snug text-muted-foreground">{i.label}</span>
          </li>
        ))}
      </ul>
      <ul className={cn('mt-5', bullets)}>{shown.map(bullet)}</ul>
      <ul id={moreId} hidden={!open} className={cn('mt-2', bullets)}>
        {folded.map(bullet)}
      </ul>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={moreId}
        onClick={() => setOpen((o) => !o)}
        className="mt-3 inline-flex min-h-8 items-center gap-1.5 rounded-sm font-mono text-sm text-primary underline-offset-4 hover:underline"
      >
        {open ? 'Show less' : `Show ${folded.length} more`}
        <ChevronDown className={cn('size-4 transition-transform motion-reduce:transition-none', open && 'rotate-180')} aria-hidden="true" />
      </button>
    </div>
  )
}

export function Experience() {
  return (
    <Section id="experience" title="Work Experience">
      <ol className="ml-[5px] space-y-12 border-l">
        {experience.map((j, i) => (
          <li key={j.id}>
            <Reveal delay={i * 0.05}>
              <JobEntry job={j} />
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}
