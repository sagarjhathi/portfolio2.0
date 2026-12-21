import { useState } from 'react'
import { GithubIcon, SiteMark } from '@/components/icons'
import { markViewTransition } from '@/lib/viewTransition'
import { Link } from 'react-router-dom'
import { ArrowRight, ExternalLink } from 'lucide-react'
import { Section } from './Section'
import { Reveal } from '@/components/fx/Reveal'
import { CIBadge } from '@/components/ci/CIBadge'
import { Card } from '@/components/ui/card'
import { frameworks, languages, projects, type Family, type Framework, type Language, type Project } from '@/data/projects'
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

const families: Record<Family, { name: string; intro: string }> = {
  amazon: { name: "Amazon Filter Automation", intro: "Filter checks on amazon.in, built once with Java + Selenium and again with Playwright + TypeScript." },
  youtube: { name: "YouTube Language Validator", intro: "Language checks on YouTube across 50+ locales, built in both stacks." },
}

const link = "relative z-10 inline-flex min-h-8 items-center gap-1.5 text-sm font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"

function ProjectCard({ p }: { p: Project }) {
  const facts = p.metrics.facts.slice(0, 3)
  return (
    <Card className="group relative flex h-full flex-col overflow-hidden border-input transition-[border-color,transform] duration-200 hover:border-primary focus-within:border-primary motion-safe:hover:-translate-y-0.5">
      <img src={asset(p.thumb)} alt={p.thumbAlt} width={1440} height={720} loading="lazy" decoding="async" style={{ viewTransitionName: `project-${p.slug}` }} className="aspect-[2/1] w-full border-b object-cover" />
      <div className="flex flex-1 flex-col gap-5 p-6">
        <div>
          <h4 className="flex items-center justify-between gap-3 text-2xl font-semibold tracking-tight">
            <Link
              to={`/projects/${p.slug}`}
              viewTransition
              onClick={markViewTransition}
              className="underline-offset-4 decoration-1 after:absolute after:inset-0 after:content-[''] group-hover:underline focus-visible:outline-offset-4"
            >
              {p.stack}
              <span className="sr-only">: {p.name}, project details</span>
            </Link>
            <ArrowRight className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-foreground motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" aria-hidden="true" />
          </h4>
        </div>
        <p className="line-clamp-3 text-[0.95rem] leading-relaxed text-muted-foreground">{p.summary}</p>
        <dl className="mt-auto grid grid-cols-3 gap-4 border-t pt-5">
          {facts.map((f) => (
            <div key={f.label}>
              <dt className="sr-only">{f.label}</dt>
              <dd className="text-2xl font-semibold leading-none tabular-nums">{f.value}</dd>
              <p aria-hidden="true" className="mt-2 text-xs leading-snug text-muted-foreground">{f.label}</p>
            </div>
          ))}
        </dl>
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-t pt-4">
          <CIBadge repo={p.repoSlug} workflow={p.ciWorkflow} />
          <div className="flex items-center gap-4">
            <a href={p.repo} target="_blank" rel="noopener noreferrer" className={link} aria-label={`${p.name}, ${p.stack}: repository on GitHub`}>
              <GithubIcon className="size-4" /> GitHub
            </a>
            <a href={p.ciReportUrl} target="_blank" rel="noopener noreferrer" className={link} aria-label={`${p.name}, ${p.stack}: live CI report`}>
              <ExternalLink className="size-4" aria-hidden="true" /> Live report
            </a>
          </div>
        </div>
      </div>
    </Card>
  )
}

export function Projects() {
  const [fw, setFw] = useState<Framework | "All">("All")
  const [lang, setLang] = useState<Language | "All">("All")
  const shown = projects.filter((p) => (fw === "All" || p.framework === fw) && (lang === "All" || p.language === lang))
  const groups = (Object.keys(families) as Family[])
    .map((f) => ({ family: f, items: shown.filter((p) => p.family === f) }))
    .filter((g) => g.items.length > 0)

  return (
    <Section id="projects" title="Some Things I've Built" intro="Four automation frameworks, each with a public repository and a live CI report.">
      <div className="mb-10 flex flex-col gap-3">
        <FilterGroup label="Tool" options={frameworks} value={fw} onChange={setFw} />
        <FilterGroup label="Language" options={languages} value={lang} onChange={setLang} />
        <p role="status" aria-live="polite" className="text-sm text-muted-foreground">
          Showing {shown.length} of {projects.length} projects
        </p>
      </div>
      {groups.length === 0 ? (
        <p className="rounded-lg border border-dashed p-8 text-center text-muted-foreground">No project uses that combination. Try another filter.</p>
      ) : (
        <div className="flex flex-col gap-20">
          {groups.map((g) => (
            <section key={g.family} aria-labelledby={`group-${g.family}`}>
              <Reveal>
                <div className="mb-6 flex flex-wrap items-end justify-between gap-x-8 gap-y-2 border-b pb-5">
                  <div>
                    <p className="eyebrow flex items-center gap-2"><SiteMark site={g.family} className="h-5 w-auto" />{g.family === "amazon" ? "amazon.in" : "youtube.com"}</p>
                    <h3 id={`group-${g.family}`} className="mt-1.5 text-2xl font-semibold tracking-tight sm:text-3xl">{families[g.family].name}</h3>
                  </div>
                  <p className="max-w-xl text-sm text-muted-foreground sm:text-right">{families[g.family].intro}</p>
                </div>
              </Reveal>
              <ul className="grid gap-8 md:grid-cols-2">
                {g.items.map((p, i) => (
                  <li key={p.slug}>
                    <Reveal delay={i * 0.08} className="h-full">
                      <ProjectCard p={p} />
                    </Reveal>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </Section>
  )
}
