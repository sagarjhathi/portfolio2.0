import { useEffect, useState } from 'react'

type Scores = { performance: number | null; accessibility: number | null; bestPractices: number | null; seo: number | null }
const LABELS: [keyof Scores, string][] = [
  ['performance', 'Performance'],
  ['accessibility', 'Accessibility'],
  ['bestPractices', 'Best Practices'],
  ['seo', 'SEO'],
]
const EMPTY: Scores = { performance: null, accessibility: null, bestPractices: null, seo: null }

function tone(v: number | null) {
  if (v === null) return 'currentColor'
  return v >= 90 ? '#0cce6b' : v >= 50 ? '#ffa400' : '#ff4e42'
}

export function LighthouseBadges() {
  const [scores, setScores] = useState<Scores>(EMPTY)
  useEffect(() => {
    const ctl = new AbortController()
    fetch(`${import.meta.env.BASE_URL}lighthouse.json`, { signal: ctl.signal })
      .then((r) => (r.ok ? r.json() : EMPTY))
      .then((j) => setScores({ ...EMPTY, ...j }))
      .catch(() => {})
    return () => ctl.abort()
  }, [])

  return (
    <ul className="flex flex-wrap gap-4" aria-label="Lighthouse scores for this site">
      {LABELS.map(([key, label]) => {
        const v = scores[key]
        const c = tone(v)
        return (
          <li key={key} className="flex min-h-[88px] w-24 flex-col items-center gap-1 text-center">
            <span
              className="flex h-14 w-14 items-center justify-center rounded-full border-2 font-mono text-lg font-semibold"
              style={{ borderColor: c, color: c }}
              aria-label={v === null ? `${label}: pending` : `${label}: ${v} out of 100`}
            >
              {v === null ? '–' : v}
            </span>
            <span className="text-xs opacity-80">{label}</span>
            {v === null && <span className="text-[10px] uppercase tracking-wide opacity-60">pending</span>}
          </li>
        )
      })}
    </ul>
  )
}
