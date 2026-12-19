// usage: node emit-ts.mjs <out.json> <src/data/fileMaps.ts> <slug> <title> <desc> <note>
// Merges one project's entry into fileMaps.ts (keeps the entries already there).
import fs from 'fs'
const [, , json, target, slug, title, desc, note] = process.argv
const d = JSON.parse(fs.readFileSync(json, 'utf8'))
const entry = {
  title, desc, caption: 'files.diagram', range: `${d.nodes.length} files · ${d.rel.length} links`,
  groups: d.groups.map(([id, label]) => ({ id, label })), nodes: d.nodes, relations: d.rel, note,
}
const head = `import type { FileMapSpec } from '@/components/diagram/FileMapDiagram'\n\n// File-level architecture maps, generated from each project's real source (scripts/filemap).\nexport const fileMaps: Record<string, FileMapSpec> = {\n`
let existing = {}
if (fs.existsSync(target)) {
  const m = fs.readFileSync(target, 'utf8').match(/fileMaps[^=]*=\s*(\{[\s\S]*\})\s*$/)
  if (m) existing = Function(`return (${m[1]})`)()
}
existing[slug] = entry
const body = Object.entries(existing).map(([k, v]) => `  '${k}': ${JSON.stringify(v)},`).join('\n')
fs.writeFileSync(target, head + body + '\n}\n')
