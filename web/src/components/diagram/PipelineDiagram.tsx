import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

// A live-run version of the CI pipeline: a trigger fires, four parallel shards run with progress bars, three pass and
// one fails, and the report is still published to GitHub Pages and announced on Discord. The loop rotates through the
// three triggers. Facts come from the project pages: push, pull request, nightly CRON and manual triggers; a matrix of
// parallel shards; Extent and Allure reports published to GitHub Pages and a Discord message, even when a shard fails.
// With reduced motion, or before it scrolls into view, the diagram is the finished static picture.
const mono = 'var(--font-mono)'

/** Stages of one run, in order, and the time (ms) each begins. */
const STAGES = {
  idle: 0,
  fire: 1,
  run: 2,
  shard1: 3,
  shard2: 4,
  shard3: 5,
  shard4: 6,
  publish: 7,
  extent: 8,
  allure: 9,
  pages: 10,
  discord: 11,
  hold: 12,
} as const
const AT = [0, 350, 1150, 2750, 3350, 4050, 4950, 5800, 6200, 6600, 7000, 7400, 8000]
const LOOP = 10200
const DONE = STAGES.hold
/** How long each shard's progress bar takes to fill: from the start of the run to the moment its result lands. */
const FILL = [AT[3] - AT[2], AT[4] - AT[2], AT[5] - AT[2], AT[6] - AT[2]]

const triggers = ['push / PR', 'nightly CRON', 'manual run']
const reportLines = ['Extent', 'Allure', '→ GitHub Pages', '→ Discord']

function Label({ x, y, children }: { x: number; y: number; children: string }) {
  return (
    <text x={x} y={y} fontFamily={mono} fontSize="11" fill="var(--muted-foreground)">
      {children}
    </text>
  )
}

function statusFor(stage: number) {
  if (stage <= STAGES.fire) return { text: 'queued', color: 'var(--muted-foreground)' }
  if (stage < STAGES.shard4) return { text: 'running', color: 'var(--primary)' }
  if (stage === STAGES.shard4) return { text: 'shard failed', color: 'var(--destructive)' }
  if (stage < STAGES.hold) return { text: 'publishing', color: 'var(--primary)' }
  return { text: 'report published', color: 'var(--success)' }
}

