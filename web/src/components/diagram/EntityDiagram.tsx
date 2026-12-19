import { useId } from 'react'

// Class / entity diagram in the style of a database design tool: bordered tables with a mono header,
// typed rows, and thin relation lines. Every name shown comes from the project's real source.
export type EntityRowKind = 'field' | 'method' | 'more'

export interface EntityRow {
  name: string
  /** type for a field, or return/args hint for a method */
  type?: string
  kind?: EntityRowKind
}

export interface EntityNode {
  id: string
  name: string
  /** small label under the name, e.g. "test class" */
  stereotype?: string
  col: number
  row: number
  rows: EntityRow[]
}

export interface EntityRelation {
  from: string
  to: string
  kind: 'extends' | 'uses'
  label?: string
}

export interface EntitySpec {
  title: string
  desc: string
  caption: string
  range: string
  nodes: EntityNode[]
  relations: EntityRelation[]
}

const mono = 'var(--font-mono)'
const W = 270
const HEAD = 34
const ROW = 21
const GAP_X = 48
const GAP_Y = 40
const PAD = 14
const TOP = 38

const rowsHeight = (n: EntityNode) => HEAD + n.rows.length * ROW + 8

export function EntityDiagram({ spec }: { spec: EntitySpec }) {
  const uid = useId().replace(/:/g, '')
  const cols = Math.max(...spec.nodes.map((n) => n.col)) + 1
  const rowCount = Math.max(...spec.nodes.map((n) => n.row)) + 1
  const rowH: number[] = Array.from({ length: rowCount }, (_, r) =>
    Math.max(...spec.nodes.filter((n) => n.row === r).map(rowsHeight), 0),
  )
  const rowY = rowH.map((_, r) => TOP + PAD + rowH.slice(0, r).reduce((a, b) => a + b + GAP_Y, 0))
  const pos = new Map(
    spec.nodes.map((n) => [n.id, { x: PAD + n.col * (W + GAP_X), y: rowY[n.row], h: rowsHeight(n) }]),
  )
  const width = PAD * 2 + cols * W + (cols - 1) * GAP_X
  const height = rowY[rowCount - 1] + rowH[rowCount - 1] + PAD

  const edge = (r: EntityRelation, i: number) => {
    const a = pos.get(r.from)!
    const b = pos.get(r.to)!
    const fromN = spec.nodes.find((n) => n.id === r.from)!
    const toN = spec.nodes.find((n) => n.id === r.to)!
    let d: string
    let lx: number
    let ly: number
    if (fromN.col === toN.col) {
      const down = toN.row > fromN.row
      const x = a.x + W / 2
      const y1 = down ? a.y + a.h : a.y
      const y2 = down ? b.y : b.y + b.h
      d = `M${x},${y1} L${x},${y2}`
      lx = x + 8
      ly = (y1 + y2) / 2 + 4
    } else {
      const x1 = a.x + W
      const y1 = a.y + HEAD / 2
      const x2 = b.x
      const y2 = b.y + HEAD / 2
      const mx = (x1 + x2) / 2
      d = y1 === y2 ? `M${x1},${y1} L${x2},${y2}` : `M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}`
      lx = mx
      ly = Math.min(y1, y2) - 6
    }
    const ext = r.kind === 'extends'
    return (
      <g key={i}>
        <path d={d} fill="none" stroke="var(--color-muted-foreground)" strokeWidth={1.25} strokeDasharray={ext ? undefined : '4 3'} markerEnd={`url(#${uid}-${ext ? 'ext' : 'use'})`} />
        {r.label && (
          <text x={lx} y={ly} textAnchor={fromN.col === toN.col ? 'start' : 'middle'} fontFamily={mono} fontSize={10.5} fill="var(--color-muted-foreground)">
            {r.label}
          </text>
        )}
      </g>
    )
  }

  const text = (
    <ul className="sr-only">
      {spec.nodes.map((n) => (
        <li key={n.id}>
          {n.name}: {n.rows.filter((r) => r.kind !== 'more').map((r) => r.name).join(', ')}
        </li>
      ))}
      {spec.relations.map((r, i) => (
        <li key={`r${i}`}>
          {spec.nodes.find((n) => n.id === r.from)?.name} {r.kind === 'extends' ? 'extends' : 'uses'} {spec.nodes.find((n) => n.id === r.to)?.name}
        </li>
      ))}
    </ul>
  )

  return (
    <figure className="overflow-hidden rounded-lg border bg-card" aria-label={spec.title}>
      <div className="flex items-center justify-between border-b px-4 py-2 font-mono text-xs text-muted-foreground">
        <span>{spec.caption}</span>
        <span>{spec.range}</span>
      </div>
      <div
        className="overflow-x-auto"
        role="region"
        aria-label={`${spec.title} (scrollable)`}
        tabIndex={0}
      >
        <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={spec.desc} className="block h-auto w-full" style={{ minWidth: 880 }}>
          <defs>
            <marker id={`${uid}-ext`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" orient="auto">
              <path d="M1,1 L9,5 L1,9 Z" fill="var(--color-card)" stroke="var(--color-muted-foreground)" strokeWidth="1.2" />
            </marker>
            <marker id={`${uid}-use`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto">
              <path d="M1,1 L9,5 L1,9" fill="none" stroke="var(--color-muted-foreground)" strokeWidth="1.3" />
            </marker>
          </defs>
          {spec.relations.map(edge)}
          {spec.nodes.map((n) => {
            const p = pos.get(n.id)!
            return (
              <g key={n.id} transform={`translate(${p.x},${p.y})`}>
                <rect width={W} height={p.h} rx={4} fill="var(--color-card)" stroke="var(--color-border)" strokeWidth={1.25} />
                <path d={`M0,${HEAD} H${W}`} stroke="var(--color-border)" />
                <rect width={W} height={HEAD} rx={4} fill="var(--color-muted)" />
                <path d={`M0,${HEAD} H${W}`} stroke="var(--color-border)" />
                <text x={12} y={n.stereotype ? 15 : 22} fontFamily={mono} fontSize={13} fontWeight={600} fill="var(--color-foreground)">
                  {n.name}
                </text>
                {n.stereotype && (
                  <text x={12} y={28} fontFamily={mono} fontSize={10} fill="var(--color-muted-foreground)">
                    {n.stereotype}
                  </text>
                )}
                {n.rows.map((r, i) => {
                  const y = HEAD + 16 + i * ROW
                  if (r.kind === 'more') {
                    return (
                      <text key={i} x={12} y={y} fontFamily={mono} fontSize={11} fill="var(--color-muted-foreground)">
                        {r.name}
                      </text>
                    )
                  }
                  return (
                    <g key={i}>
                      <text x={12} y={y} fontFamily={mono} fontSize={11} fill="var(--color-muted-foreground)">
                        {r.kind === 'method' ? 'ƒ' : '•'}
                      </text>
                      <text x={26} y={y} fontFamily={mono} fontSize={10.5} fill="var(--color-foreground)">
                        {r.name}
                      </text>
                      {r.type && (
                        <text x={W - 10} y={y} textAnchor="end" fontFamily={mono} fontSize={10} fill="var(--color-muted-foreground)">
                          {r.type}
                        </text>
                      )}
                    </g>
                  )
                })}
              </g>
            )
          })}
          <g fontFamily={mono} fontSize={10.5} fill="var(--color-muted-foreground)" transform={`translate(${PAD},${TOP - 8})`}>
            <line x1={0} y1={-3} x2={26} y2={-3} stroke="var(--color-muted-foreground)" strokeWidth={1.25} />
            <text x={32} y={0}>extends</text>
            <line x1={92} y1={-3} x2={118} y2={-3} stroke="var(--color-muted-foreground)" strokeWidth={1.25} strokeDasharray="4 3" />
            <text x={124} y={0}>uses</text>
          </g>
        </svg>
      </div>
      {text}
    </figure>
  )
}
