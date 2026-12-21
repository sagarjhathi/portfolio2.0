import { useId, useState } from 'react'

// File-level architecture map in the style of a database design tool: one bordered box per source file,
// grouped in columns by package, thin relation lines. Hover or focus a file to light up its connections.
export interface FileNode {
  id: string
  name: string
  group: string
  role: string
  /** e.g. "extends BasePage" */
  tag?: string
}
export interface FileRelation {
  from: string
  to: string
  kind: 'extends' | 'uses'
}
export interface FileMapSpec {
  title: string
  desc: string
  caption: string
  range: string
  groups: { id: string; label: string }[]
  nodes: FileNode[]
  relations: FileRelation[]
  /** shown under the diagram: what was left out of the lines and why */
  note?: string
}

const mono = 'var(--font-mono)'
const W = 196
const H = 56
const GAP_X = 56
const GAP_Y = 14
const PAD = 18
const TOP = 54

export function FileMapDiagram({ spec }: { spec: FileMapSpec }) {
  const uid = useId().replace(/:/g, '')
  const [active, setActive] = useState<string | null>(null)
  const colOf = new Map(spec.groups.map((g, i) => [g.id, i]))
  const rows = new Map<string, number>()
  const count = new Map<string, number>()
  for (const n of spec.nodes) {
    rows.set(n.id, count.get(n.group) ?? 0)
    count.set(n.group, (count.get(n.group) ?? 0) + 1)
  }
  const pos = new Map(
    spec.nodes.map((n) => [n.id, { x: PAD + colOf.get(n.group)! * (W + GAP_X), y: TOP + rows.get(n.id)! * (H + GAP_Y), col: colOf.get(n.group)! }]),
  )
  const tallest = Math.max(...count.values())
  const width = PAD * 2 + 34 + spec.groups.length * W + (spec.groups.length - 1) * GAP_X
  const height = TOP + tallest * (H + GAP_Y) - GAP_Y + PAD

  const linked = (r: FileRelation) => active !== null && (r.from === active || r.to === active)
  const neighbours = new Set<string>()
  if (active) for (const r of spec.relations) if (linked(r)) { neighbours.add(r.from); neighbours.add(r.to) }

  const path = (r: FileRelation) => {
    const a = pos.get(r.from)!
    const b = pos.get(r.to)!
    const ay = a.y + H / 2
    const by = b.y + H / 2
    if (b.col > a.col) {
      const x1 = a.x + W, x2 = b.x, mx = (x1 + x2) / 2
      return `M${x1},${ay} C${mx},${ay} ${mx},${by} ${x2},${by}`
    }
    if (b.col < a.col) {
      const x1 = a.x, x2 = b.x + W, mx = (x1 + x2) / 2
      return `M${x1},${ay} C${mx},${ay} ${mx},${by} ${x2},${by}`
    }
    const x1 = a.x + W, bulge = 38 + Math.abs(a.y - b.y) / 14
    return `M${x1},${ay} C${x1 + bulge},${ay} ${x1 + bulge},${by} ${b.x + W},${by}`
  }

  const nameOf = (id: string) => spec.nodes.find((n) => n.id === id)?.name
  return (
    <figure className="overflow-hidden rounded-lg border bg-card" aria-label={spec.title}>
      <div className="flex items-center justify-between border-b px-4 py-2 font-mono text-xs text-muted-foreground">
        <span>{spec.caption}</span>
        <span>{active ? `${nameOf(active)} · ${neighbours.size - 1} connected` : spec.range}</span>
      </div>
      <div className="overflow-x-auto overscroll-x-contain" role="region" aria-label={`${spec.title} (scrollable)`} tabIndex={0}>
        <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={spec.desc} className="block h-auto w-full" style={{ minWidth: 1000 }}>
          <defs>
            <marker id={`${uid}-use`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M1,1 L9,5 L1,9" fill="none" stroke="context-stroke" strokeWidth="1.5" />
            </marker>
            <marker id={`${uid}-ext`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" orient="auto">
              <path d="M1,1 L9,5 L1,9 Z" fill="var(--color-card)" stroke="context-stroke" strokeWidth="1.3" />
            </marker>
          </defs>
          {spec.groups.map((g, i) => (
            <text key={g.id} x={PAD + i * (W + GAP_X)} y={TOP - 14} fontFamily={mono} fontSize={11} fill="var(--color-muted-foreground)">
              {g.label}
            </text>
          ))}
          {spec.relations.map((r, i) => {
            const on = linked(r)
            const dim = active !== null && !on
            return (
              <path
                key={i}
                d={path(r)}
                fill="none"
                stroke={on ? 'var(--color-foreground)' : 'var(--color-muted-foreground)'}
                strokeWidth={on ? 1.6 : 1}
                strokeDasharray={r.kind === 'extends' ? undefined : '4 3'}
                opacity={dim ? 0.05 : on ? 1 : 0.2}
                markerEnd={`url(#${uid}-${r.kind === 'extends' ? 'ext' : 'use'})`}
              />
            )
          })}
          {spec.nodes.map((n) => {
            const p = pos.get(n.id)!
            const dim = active !== null && !neighbours.has(n.id)
            return (
              <g
                key={n.id}
                transform={`translate(${p.x},${p.y})`}
                tabIndex={0}
                role="group"
                aria-label={`${n.name}: ${n.role}${n.tag ? `, ${n.tag}` : ''}`}
                onMouseEnter={() => setActive(n.id)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(n.id)}
                onBlur={() => setActive(null)}
                opacity={dim ? 0.35 : 1}
                style={{ outline: 'none', cursor: 'default' }}
                className="[&:focus-visible>rect:first-child]:stroke-[var(--color-ring)] [&:focus-visible>rect:first-child]:[stroke-width:2.5]"
              >
                <rect width={W} height={H} rx={4} fill="var(--color-card)" stroke={active === n.id ? 'var(--color-foreground)' : 'var(--color-border)'} strokeWidth={1.25} />
                <rect width={W} height={24} rx={4} fill="var(--color-muted)" />
                <path d={`M0,24 H${W}`} stroke="var(--color-border)" />
                <text x={10} y={16} fontFamily={mono} fontSize={n.name.length > 27 ? 9.5 : n.name.length > 22 ? 11 : 12.5} fontWeight={600} fill="var(--color-foreground)">
                  {n.name}
                </text>
                <text x={10} y={39} fontFamily={mono} fontSize={10.5} fill="var(--color-muted-foreground)">
                  {n.role}
                </text>
                {n.tag && (
                  <text x={10} y={51} fontFamily={mono} fontSize={9.5} fill="var(--color-muted-foreground)" opacity={0.8}>
                    {n.tag}
                  </text>
                )}
              </g>
            )
          })}
        </svg>
      </div>
      <p className="flex flex-wrap items-center gap-x-5 gap-y-1 border-t px-4 py-2 font-mono text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-2"><svg width="24" height="8" aria-hidden="true"><line x1="0" y1="4" x2="24" y2="4" stroke="currentColor" strokeWidth="1.25" /></svg>extends</span>
        <span className="inline-flex items-center gap-2"><svg width="24" height="8" aria-hidden="true"><line x1="0" y1="4" x2="24" y2="4" stroke="currentColor" strokeWidth="1.25" strokeDasharray="4 3" /></svg>uses</span>
        <span>hover, tap or tab to a file to see its connections</span>
      </p>
      {spec.note && <p className="border-t px-4 py-2 text-xs text-muted-foreground">{spec.note}</p>}
      <ul className="sr-only">
        {spec.nodes.map((n) => (
          <li key={n.id}>
            {n.name} ({n.role}){n.tag ? `, ${n.tag}` : ''}: uses {spec.relations.filter((r) => r.from === n.id).map((r) => nameOf(r.to)).join(', ') || 'no other project files'}
          </li>
        ))}
      </ul>
    </figure>
  )
}
