import { useEffect } from 'react'
import { GithubIcon, SiteMark, ToolIcon } from '@/components/icons'
import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ExternalLink, PlayCircle } from 'lucide-react'
import { PageTransition } from '@/components/fx/PageTransition'
import { Reveal } from '@/components/fx/Reveal'
import { CIBadge } from '@/components/ci/CIBadge'
import { FlowDiagram } from '@/components/diagram/FlowDiagram'
import { FileMapDiagram } from '@/components/diagram/FileMapDiagram'
import { fileMaps } from '@/data/fileMaps'
import { CodeBlock } from '@/components/code/CodeBlock'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { MetricsStrip, type MetricItem } from '@/sections/MetricsStrip'
import { comparisons, counterpart, getProject, neighbours, type Project } from '@/data/projects'
import { asset } from '@/lib/assets'

function H2({ id, n, children }: { id: string; n: string; children: string }) {
  return (
    <h2 id={id} className="text-2xl font-bold tracking-tight sm:text-3xl">
      <span className="mr-2 font-mono text-primary">{n}.</span>
      {children}
    </h2>
  )
}

function ReportDialog({ p }: { p: Project }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary">
          <ExternalLink className="size-4" aria-hidden="true" /> Preview report
        </Button>
      </DialogTrigger>
      <DialogContent
        className="h-[90dvh] max-h-[56rem] max-w-6xl grid-rows-[auto_minmax(0,1fr)_auto]"
        // Focus the dialog itself, not the report iframe: keys pressed inside a cross-origin iframe never reach
        // the page, so Esc would not close it.
        onOpenAutoFocus={(e) => {
          e.preventDefault()
          ;(e.currentTarget as HTMLElement).focus()
        }}
      >
        <div className="pr-8">
          <DialogTitle className="text-lg font-semibold">
            {p.name} ({p.stack}): live report
          </DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground">
            Loaded from GitHub Pages. If the preview stays blank, open the report in a new tab.
          </DialogDescription>
        </div>
        <iframe src={p.ciReportUrl} title={`${p.name} (${p.stack}) CI report`} loading="lazy" className="size-full rounded-md border bg-white" referrerPolicy="no-referrer" />
        <div className="flex justify-end">
          <Button asChild>
            <a href={p.ciReportUrl} target="_blank" rel="noopener noreferrer">
              Open in new tab <ExternalLink className="size-4" aria-hidden="true" />
            </a>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}

