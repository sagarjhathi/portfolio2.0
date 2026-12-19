import { useState } from 'react'
import { GithubIcon, ToolIcon } from '@/components/icons'
import { markViewTransition } from '@/lib/viewTransition'
import { Link } from 'react-router-dom'
import { ArrowRight, ExternalLink } from 'lucide-react'
import { Section } from './Section'
import { Reveal } from '@/components/fx/Reveal'
import { CIBadge } from '@/components/ci/CIBadge'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { frameworks, languages, projects, type Framework, type Language, type Project } from '@/data/projects'
import { asset } from '@/lib/assets'
import { cn } from '@/lib/utils'

function FilterGroup<T extends string>({ label, options, value, onChange }: { label: string; options: readonly T[]; value: T | 'All'; onChange: (v: T | 'All') => void }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap items-center gap-2">
      <span className="mr-1 text-sm text-muted-foreground" aria-hidden="true">
        {label}:
      </span>
      {(['All', ...options] as const).map((o) => (
        <button
          key={o}
          type="button"
          aria-pressed={value === o}
          onClick={() => onChange(o)}
          className={cn(
            'rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors',
            value === o ? 'border-primary bg-primary text-primary-foreground' : 'bg-card text-muted-foreground hover:text-foreground',
          )}
        >
          {o}
        </button>
      ))}
    </div>
  )
}

function ProjectCard({ p, n }: { p: Project; n: number }) {
  return (
    <Card className="group flex h-full flex-col overflow-hidden border-input transition-colors hover:border-primary focus-within:border-primary">
      <div className="flex items-center justify-between border-b bg-muted px-5 py-2.5 font-mono text-xs text-muted-foreground">
        <span>
          <span className="font-semibold text-foreground">project {String(n).padStart(2, "0")}</span> / {String(projects.length).padStart(2, "0")}
        </span>
        <span>{p.slug}</span>
      </div>
      <Link to={`/projects/${p.slug}`} viewTransition onClick={markViewTransition} aria-label={`${p.name}, ${p.stack}: project details`} tabIndex={-1} className="block overflow-hidden border-b">
        <img src={asset(p.thumb)} alt={p.thumbAlt} width={1680} height={720} loading="lazy" decoding="async" style={{ viewTransitionName: `project-${p.slug}` }} className="aspect-[7/3] w-full object-cover" />
      </Link>
      <div className="flex flex-1 flex-col gap-4 p-5">
        <h3 className="text-xl font-semibold leading-snug">
          <Link to={`/projects/${p.slug}`} viewTransition onClick={markViewTransition} className="underline-offset-4 decoration-1 hover:underline group-hover:underline group-focus-within:underline">
            {p.name}
            <span className="sr-only"> ({p.stack})</span>
          </Link>
        </h3>
        <p className="-mt-2 flex flex-wrap items-center gap-x-1.5 gap-y-1 font-mono text-sm font-medium" aria-hidden="true">{p.stack.split(" + ").map((t, i) => (
                <span key={t} className="inline-flex items-center gap-1.5">
                  {i > 0 && <span aria-hidden="true" className="text-muted-foreground">+</span>}
                  <span className="inline-flex items-center gap-1.5 rounded-sm bg-primary px-2.5 py-1 text-primary-foreground">
                    <ToolIcon name={t} className="size-3.5" />
                    {t}
                  </span>
                </span>
              ))}</p>
        <p className="text-sm leading-relaxed text-muted-foreground">{p.summary}</p>
        <ul aria-label="Key technologies" className="flex flex-wrap gap-1.5">
          {p.badges.map((b) => (
            <li key={b}>
              <Badge variant="mono" className="gap-1.5">
                <ToolIcon name={b} className="size-3.5" />
                {b}
              </Badge>
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap items-center gap-2 pt-2">
          <CIBadge repo={p.repoSlug} workflow={p.ciWorkflow} />
        </div>
        <div className="flex flex-wrap gap-2">
          <Button size="sm" asChild>
            <Link to={`/projects/${p.slug}`} viewTransition onClick={markViewTransition}>
              Details <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" aria-hidden="true" />
            </Link>
          </Button>
          <Button size="sm" variant="secondary" asChild>
            <a href={p.repo} target="_blank" rel="noopener noreferrer" aria-label={`${p.name}, ${p.stack}: repository on GitHub`}>
              <GithubIcon className="size-4" /> GitHub
            </a>
          </Button>
          <Button size="sm" variant="secondary" asChild>
            <a href={p.ciReportUrl} target="_blank" rel="noopener noreferrer" aria-label={`${p.name}, ${p.stack}: live CI report`}>
              <ExternalLink className="size-4" aria-hidden="true" /> Live report
            </a>
          </Button>
        </div>
      </div>
    </Card>
  )
}

export function Projects() {
  const [fw, setFw] = useState<Framework | 'All'>('All')
  const [lang, setLang] = useState<Language | 'All'>('All')
  const shown = projects.filter((p) => (fw === 'All' || p.framework === fw) && (lang === 'All' || p.language === lang))

  return (
    <Section id="projects" wide title="Some Things I've Built" intro="Four automation frameworks, each with a public repository and a live CI report.">
      <div className="mb-8 flex flex-col gap-3">
        <FilterGroup label="Tool" options={frameworks} value={fw} onChange={setFw} />
        <FilterGroup label="Language" options={languages} value={lang} onChange={setLang} />
        <p role="status" aria-live="polite" className="text-sm text-muted-foreground">
          Showing {shown.length} of {projects.length} projects
        </p>
      </div>
      {shown.length === 0 ? (
        <p className="rounded-lg border border-dashed p-8 text-center text-muted-foreground">No project uses that combination. Try another filter.</p>
      ) : (
        <ul className="grid gap-x-8 gap-y-14 md:grid-cols-2">
          {shown.map((p, i) => (
            <li key={p.slug}>
              <Reveal delay={(i % 2) * 0.08} className="h-full">
                <ProjectCard p={p} n={projects.indexOf(p) + 1} />
              </Reveal>
            </li>
          ))}
        </ul>
      )}
    </Section>
  )
}


