import { useState } from 'react'
import { ArrowDown, ArrowRight, Check, Minus, X } from 'lucide-react'
import { cn } from '@/lib/utils'

// A CI workflow as three jobs, step by step. Pick a scenario and each step shows whether it runs, fails or is skipped.
// The matrix job has one status column per shard.
export interface CIStep {
  id: string
  name: string
  note?: string
}
interface CIJob {
  name: string
  runner: string
  about: string
  steps: CIStep[]
}
export interface CIScenario {
  id: string
  label: string
  summary: string
  /** step ids; "id:shardIndex" targets one shard of the matrix job. Anything not listed runs and passes. */
  fail?: string[]
  skip?: string[]
  /** lines of the Discord message this run sends */
  message: string[]
}
export interface CIRunSpec {
  title: string
  file: string
  check: CIJob
  matrix: CIJob & { shards: { short: string; full: string }[] }
  publish: CIJob
  /** what passes from check to test, and from test to publish */
  handoffs: [string, string]
  scenarios: CIScenario[]
  note: string
}

type State = 'pass' | 'fail' | 'skip'

const word: Record<State, string> = { pass: 'passed', fail: 'failed', skip: 'skipped' }

function Mark({ state, delay }: { state: State; delay: number }) {
  const Icon = state === 'pass' ? Check : state === 'fail' ? X : Minus
  return (
    <span
      className={cn(
        'ci-mark grid size-5 shrink-0 place-items-center rounded-sm border',
        state === 'pass' && 'border-success text-success',
        state === 'fail' && 'border-destructive bg-destructive text-background',
        state === 'skip' && 'border-dashed border-input text-muted-foreground',
      )}
      style={{ animationDelay: `${delay}ms` }}
    >
      <Icon className="size-3.5" strokeWidth={3} aria-hidden="true" />
      <span className="sr-only">{word[state]}</span>
    </span>
  )
}

function StepName({ step, skipped }: { step: CIStep; skipped: boolean }) {
  return (
    <span className={cn('min-w-0 flex-1', skipped && 'text-muted-foreground')}>
      <span className="block text-sm leading-snug">{step.name}</span>
      {step.note && <span className="block text-xs text-muted-foreground">{step.note}</span>}
    </span>
  )
}

function JobHead({ job, copies }: { job: CIJob; copies?: number }) {
  return (
    <div className="border-b bg-muted px-3 py-2">
      <h3 className="flex items-baseline justify-between gap-2 font-mono text-sm font-semibold">
        <span>
          {job.name}
          {copies && <span className="font-normal text-muted-foreground"> × {copies}</span>}
        </span>
        <span className="text-xs font-normal text-muted-foreground">{job.runner}</span>
      </h3>
      <p className="mt-1 text-xs leading-snug text-muted-foreground">{job.about}</p>
    </div>
  )
}

function Handoff({ label }: { label: string }) {
  return (
    <div className="flex items-center justify-center gap-2 py-1 text-muted-foreground lg:w-20 lg:flex-col lg:self-center lg:py-0">
      <ArrowDown className="size-4 lg:hidden" aria-hidden="true" />
      <ArrowRight className="hidden size-5 lg:block" aria-hidden="true" />
      <span className="text-center font-mono text-[11px] leading-tight">{label}</span>
    </div>
  )
}