export function PipelineDiagram() {
  const reduce = useReducedMotion()
  const figure = useRef<HTMLElement>(null)
  const [stage, setStage] = useState<number>(DONE)
  const [run, setRun] = useState(0)
  const [visible, setVisible] = useState(false)
  const [tabShown, setTabShown] = useState(true)
  const animate = !reduce && visible && tabShown

  // only animate while the diagram is on screen and the tab is in front
  useEffect(() => {
    const el = figure.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.25 })
    io.observe(el)
    const onVis = () => setTabShown(!document.hidden)
    document.addEventListener('visibilitychange', onVis)
    return () => {
      io.disconnect()
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [])

  useEffect(() => {
    if (!animate) {
      setStage(DONE)
      return
    }
    let timers: number[] = []
    const play = () => {
      setStage(STAGES.idle)
      AT.forEach((t, i) => {
        if (i > 0) timers.push(window.setTimeout(() => setStage(i), t))
      })
      timers.push(
        window.setTimeout(() => {
          setRun((r) => r + 1)
          play()
        }, LOOP),
      )
    }
    play()
    return () => {
      timers.forEach(window.clearTimeout)
      timers = []
    }
  }, [animate])

  const live = animate
  const active = run % triggers.length
  const status = statusFor(stage)
  const ease = 'cubic-bezier(.22,1,.36,1)'

  const shardState = (i: number) => {
    if (!animate || stage >= STAGES.shard1 + i) return i === 3 ? 'fail' : 'pass'
    return stage >= STAGES.run ? 'running' : 'queued'
  }
  const toSuite = stage >= STAGES.fire
  const toReport = stage >= STAGES.publish

  return (
    <figure ref={figure} className="overflow-hidden rounded-lg border bg-card">
      <figcaption className="flex items-center justify-between border-b bg-muted px-4 py-2 font-mono text-xs text-muted-foreground">
        <span>ci-pipeline.diagram</span>
        <span aria-hidden="true" className="flex items-center gap-2">
          {animate && (
            <>
              <span className="inline-block size-1.5 rounded-full transition-colors duration-300" style={{ background: status.color }} />
              <span className="transition-colors duration-300" style={{ color: status.color }}>
                {status.text}
              </span>
            </>
          )}
          {!animate && <span>trigger..report</span>}
        </span>
      </figcaption>
      <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="CI pipeline diagram">
        <svg viewBox="0 0 560 300" className="min-w-[480px]" role="img" aria-labelledby="pd-title pd-desc">
          <title id="pd-title">How a test run flows through CI</title>
          <desc id="pd-desc">
            A push, pull request, nightly schedule or manual run starts a suite that is split into parallel shards. One shard is
            shown failing. The report is still published to GitHub Pages and announced on Discord. The diagram replays this run
            on a loop.
          </desc>

          <Label x={8} y={24}>trigger</Label>
          <Label x={200} y={24}>suite</Label>
          <Label x={428} y={24}>publish</Label>

          {triggers.map((t, i) => {
            const y = 56 + i * 68
            const on = live && i === active
            const dim = live && i !== active
            const d = `M136 ${y + 22} H168 V148 H200`
            return (
              <g key={t} style={{ opacity: dim ? 0.45 : 1, transition: 'opacity .4s' }}>
                <rect
                  x={8}
                  y={y}
                  width={128}
                  height={44}
                  rx="3"
                  style={{ fill: on ? 'color-mix(in oklab, var(--primary) 10%, var(--card))' : 'var(--card)', stroke: on ? 'var(--primary)' : 'var(--input)', transition: 'fill .3s, stroke .3s' }}
                />
                <text x={72} y={y + 27} textAnchor="middle" fontFamily={mono} fontSize="12" fontWeight={on ? 700 : 400} fill="var(--foreground)">
                  {t}
                </text>
                <path d={d} fill="none" stroke="var(--input)" />
                {live && i === active && (
                  <path
                    d={d}
                    fill="none"
                    stroke="var(--primary)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    pathLength={1}
                    strokeDasharray="1"
                    style={{ strokeDashoffset: toSuite ? 0 : 1, transition: toSuite ? `stroke-dashoffset .8s ${ease}` : 'none' }}
                  />
                )}
              </g>
            )
          })}

          <rect
            x={200}
            y={40}
            width={190}
            height={216}
            rx="3"
            style={{ fill: 'var(--card)', stroke: live && stage >= STAGES.run && stage < STAGES.publish ? 'var(--primary)' : 'var(--input)', transition: 'stroke .4s' }}
          />
          <text x={216} y={64} fontFamily={mono} fontSize="12" fontWeight="600" fill="var(--foreground)">
            test suite
          </text>
          <text x={216} y={80} fontFamily={mono} fontSize="10" fill="var(--muted-foreground)">
            matrix of parallel shards
          </text>
          {[0, 1, 2, 3].map((i) => {
            const x = 216 + (i % 2) * 84
            const y = 100 + Math.floor(i / 2) * 76
            const s = shardState(i)
            const failed = s === 'fail'
            const running = s === 'running'
            const queued = s === 'queued'
            return (
              <g key={i}>
                <rect
                  x={x}
                  y={y}
                  width="72"
                  height="60"
                  rx="3"
                  style={{
                    fill: failed ? 'var(--destructive)' : 'var(--muted)',
                    stroke: failed ? 'var(--destructive)' : running ? 'var(--primary)' : 'var(--input)',
                    transition: 'fill .25s, stroke .25s',
                  }}
                />
                <text x={x + 36} y={y + 22} textAnchor="middle" fontFamily={mono} fontSize="11" style={{ fill: failed ? '#fff' : 'var(--foreground)', opacity: queued ? 0.55 : 1, transition: 'opacity .3s' }}>
                  {`shard ${i + 1}`}
                </text>
                <text
                  x={x + 36}
                  y={y + 40}
                  textAnchor="middle"
                  fontFamily={mono}
                  fontSize={running || queued ? 10 : 12}
                  fontWeight={running || queued ? 400 : 700}
                  style={{ fill: failed ? '#fff' : running ? 'var(--primary)' : queued ? 'var(--muted-foreground)' : 'var(--success)' }}
                >
                  {failed ? '✕ fail' : running ? 'running' : queued ? 'queued' : '✓ pass'}
                </text>
                {animate && (
                  <g>
                    <rect x={x + 8} y={y + 49} width="56" height="3" rx="1.5" fill="var(--input)" opacity={failed ? 0 : 1} />
                    <rect
                      x={x + 8}
                      y={y + 49}
                      width="56"
                      height="3"
                      rx="1.5"
                      fill={failed ? '#fff' : s === 'pass' ? 'var(--success)' : 'var(--primary)'}
                      style={{
                        transformBox: 'fill-box',
                        transformOrigin: 'left center',
                        transform: `scaleX(${stage >= STAGES.run ? 1 : 0})`,
                        transition: stage >= STAGES.run ? `transform ${FILL[i]}ms linear` : 'none',
                        opacity: failed ? 0.9 : 1,
                      }}
                    />
                  </g>
                )}
              </g>
            )
          })}

          <path d="M390 148 H428" fill="none" stroke="var(--input)" />
          <path d="M390 196 H428" fill="none" stroke="var(--destructive)" strokeDasharray="4 3" />
          {live && (
            <path
              d="M390 148 H428"
              fill="none"
              stroke="var(--primary)"
              strokeWidth="2"
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray="1"
              style={{ strokeDashoffset: toReport ? 0 : 1, transition: toReport ? `stroke-dashoffset .5s ${ease}` : 'none' }}
            />
          )}

          <rect
            x={428}
            y={96}
            width={124}
            height={140}
            rx="3"
            style={{ fill: 'var(--card)', stroke: live && stage >= STAGES.publish ? 'var(--primary)' : 'var(--input)', transition: 'stroke .4s' }}
          />
          <text x={442} y={120} fontFamily={mono} fontSize="12" fontWeight="600" fill="var(--foreground)">
            report
          </text>
          {reportLines.map((line, i) => {
            const done = !animate || stage >= STAGES.extent + i
            return (
              <g key={line}>
                <text x={442} y={146 + i * 20} fontFamily={mono} fontSize="11" style={{ fill: done ? 'var(--foreground)' : 'var(--muted-foreground)', opacity: done ? 1 : 0.45, transition: 'fill .3s, opacity .3s' }}>
                  {line}
                </text>
                {animate && (
                  <text x={547} y={146 + i * 20} textAnchor="end" fontFamily={mono} fontSize="11" fontWeight="700" style={{ fill: 'var(--success)', opacity: done ? 1 : 0, transition: 'opacity .3s' }}>
                    ✓
                  </text>
                )}
              </g>
            )
          })}
        </svg>
      </div>
      <p className="flex items-center gap-2 border-t px-4 py-2 font-mono text-xs text-muted-foreground">
        <span className="inline-block size-2 rounded-sm bg-destructive" aria-hidden="true" />
        failed shard. The publish job runs anyway, so the failing run is the one with a report.
      </p>
    </figure>
  )
}