function ProjectBody({ p }: { p: Project }) {
  const other = counterpart(p)
  const { prev, next } = neighbours(p.slug)
  const rows = comparisons[p.family]

  const metrics: MetricItem[] = []
  const { tests, coverage, passRate, runtime, facts } = p.metrics
  if (tests) metrics.push(tests)
  if (coverage) metrics.push(coverage)
  if (passRate) metrics.push(passRate)
  if (runtime) metrics.push(runtime)
  metrics.push(...facts)
  if (!passRate || !runtime) {
    metrics.push({ value: 'Live', label: 'Pass rate and run time: see the latest CI report', href: p.ciReportUrl })
  }

  return (
    <article>
      <header className="mx-auto max-w-6xl px-4 pb-10 pt-10 sm:px-6">
        <Link to={{ pathname: '/', hash: 'projects' }} className="inline-flex min-h-8 items-center gap-2 text-sm text-muted-foreground hover:text-primary">
          <ArrowLeft className="size-4" aria-hidden="true" /> Back to projects
        </Link>
        <div className="mt-6 grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              <SiteMark site={p.family} className="mb-4 block h-8 w-auto" />
              {p.name}
              <span className="mt-3 flex items-center gap-4 text-primary">
                <span className="flex gap-2" aria-hidden="true">
                  {p.stack.split(" + ").map((t) => (
                    <span key={t} className="grid size-11 place-items-center rounded-md border-2 border-primary bg-card">
                      <ToolIcon name={t} className="size-6" />
                    </span>
                  ))}
                </span>
                <span className="text-2xl font-semibold sm:text-3xl">{p.stack}</span>
              </span>
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{p.lead}</p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button asChild>
                <a href={p.repo} target="_blank" rel="noopener noreferrer">
                  <GithubIcon className="size-4" /> View repository
                </a>
              </Button>
              <Button variant="outline" asChild>
                <a href={p.ciReportUrl} target="_blank" rel="noopener noreferrer">
                  Live reports <ExternalLink className="size-4" aria-hidden="true" />
                </a>
              </Button>
              <ReportDialog p={p} />
              {p.demoVideoId && (
                <Button variant="ghost" asChild>
                  <a href={`https://www.youtube.com/watch?v=${p.demoVideoId}`} target="_blank" rel="noopener noreferrer">
                    <PlayCircle className="size-4" aria-hidden="true" /> Demo video
                  </a>
                </Button>
              )}
              {other && (
                <Button variant="ghost" asChild>
                  <Link to={`/projects/${other.slug}`}>See the {other.stack} version</Link>
                </Button>
              )}
            </div>
            <div className="mt-5">
              <CIBadge repo={p.repoSlug} workflow={p.ciWorkflow} />
            </div>
            <ul aria-label="Main technologies" className="mt-5 flex flex-wrap gap-2">
              {p.badges.map((b) => (
                <li key={b}>
                  <Badge variant="mono" className="gap-1.5">
                    <ToolIcon name={b} className="size-3.5" />
                    {b}
                  </Badge>
                </li>
              ))}
            </ul>
          </div>
          <a href={p.ciReportUrl} target="_blank" rel="noopener noreferrer" aria-label={`Open the live report for ${p.name} (${p.stack}), opens in a new tab`} className="block overflow-hidden rounded-lg border">
            <img src={asset(p.thumb)} alt={p.thumbAlt} width={1440} height={720} decoding="async" style={{ viewTransitionName: `project-${p.slug}` }} className="aspect-[2/1] w-full object-cover" />
          </a>
        </div>
        <dl className="mt-10 grid grid-cols-2 gap-4 rounded-lg border bg-card p-5 sm:grid-cols-4">
          {p.specs.map((s) => (
            <div key={s.label}>
              <dt className="text-xs uppercase tracking-wide text-muted-foreground">{s.label}</dt>
              <dd className="mt-1 font-semibold">{s.value}</dd>
            </div>
          ))}
        </dl>
      </header>

      <div className="mx-auto max-w-6xl space-y-16 px-4 pb-16 sm:px-6">
        <MetricsStrip label={`${p.name} (${p.stack}) metrics`} items={metrics} />

        <nav aria-label="On this page" className="flex flex-wrap gap-2">
          {[['overview', 'Overview'], ['features', 'What’s special'], ['architecture', 'Architecture'], ['pipeline', 'CI pipeline'], ['stack', 'Tech & tools'], ['compare', 'Java vs Playwright'], ['run', 'Run & reports']].map(([id, l]) => (
            <Link key={id} to={{ hash: id }} className="rounded-full border bg-card px-3 py-1 text-sm text-muted-foreground hover:text-primary">
              {l}
            </Link>
          ))}
        </nav>

        <section aria-labelledby="overview" className="space-y-4">
          <H2 id="overview" n="01">Overview</H2>
          {p.overview.map((t) => (
            <p key={t} className="max-w-3xl text-lg text-muted-foreground">{t}</p>
          ))}
          {p.overviewList && (
            <ul className="max-w-3xl list-disc space-y-2 pl-6 text-muted-foreground marker:text-primary">
              {p.overviewList.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          )}
        </section>

        <section aria-labelledby="features" className="space-y-6">
          <H2 id="features" n="02">What makes it special</H2>
          <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {p.highlights.map((h, i) => (
              <li key={h.title} className={h.tag === 'Second flow' || h.tag === 'Second suite' ? 'md:col-span-2 lg:col-span-3' : undefined}>
                <Reveal delay={(i % 3) * 0.05} className="h-full">
                  <Card className="h-full p-5">
                    <Badge>{h.tag}</Badge>
                    <h3 className="mt-3 text-lg font-semibold">{h.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{h.body}</p>
                  </Card>
                </Reveal>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="architecture" className="space-y-4">
          <H2 id="architecture" n="03">Architecture</H2>
          <p className="text-muted-foreground">{p.architectureIntro}</p>
          {fileMaps[p.slug] && <FileMapDiagram spec={fileMaps[p.slug]} />}
          {p.flows
            .filter((f) => f.section === 'architecture' && !(fileMaps[p.slug] && f.id === 'layers'))
            .map((f) => (
              <FlowDiagram key={f.id} spec={f} />
            ))}
          <ol className="space-y-2">
            {p.architecture.map((a, i) => (
              <li key={a.name} className="flex gap-4 rounded-lg border bg-card p-4" style={{ marginLeft: `${Math.min(i, 3) * 0.75}rem` }}>
                <span className="font-mono text-primary">{i + 1}</span>
                <p>
                  <strong>{a.name}</strong>
                  <span className="text-muted-foreground"> — {a.body}</span>
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="pipeline" className="space-y-4">
          <H2 id="pipeline" n="04">CI pipeline</H2>
          <p className="text-muted-foreground">{p.pipelineIntro}</p>
          {p.flows.filter((f) => f.section === 'pipeline').map((f) => (
            <FlowDiagram key={f.id} spec={f} />
          ))}
          <details className="rounded-lg border bg-card p-4">
            <summary className="min-h-8 cursor-pointer py-1 font-mono text-sm text-muted-foreground">Read the pipeline steps as text</summary>
            <ol className="mt-4 space-y-3">
              {p.pipeline.map((s, i) => (
                <li key={s.title} className="text-sm text-muted-foreground">
                  <strong className="text-foreground"><span className="mr-1 font-mono text-primary">{i + 1} ·</span>{s.title}</strong>
                  {' — '}
                  {s.body}
                  {s.fan && <span className="font-mono"> ({s.fan.join(', ')})</span>}
                </li>
              ))}
            </ol>
          </details>
          {p.pipelineNote && <p className="text-sm text-muted-foreground">{p.pipelineNote}</p>}
        </section>

        <section aria-labelledby="stack" className="space-y-6">
          <H2 id="stack" n="05">Tech &amp; tools, by importance</H2>
          <p className="text-muted-foreground">Listed from the tools the project cannot work without to the ones that make it pleasant to run and share.</p>
          {p.tiers.map((t, i) => (
            <div key={t.label}>
              <h3 className="mb-3 font-semibold">
                <span className="font-mono text-primary">Tier {i + 1}</span> · {t.label}
              </h3>
              <ul className="grid gap-4 md:grid-cols-3">
                {t.tools.map((tool) => (
                  <li key={tool.name}>
                    <Card className="h-full p-4">
                      <h4 className="font-semibold">{tool.name}</h4>
                      <p className="text-xs uppercase tracking-wide text-primary">{tool.role}</p>
                      <p className="mt-2 text-sm text-muted-foreground">{tool.body}</p>
                    </Card>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section aria-labelledby="compare" className="space-y-4">
          <H2 id="compare" n="06">Same problem, two stacks</H2>
          {other && (
            <p className="text-muted-foreground">
              The same scenarios are also built with {other.stack}. <Link className="text-primary underline underline-offset-2" to={`/projects/${other.slug}`}>See that version</Link>.
            </p>
          )}
          <figure className="overflow-hidden rounded-lg border">
            <figcaption className="flex items-center justify-between border-b bg-muted px-4 py-2 font-mono text-xs text-muted-foreground">
              <span>stacks.diff</span>
              <span>selenium..playwright</span>
            </figcaption>
            <pre tabIndex={0} aria-label="Selenium versus Playwright, first rows of the comparison" className="overflow-x-auto bg-card p-4 font-mono text-[13px] leading-6">
              {rows.slice(0, 4).map((r) => (
                <span key={r.label} className="block">
                  <span className="block whitespace-pre-wrap text-destructive">{`- ${r.label}: ${r.selenium}`}</span>
                  <span className="block whitespace-pre-wrap text-success">{`+ ${r.label}: ${r.playwright}`}</span>
                </span>
              ))}
            </pre>
          </figure>
          <div className="overflow-x-auto rounded-lg border focus-visible:outline-2 focus-visible:outline-ring" tabIndex={0} role="region" aria-label="Java and Playwright comparison table">
            <table className="w-full min-w-[32rem] text-left text-sm">
              <caption className="sr-only">Java and Selenium compared with Playwright and TypeScript</caption>
              <thead className="bg-muted">
                <tr>
                  <th scope="col" className="p-3"><span className="sr-only">Aspect</span></th>
                  <th scope="col" className="p-3">Java + Selenium{p.framework === 'Selenium' && ' (this page)'}</th>
                  <th scope="col" className="p-3">Playwright + TypeScript{p.framework === 'Playwright' && ' (this page)'}</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.label} className="border-t">
                    <th scope="row" className="p-3 font-medium">{r.label}</th>
                    <td className={`p-3 ${p.framework === 'Selenium' ? 'bg-accent/40' : ''}`}>{r.selenium}</td>
                    <td className={`p-3 ${p.framework === 'Playwright' ? 'bg-accent/40' : ''}`}>{r.playwright}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section aria-labelledby="run" className="space-y-6">
          <H2 id="run" n="07">Run it &amp; watch it</H2>
          <ul className="grid gap-4 md:grid-cols-3">
            <li>
              <a className="block h-full rounded-lg border bg-card p-4 hover:border-primary" href={p.ciReportUrl} target="_blank" rel="noopener noreferrer">
                <b>Live reports</b>
                <span className="mt-1 block text-sm text-muted-foreground">The latest generated test reports on GitHub Pages.</span>
                <em className="mt-2 block text-sm not-italic text-primary">Open reports →<span className="sr-only"> (new tab)</span></em>
              </a>
            </li>
            <li>
              <a className="block h-full rounded-lg border bg-card p-4 hover:border-primary" href={p.repo} target="_blank" rel="noopener noreferrer">
                <b>Source code</b>
                <span className="mt-1 block text-sm text-muted-foreground">The full framework, workflow and README on GitHub.</span>
                <em className="mt-2 block text-sm not-italic text-primary">View repository →<span className="sr-only"> (new tab)</span></em>
              </a>
            </li>
            {p.demoVideoId && (
              <li>
                <a className="block h-full rounded-lg border bg-card p-4 hover:border-primary" href={`https://www.youtube.com/watch?v=${p.demoVideoId}`} target="_blank" rel="noopener noreferrer">
                  <b>Demo video</b>
                  <span className="mt-1 block text-sm text-muted-foreground">A recorded run of the suite.</span>
                  <em className="mt-2 block text-sm not-italic text-primary">Watch on YouTube →<span className="sr-only"> (new tab)</span></em>
                </a>
              </li>
            )}
          </ul>

          <Tabs defaultValue={p.snippets[0].id}>
            <TabsList aria-label="Code snippets">
              {p.snippets.map((s) => (
                <TabsTrigger key={s.id} value={s.id}>{s.label}</TabsTrigger>
              ))}
            </TabsList>
            {p.snippets.map((s) => (
              <TabsContent key={s.id} value={s.id}>
                <CodeBlock snippet={s} />
              </TabsContent>
            ))}
          </Tabs>

          <p className="rounded-lg border border-dashed p-4 text-sm leading-relaxed text-muted-foreground">
            <strong className="text-foreground">Known limits: </strong>
            {p.limits}
          </p>

          {p.demoVideoId && (
            <div className="aspect-video overflow-hidden rounded-lg border">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${p.demoVideoId}`}
                title={`${p.name} demo video`}
                loading="lazy"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="size-full"
              />
            </div>
          )}
        </section>

        <nav aria-label="Project navigation" className="grid gap-4 border-t pt-8 sm:grid-cols-2">
          <div>
            {prev && (
              <Link to={`/projects/${prev.slug}`} className="group block rounded-lg border bg-card p-4 hover:border-primary">
                <span className="flex items-center gap-1 text-xs uppercase tracking-wide text-muted-foreground"><ArrowLeft className="size-3" aria-hidden="true" /> Previous</span>
                <span className="mt-1 block font-semibold group-hover:text-primary">{prev.name} · {prev.stack}</span>
              </Link>
            )}
          </div>
          <div>
            {next ? (
              <Link to={`/projects/${next.slug}`} className="group block rounded-lg border bg-card p-4 text-right hover:border-primary">
                <span className="flex items-center justify-end gap-1 text-xs uppercase tracking-wide text-muted-foreground">Next <ArrowRight className="size-3" aria-hidden="true" /></span>
                <span className="mt-1 block font-semibold group-hover:text-primary">{next.name} · {next.stack}</span>
              </Link>
            ) : (
              <Link to={{ pathname: '/', hash: 'projects' }} className="group block rounded-lg border bg-card p-4 text-right hover:border-primary">
                <span className="flex items-center justify-end gap-1 text-xs uppercase tracking-wide text-muted-foreground">Done <ArrowRight className="size-3" aria-hidden="true" /></span>
                <span className="mt-1 block font-semibold group-hover:text-primary">All projects</span>
              </Link>
            )}
          </div>
        </nav>
      </div>
    </article>
  )
}

export default function ProjectPage() {
  const { slug } = useParams()
  const p = getProject(slug)

  useEffect(() => {
    if (!p) return
    const origin = "https://sagarjhathi.github.io"
    const url = `${origin}${import.meta.env.BASE_URL}projects/${p.slug}`
    const title = `${p.name} · ${p.stack} | Sagar Hathi`
    const prevTitle = document.title
    const restore: (() => void)[] = []
    const setAttr = (selector: string, attr: string, value: string) => {
      const el = document.head.querySelector<HTMLElement>(selector)
      if (!el) return
      const prev = el.getAttribute(attr)
      el.setAttribute(attr, value)
      restore.push(() => prev !== null && el.setAttribute(attr, prev))
    }
    document.title = title
    setAttr("link[rel=canonical]", "href", url)
    setAttr("meta[name=description]", "content", p.summary)
    setAttr("meta[property=\"og:title\"]", "content", title)
    setAttr("meta[property=\"og:description\"]", "content", p.summary)
    setAttr("meta[property=\"og:url\"]", "content", url)
    return () => {
      document.title = prevTitle
      restore.forEach((fn) => fn())
    }
  }, [p])

  if (!p) return <Navigate to="/404" replace />
  return (
    <PageTransition>
      <ProjectBody key={p.slug} p={p} />
    </PageTransition>
  )
}

