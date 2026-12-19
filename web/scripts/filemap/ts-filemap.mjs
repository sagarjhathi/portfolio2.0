// usage: node ts-filemap.mjs <repo dir with list.txt> <config.json> <out.json>
// config: { groups:[[id,label]], files:{ "path": ["group","role"] }, skipTargets:[paths not drawn as lines], extraFiles:[paths with no source (json/mjs)] }
// Links: relative imports resolved to project files, plus any data file (.json/.mjs) whose file name is written in a source file.
import fs from 'fs'
import path from 'path'
const [, , dir, cfgPath, outPath] = process.argv
const cfg = JSON.parse(fs.readFileSync(cfgPath, 'utf8'))
const list = fs.readFileSync(path.join(dir, 'list.txt'), 'utf8').trim().split('\n')
const ids = Object.keys(cfg.files)
for (const f of ids) if (!cfg.files[f]) throw new Error('no entry ' + f)
for (const f of list) if (!cfg.files[f]) throw new Error('file without a group/role: ' + f)
const set = new Set(ids)
const nodes = ids.map((f) => ({ id: f, name: path.posix.basename(f), group: cfg.files[f][0], role: cfg.files[f][1] }))
const skip = new Set(cfg.skipTargets ?? [])
const rel = []
for (const f of list) {
  const s = fs.readFileSync(path.join(dir, f), 'utf8')
  const targets = new Set()
  for (const m of s.matchAll(/(?:from|import)\s*\(?\s*['"](\.[^'"]+)['"]/g)) {
    const p = path.posix.normalize(path.posix.join(path.posix.dirname(f), m[1]))
    const hit = [p, p + '.ts', p + '/index.ts'].find((c) => set.has(c))
    if (hit) targets.add(hit)
  }
  for (const g of ids) if (!list.includes(g) && s.includes(path.posix.basename(g))) targets.add(g)
  for (const t of targets) if (t !== f && !skip.has(t)) rel.push({ from: f, to: t, kind: 'uses' })
}
fs.writeFileSync(outPath, JSON.stringify({ groups: cfg.groups, nodes, rel }))
console.log(nodes.length, 'files', rel.length, 'links')
