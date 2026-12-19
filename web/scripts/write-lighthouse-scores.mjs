// Reads Lighthouse CI results (.lighthouseci/lhr-*.json), takes the median of each
// category across runs, and writes real scores to the given output file.
// Usage: node scripts/write-lighthouse-scores.mjs [resultsDir] [outFile]
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const dir = process.argv[2] ?? '.lighthouseci'
const out = process.argv[3] ?? 'dist/lighthouse.json'
const files = readdirSync(dir).filter((f) => /^lhr-.*\.json$/.test(f))
if (files.length === 0) {
  console.error(`No lhr-*.json files in ${dir}; not writing scores.`)
  process.exit(1)
}
const runs = files.map((f) => JSON.parse(readFileSync(join(dir, f), 'utf8')).categories)
const median = (key) => {
  const v = runs.map((r) => r[key].score).sort((a, b) => a - b)
  return Math.round(v[Math.floor(v.length / 2)] * 100)
}
const scores = {
  _note: 'Written by the Lighthouse CI step from real runs (median). Never hand-edit.',
  updatedAt: new Date().toISOString(),
  performance: median('performance'),
  accessibility: median('accessibility'),
  bestPractices: median('best-practices'),
  seo: median('seo'),
}
writeFileSync(out, JSON.stringify(scores, null, 2) + '\n')
console.log(`Wrote ${out}:`, scores)
