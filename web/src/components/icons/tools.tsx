import type { SVGProps } from 'react'
import { cn } from '@/lib/utils'
import { logos } from './logos'

/**
 * Small monochrome marks for the tools named in the profile and project data.
 * Where a real logo exists (see logos.ts) it is used; otherwise a simplified hand-drawn glyph: 24px grid, one stroke weight, currentColor.
 */
const base: SVGProps<SVGSVGElement> = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: false,
}

const marks = {
  java: (
    <>
      <path d="M5 11h11v4a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4z" />
      <path d="M16 12h1.5a2 2 0 0 1 0 4H16" />
      <path d="M8 3c-1.5 2 1.5 2.5 0 4.5M12 3c-1.5 2 1.5 2.5 0 4.5" />
    </>
  ),
  selenium: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
      <path d="M8 12.5l3 3 5-6" />
    </>
  ),
  playwright: (
    <>
      <circle cx="9" cy="10" r="5.5" />
      <circle cx="15" cy="14" r="5.5" />
      <path d="M7.2 9h.01M10.8 9h.01M13.2 13h.01M16.8 13h.01" />
    </>
  ),
  typescript: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="2.5" />
      <path d="M7.5 10h5M10 10v7M16.5 10.5c-.8-.7-3-.8-3 .7 0 1.7 3.2 1.1 3.2 2.8 0 1.5-2.4 1.5-3.4.6" />
    </>
  ),
  testng: (
    <>
      <path d="M12 3l7.5 4.3v9.4L12 21l-7.5-4.3V7.3z" />
      <path d="M8.5 12.2l2.5 2.5 4.5-5" />
    </>
  ),
  actions: (
    <>
      <circle cx="6" cy="12" r="2.5" />
      <circle cx="18" cy="6" r="2.5" />
      <circle cx="18" cy="18" r="2.5" />
      <path d="M8.5 12H12a2 2 0 0 0 2-2V8.5M12 12a2 2 0 0 1 2 2v1.5" />
    </>
  ),
  allure: (
    <>
      <path d="M12 3.5a8.5 8.5 0 1 0 8.5 8.5H12z" />
      <path d="M15 3.8A8.5 8.5 0 0 1 20.2 9H15z" />
    </>
  ),
  maven: (
    <>
      <path d="M4 19V6l8 8 8-8v13" />
      <path d="M4 6l8-2.5L20 6" />
    </>
  ),
  postman: (
    <>
      <path d="M21 4L3 11l6.5 2.5L12 20z" />
      <path d="M9.5 13.5L21 4" />
    </>
  ),
  git: (
    <>
      <circle cx="7" cy="6" r="2" />
      <circle cx="7" cy="18" r="2" />
      <circle cx="17" cy="9" r="2" />
      <path d="M7 8v8M17 11c0 3-3 3.5-8.5 5" />
    </>
  ),
  github: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="9" r="1.500" />
      <circle cx="12" cy="16" r="1.500" />
      <path d="M12 10.500v4" />
    </>
  ),
  pages: (
    <>
      <path d="M6 3.5h9l3 3v14H6z" />
      <path d="M15 3.5v3h3M9 11h6M9 14.5h6" />
    </>
  ),
  node: (
    <>
      <path d="M12 3l7.5 4.3v9.4L12 21l-7.5-4.3V7.3z" />
      <path d="M9.5 15v-6l5 6V9" />
    </>
  ),
  jenkins: (
    <>
      <circle cx="12" cy="9" r="4.5" />
      <path d="M5 21c.5-4 3-6 7-6s6.500 2 7 6" />
    </>
  ),
  eslint: (
    <>
      <path d="M8.5 4h7L20 12l-4.500 8h-7L4 12z" />
      <path d="M9 12h6" />
    </>
  ),
  report: (
    <>
      <path d="M4 20V4M4 20h16" />
      <path d="M8 16v-4M12 16V8M16 16v-6" />
    </>
  ),
  log: (
    <>
      <path d="M4 6h16M4 10h10M4 14h16M4 18h8" />
    </>
  ),
  table: (
    <>
      <rect x="3.5" y="4.5" width="17" height="15" rx="2" />
      <path d="M3.5 9.500h17M9 9.500v10" />
    </>
  ),
  pipeline: (
    <>
      <rect x="3" y="9" width="5" height="6" rx="1.500" />
      <rect x="16" y="9" width="5" height="6" rx="1.500" />
      <path d="M8 12h8M13.500 9.500L16 12l-2.500 2.500" />
    </>
  ),
  discord: (
    <>
      <path d="M5 6.500c2-1.300 4-2 7-2s5 .7 7 2c1.300 3 2 6 2 9-1.500 1.300-3.200 2-5 2.500l-1-2c-2 .5-4 .5-6 0l-1 2c-1.800-.5-3.500-1.200-5-2.500 0-3 .7-6 2-9z" />
      <path d="M9 12h.01M15 12h.01" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="8.500" />
      <path d="M3.500 12h17M12 3.500c2.500 2.500 3.500 5.300 3.500 8.500s-1 6-3.500 8.500c-2.500-2.500-3.500-5.300-3.500-8.500s1-6 3.500-8.500z" />
    </>
  ),
} as const

export type ToolKey = keyof typeof marks

/** Maps a free-text tool/skill label to a mark key, or null when there is no mark. Order matters. */
export function toolKey(label: string): ToolKey | null {
  const s = label.toLowerCase()
  const rules: [RegExp, ToolKey][] = [
    [/ci\/cd/, 'pipeline'],
    [/github actions/, 'actions'],
    [/sharded/, 'pipeline'],
    [/github pages/, 'pages'],
    [/discord/, 'discord'],
    [/^github|\bgithub\b/, 'github'],
    [/^git\b/, 'git'],
    [/selenium/, 'selenium'],
    [/playwright html|html report/, 'report'],
    [/playwright/, 'playwright'],
    [/typescript/, 'typescript'],
    [/testng/, 'testng'],
    [/allure|extent/, 'report'],
    [/log4j/, 'log'],
    [/maven/, 'maven'],
    [/postman/, 'postman'],
    [/jenkins/, 'jenkins'],
    [/node\.?js/, 'node'],
    [/eslint/, 'eslint'],
    [/apache poi|data-driven/, 'table'],
    [/cross-browser/, 'globe'],
    [/\bjava\b|java \d/, 'java'],
  ]
  for (const [re, k] of rules) if (re.test(s)) return k
  return null
}

export const hasToolMark = (label: string) => toolKey(label) !== null

/** Tool mark, or (with `fallback`) a neutral hollow tile so rows stay aligned. */
export function ToolIcon({ name, className, fallback = false }: { name: string; className?: string; fallback?: boolean }) {
  const k = toolKey(name)
  if (!k) {
    if (!fallback) return null
    return (
      <svg {...base} className={cn('shrink-0 opacity-70', className ?? 'size-4')}>
        <rect x="4.5" y="4.5" width="15" height="15" rx="3" />
        <path d="M12 12h.01" />
      </svg>
    )
  }
  const logo = logos[k]
  if (logo) {
    // real tool logo, single colour
    return (
      <svg viewBox="0 0 128 128" fill="currentColor" aria-hidden="true" focusable="false" className={cn("shrink-0", className ?? "size-4")}>
        {logo.map((p, i) => (
          <path key={i} d={p.d} {...(p.evenodd ? { fillRule: "evenodd", clipRule: "evenodd" } : {})} />
        ))}
      </svg>
    )
  }
  return (
    <svg {...base} className={cn('shrink-0', className ?? 'size-4')}>
      {marks[k]}
    </svg>
  )
}


