import { useId } from 'react'
import type { FlowNode, FlowSpec } from './flow-types'

// Data-driven flowchart in the visual style of PipelineDiagram: thin boxes, thin arrows, mono labels,
// red only for a failing path. Colours are CSS variables, so it follows light and dark mode.
const mono = 'var(--font-mono)'
const NODE_W = 150
const NODE_H = 52
const COL_GAP = 48
const ROW_GAP = 22
const PAD_X = 12
const PAD_TOP = 40
const PAD_BOTTOM = 14
const GROUP_PAD = 14
const GROUP_TOP = 30

interface Placed extends FlowNode {
  x: number
  y: number
  width: number
}

function layout(spec: FlowSpec) {
  const colWidth = new Map<number, number>()
  for (const n of spec.nodes) colWidth.set(n.col, Math.max(colWidth.get(n.col) ?? 0, n.w ?? NODE_W))
  // widen a column so a group label always fits
  for (const g of spec.groups ?? []) {
    const members = spec.nodes.filter((n) => g.nodes.includes(n.id))
    const need = g.label.length * 6.1 + 20 - 2 * GROUP_PAD
    for (const c of new Set(members.map((m) => m.col))) colWidth.set(c, Math.max(colWidth.get(c) ?? 0, need))
  }
  const cols = [...colWidth.keys()].sort((a, b) => a - b)
  const colX = new Map<number, number>()
  let x = PAD_X + GROUP_PAD
  for (const c of cols) {
    colX.set(c, x)
    x += (colWidth.get(c) ?? NODE_W) + (spec.gap ?? COL_GAP)
  }
  const minRow = Math.min(...spec.nodes.map((n) => n.row))
  const placed = new Map<string, Placed>()
  for (const n of spec.nodes) {
    const cw = colWidth.get(n.col) ?? NODE_W
    const width = n.w ?? NODE_W
    placed.set(n.id, {
      ...n,
      width,
      // centre narrower nodes inside their column
      x: (colX.get(n.col) ?? 0) + (cw - width) / 2,
      y: PAD_TOP + (n.row - minRow) * (NODE_H + ROW_GAP),
    })
  }
  const maxY = Math.max(...[...placed.values()].map((p) => p.y)) + NODE_H
  const lastCol = cols[cols.length - 1]
  const width = (colX.get(lastCol) ?? 0) + (colWidth.get(lastCol) ?? NODE_W) + PAD_X + GROUP_PAD
  return { placed, width, height: maxY + PAD_BOTTOM + GROUP_PAD }
}

export function FlowDiagram({ spec }: { spec: FlowSpec }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
  const titleId = `${uid}-t`
  const descId = `${uid}-d`
  const { placed, width, height } = layout(spec)
  const hasFail = spec.edges.some((e) => e.fail)

  return (
    <figure className="overflow-hidden rounded-lg border bg-card">
      <figcaption className="flex items-center justify-between border-b bg-muted px-4 py-2 font-mono text-xs text-muted-foreground">
        <span>{spec.caption}</span>
        <span>{spec.range}</span>
      </figcaption>
      <div className="overflow-x-auto overscroll-x-contain focus-visible:outline-2 focus-visible:outline-ring" tabIndex={0} role="region" aria-label={`${spec.title} (scrollable)`}>
        <svg viewBox={`0 0 ${width} ${height}`} style={{ minWidth: Math.round(width * 0.85) }} className="mx-auto block w-full" role="img" aria-labelledby={`${titleId} ${descId}`}>
          <title id={titleId}>{spec.title}</title>
          <desc id={descId}>{spec.desc}</desc>
          <defs>
            <marker id={`${uid}-a`} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M1 1 L7 4 L1 7" fill="none" stroke="var(--input)" strokeWidth="1.2" />
            </marker>
            <marker id={`${uid}-f`} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M1 1 L7 4 L1 7" fill="none" stroke="var(--destructive)" strokeWidth="1.2" />
            </marker>
          </defs>

          {(spec.groups ?? []).map((g) => {
            const m = g.nodes.map((id) => placed.get(id)).filter((p): p is Placed => !!p)
            const x = Math.min(...m.map((p) => p.x)) - GROUP_PAD
            const y = Math.min(...m.map((p) => p.y)) - GROUP_TOP
            const x2 = Math.max(...m.map((p) => p.x + p.width)) + GROUP_PAD
            const y2 = Math.max(...m.map((p) => p.y + NODE_H)) + GROUP_PAD
            return (
              <g key={g.label}>
                <rect x={x} y={y} width={x2 - x} height={y2 - y} rx="3" fill="none" stroke="var(--input)" strokeDasharray="4 3" />
                <text x={x + 10} y={y + 18} fontFamily={mono} fontSize="10" fill="var(--muted-foreground)">
                  {g.label}
                </text>
              </g>
            )
          })}

          {spec.edges.map((e) => {
            const a = placed.get(e.from)
            const b = placed.get(e.to)
            if (!a || !b) return null
            const x1 = a.x + a.width
            const y1 = a.y + NODE_H / 2
            const x2 = b.x
            const y2 = b.y + NODE_H / 2
            const xm = x1 + (x2 - x1) / 2
            const d = y1 === y2 ? `M${x1} ${y1} H${x2}` : `M${x1} ${y1} H${xm} V${y2} H${x2}`
            return (
              <path
                key={`${e.from}-${e.to}`}
                d={d}
                fill="none"
                stroke={e.fail ? 'var(--destructive)' : 'var(--input)'}
                strokeDasharray={e.fail ? '4 3' : undefined}
                markerEnd={`url(#${uid}-${e.fail ? 'f' : 'a'})`}
              />
            )
          })}

          {[...placed.values()].map((n) => (
            <g key={n.id}>
              <rect
                x={n.x}
                y={n.y}
                width={n.width}
                height={NODE_H}
                rx="3"
                fill={n.emphasis ? 'var(--foreground)' : 'var(--card)'}
                stroke={n.emphasis ? 'var(--foreground)' : 'var(--input)'}
              />
              <text
                x={n.x + n.width / 2}
                y={n.sub ? n.y + 22 : n.y + 31}
                textAnchor="middle"
                fontFamily={mono}
                fontSize="12"
                fontWeight="600"
                fill={n.emphasis ? 'var(--background)' : 'var(--foreground)'}
              >
                {n.label}
              </text>
              {n.sub && (
                <text x={n.x + n.width / 2} y={n.y + 39} textAnchor="middle" fontFamily={mono} fontSize="10" fill={n.emphasis ? 'var(--background)' : 'var(--muted-foreground)'}>
                  {n.sub}
                </text>
              )}
            </g>
          ))}
        </svg>
      </div>
      {hasFail && spec.legend && (
        <p className="flex items-center gap-2 border-t px-4 py-2 font-mono text-xs text-muted-foreground">
          <span className="inline-block size-2 rounded-sm bg-destructive" aria-hidden="true" />
          {spec.legend}
        </p>
      )}
    </figure>
  )
}
