/** Data shape for a project flowchart. Positions are grid cells; the component turns them into pixels. */
export interface FlowNode {
  id: string
  label: string
  /** optional second line, shown muted */
  sub?: string
  /** grid column (left to right) */
  col: number
  /** grid row (top to bottom), may be fractional to centre against neighbours */
  row: number
  /** width in px, default 150 */
  w?: number
  /** inverted (ink) node, used for the final verdict */
  emphasis?: boolean
}

export interface FlowEdge {
  from: string
  to: string
  /** red dashed: the failing or blocked path */
  fail?: boolean
}

export interface FlowGroup {
  label: string
  nodes: string[]
}

export interface FlowSpec {
  id: string
  /** which project section shows it */
  section: 'architecture' | 'pipeline'
  /** short accessible name, also the region label */
  title: string
  /** full text alternative */
  desc: string
  /** left caption, e.g. "ci-pipeline.diagram" */
  caption: string
  /** right caption, e.g. "trigger..report" */
  range: string
  nodes: FlowNode[]
  edges: FlowEdge[]
  groups?: FlowGroup[]
  /** horizontal gap between columns in px, default 48 */
  gap?: number
  /** footnote that explains the red element; only when something is red */
  legend?: string
}
