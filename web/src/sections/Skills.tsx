import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Section } from './Section'
import { Reveal } from '@/components/fx/Reveal'
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { skills, skillsIntro, type SkillItem } from '@/data/profile'
import { projects } from '@/data/projects'
import { ToolIcon } from '@/components/icons'
import { cn } from '@/lib/utils'

export function Skills() {
  const [cat, setCat] = useState<string>('all')
  const [picked, setPicked] = useState<{ cat: string; item: SkillItem } | null>(null)

  const visible = cat === 'all' ? skills : skills.filter((c) => c.id === cat)

  const usedIn = useMemo(() => {
    if (!picked?.item.match) return []
    const m = picked.item.match
    return projects.filter((p) => p.tools.some((t) => t.toLowerCase().includes(m)))
  }, [picked])

  return (
    <Section id="skills" title="Skills & Capabilities" intro={skillsIntro}>
      <div role="group" aria-label="Filter skills by category" className="mb-6 flex flex-wrap gap-2">
        {[{ id: 'all', title: 'All' }, ...skills].map((c) => (
          <button
            key={c.id}
            type="button"
            aria-pressed={cat === c.id}
            onClick={() => setCat(c.id)}
            className={cn(
              'rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors',
              cat === c.id ? 'border-primary bg-primary text-primary-foreground' : 'bg-card text-muted-foreground hover:text-foreground',
            )}
          >
            {c.title}
          </button>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((c, i) => (
          <Reveal key={c.id} delay={i * 0.04} className={cat !== 'all' ? 'md:col-span-2 lg:col-span-3' : undefined}>
            <Card className="h-full overflow-hidden">
              <CardHeader className="gap-1 pb-4">
                <p className="eyebrow flex justify-between" aria-hidden="true">
                  <span>stack / {c.id}</span>
                  <span>{String(c.items.length).padStart(2, '0')}</span>
                </p>
                <CardTitle>{c.title}</CardTitle>
                <CardDescription>{c.blurb}</CardDescription>
              </CardHeader>
              <ul className="border-t">
                {c.items.map((it) => {
                  const on = picked?.cat === c.id && picked.item.name === it.name
                  return (
                    <li key={it.name} className="border-b last:border-b-0">
                      <button
                        type="button"
                        aria-pressed={on}
                        onClick={() => setPicked(on ? null : { cat: c.id, item: it })}
                        title={it.note}
                        className={cn(
                          'flex w-full items-center gap-3 px-5 py-2.5 text-left text-sm transition-colors focus-visible:-outline-offset-2',
                          on ? 'bg-primary text-primary-foreground' : 'hover:bg-accent',
                        )}
                      >
                        <ToolIcon name={it.name} fallback className="size-4" />
                        <span className="font-medium">{it.name}</span>
                        {it.note && <span className={cn('ml-auto font-mono text-xs', on ? 'text-primary-foreground' : 'text-muted-foreground')}>{it.note}</span>}
                      </button>
                    </li>
                  )
                })}
              </ul>
            </Card>
          </Reveal>
        ))}
      </div>

      <div role="status" aria-live="polite" className="mt-6 min-h-12 rounded-lg border border-dashed p-4 text-sm text-muted-foreground">
        {!picked && 'Select a skill to see which projects use it.'}
        {picked && !picked.item.match && `${picked.item.name}: used in my day-to-day work (see Experience).`}
        {picked && picked.item.match && usedIn.length === 0 && `${picked.item.name}: not tied to a published project.`}
        {picked && usedIn.length > 0 && (
          <span>
            <strong className="text-foreground">{picked.item.name}</strong> appears in:{' '}
            {usedIn.map((p, i) => (
              <span key={p.slug}>
                {i > 0 && ', '}
                <Link className="text-primary underline underline-offset-2" to={`/projects/${p.slug}`}>
                  {p.name} ({p.stack})
                </Link>
              </span>
            ))}
          </span>
        )}
      </div>
    </Section>
  )
}


