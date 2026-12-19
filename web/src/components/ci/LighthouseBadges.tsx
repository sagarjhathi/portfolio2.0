import { useEffect, useState } from 'react'

export type Scores = { performance: number | null; accessibility: number | null; bestPractices: number | null; seo: number | null }
const LABELS: [keyof Scores, string][] = [
  ['performance', 'Performance'],
  ['accessibility', 'Accessibility'],
  ['bestPractices', 'Best Practices'],
  ['seo', 'SEO'],
]
const EMPTY: Scores = { performance: null, accessibility: null, bestPractices: null, seo: null }

function tone(v: number) {
  return v >= 90 ? '#0cce6b' : v >= 50 ? '#ffa400' : '#ff4e42'
}

/** Loads lighthouse.json (written by CI). Returns null until real numbers exist. */
export function useLighthouseScores(): Scores | null {
  const [scores, setScores] = useState<Scores | null>(null)
  useEffect(() => {
    const ctl = new AbortController()
    fetch(`${import.meta.env.BASE_URL}lighthouse.json`, { signal: ctl.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => {
        if (!j) return
        const s: Scores = { ...EMPTY }
        for (const [k] of LABELS) s[k] = typeof j[k] === 'number' ? j[k] : null
        if (LABELS.some(([k]) => s[k] !== null)) setScores(s)
      })
      .catch(() => {})
    return () => ctl.abort()
  }, [])
  return scores
}

export function LighthouseBadges({ scores }: { scores: Scores }) {
  return (
    <ul className="flex flex-wrap gap-4" aria-label="Lighthouse scores for this site">
      {LABELS.filter(([key]) => scores[key] !== null).map(([key, label]) => {
        const v = scores[key] as number
        const c = tone(v)
        return (
          <li key={key} className="flex min-h-[88px] w-24 flex-col items-center gap-1 text-center">
            <span
              className="flex h-14 w-14 items-center justify-center rounded-full border-2 font-mono text-lg font-semibold"
              style={{ borderColor: c }}
              aria-label={`${label}: ${v} out of 100`}
            >
              {v}
            </span>
            <span className="text-xs text-muted-foreground">{label}</span>
          </li>
        )
      })}
    </ul>
  )
}