export function CIRunDiagram({ spec }: { spec: CIRunSpec }) {
  const [id, setId] = useState(spec.scenarios[0].id)
  const scenario = spec.scenarios.find((s) => s.id === id) ?? spec.scenarios[0]
  const stateOf = (step: string, shard?: number): State => {
    const hit = (list?: string[]) => !!list && (list.includes(step) || (shard !== undefined && list.includes(`${step}:${shard}`)))
    return hit(scenario.fail) ? 'fail' : hit(scenario.skip) ? 'skip' : 'pass'
  }
  // one wave from left to right: each job starts after the one before it
  const delay = (job: number, step: number) => job * 450 + step * 55

  const list = (job: CIJob, index: number) => (
    <ol>
      {job.steps.map((s, i) => {
        const state = stateOf(s.id)
        return (
          <li key={s.id} className={cn('flex min-h-11 items-center gap-3 border-t px-3 py-1.5 first:border-t-0', state === 'fail' && 'bg-destructive/10')}>
            <Mark key={scenario.id} state={state} delay={delay(index, i)} />
            <StepName step={s} skipped={state === 'skip'} />
          </li>
        )
      })}
    </ol>
  )

  const card = 'overflow-hidden rounded-md border border-input bg-card'
  const { matrix } = spec

  return (
    <figure className="overflow-hidden rounded-lg border bg-card">
      <figcaption className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2 font-mono text-xs text-muted-foreground">
        <span>ci-run.diagram</span>
        <span>{spec.file}</span>
      </figcaption>

      <div role="region" aria-label={spec.title}>
        <div className="border-b p-4">
          <div role="group" aria-label="What happens in this run" className="flex flex-wrap gap-2">
            {spec.scenarios.map((s) => (
              <button
                key={s.id}
                type="button"
                aria-pressed={s.id === scenario.id}
                onClick={() => setId(s.id)}
                className={cn(
                  'min-h-9 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors',
                  s.id === scenario.id ? 'border-primary bg-primary text-primary-foreground' : 'bg-card text-muted-foreground hover:text-foreground',
                )}
              >
                {s.label}
              </button>
            ))}
          </div>
          <p role="status" className="mt-3 max-w-3xl text-sm lg:min-h-10">{scenario.summary}</p>
        </div>

        <div className="flex flex-col p-4 lg:flex-row lg:items-start">
          <div className={cn(card, 'lg:flex-1')}>
            <JobHead job={spec.check} />
            {list(spec.check, 0)}
          </div>

          <Handoff label={spec.handoffs[0]} />

          {/* the offset outlines behind the card stand for the other copies of the matrix job */}
          <div className="relative mr-2 mb-2 lg:flex-[1.4]">
            <div aria-hidden="true" className="absolute inset-0 translate-x-2 translate-y-2 rounded-md border border-input" />
            <div aria-hidden="true" className="absolute inset-0 translate-x-1 translate-y-1 rounded-md border border-input bg-card" />
            <div className={cn(card, 'relative')}>
              <JobHead job={matrix} copies={matrix.shards.length} />
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b">
                    <th scope="col" className="px-3 py-1.5 text-left text-xs font-normal text-muted-foreground">Step</th>
                    {matrix.shards.map((s) => (
                      <th key={s.full} scope="col" title={s.full} className="w-9 px-0.5 py-1.5 sm:w-14 sm:px-1 font-mono text-[10px] font-normal text-muted-foreground">
                        <abbr title={s.full} className="no-underline">{s.short}</abbr>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {matrix.steps.map((step, i) => (
                    <tr key={step.id} className="h-11 border-t first:border-t-0">
                      <th scope="row" className="px-3 py-1.5 text-left font-normal">
                        <StepName step={step} skipped={matrix.shards.every((_, n) => stateOf(step.id, n) === 'skip')} />
                      </th>
                      {matrix.shards.map((s, n) => {
                        const state = stateOf(step.id, n)
                        return (
                          <td key={s.full} className={cn('px-0.5 sm:px-1', state === 'fail' && 'bg-destructive/10')}>
                            <span className="flex justify-center">
                              <Mark key={scenario.id} state={state} delay={delay(1, i)} />
                            </span>
                          </td>
                        )
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <Handoff label={spec.handoffs[1]} />

          <div className={cn(card, 'lg:flex-1')}>
            <JobHead job={spec.publish} />
            {list(spec.publish, 2)}
          </div>
        </div>

        <div className="border-t p-4">
          <p className="text-xs text-muted-foreground">The message this run sends to Discord</p>
          <div className="mt-2 max-w-xl border-l-4 border-input bg-muted px-4 py-3 text-sm">
            {scenario.message.map((line, i) => (
              <p key={line} className={cn(i === 0 && 'font-semibold')}>{line}</p>
            ))}
          </div>
        </div>
      </div>

      <p className="border-t px-4 py-2 text-xs text-muted-foreground">{spec.note}</p>
    </figure>
  )
}
