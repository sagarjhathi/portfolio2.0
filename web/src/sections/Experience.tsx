import { useState } from 'react'
import { Section } from './Section'
import { Reveal } from '@/components/fx/Reveal'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { experience, type Job } from '@/data/profile'

function JobCard({ job }: { job: Job }) {
  const [more, setMore] = useState(false)
  const moreId = `${job.id}-more`
  return (
    <Card className="p-6">
      <p className="font-mono text-sm text-primary">{job.date}</p>
      <h3 className="mt-1 text-xl font-semibold">
        {job.role} <span className="text-primary">@ {job.company}</span>
      </h3>
      <ul aria-label="Focus areas" className="mt-3 flex flex-wrap gap-2">
        {job.tags.map((t) => (
          <li key={t}>
            <Badge>{t}</Badge>
          </li>
        ))}
      </ul>
      <ul aria-label="Highlights" className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {job.impact.map((i) => (
          <li key={i.label} className="rounded-md bg-muted p-3">
            <strong className="block text-lg text-primary">{i.value}</strong>
            <span className="text-sm text-muted-foreground">{i.label}</span>
          </li>
        ))}
      </ul>
      <ul className="mt-5 list-disc space-y-2 pl-5 marker:text-primary">
        {job.points.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
      <ul id={moreId} hidden={!more} className="mt-2 list-disc space-y-2 pl-5 marker:text-primary">
        {job.morePoints.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
      <Button variant="link" className="mt-2 px-0" aria-expanded={more} aria-controls={moreId} onClick={() => setMore((m) => !m)}>
        {more ? 'Show less' : `Show ${job.morePoints.length} more`}
      </Button>
    </Card>
  )
}

export function Experience() {
  return (
    <Section id="experience" title="Work Experience">
      <ol className="space-y-6">
        {experience.map((j, i) => (
          <li key={j.id}>
            <Reveal delay={i * 0.05}>
              <JobCard job={j} />
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}
