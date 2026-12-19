// Regenerates public/assets/thumb-*.svg (1440x720, editorial monochrome). Run: node scripts/gen-thumbs.mjs
// Each thumbnail shows the project's own flow in miniature. The nodes are a simplified copy of the `flows`
// in src/data/projects.ts (facts only); keep them in step with that file.
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const logoDir = join(dirname(fileURLToPath(import.meta.url)), 'logos')
const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'assets')
const INK = '#0b0b0c'
const MUTED = '#52525b'
const LINE = '#d4d4d8'
const RED = '#dc2626'
const MONO = "'Fira Code','JetBrains Mono',Consolas,'Courier New',monospace"
const SANS = "'Inter','Segoe UI',Arial,sans-serif"

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')
const text = (x, y, s, size, fill, anchor, extra = '') =>
  `<text x="${x}" y="${y}"${anchor ? ` text-anchor="${anchor}"` : ''} font-family="${MONO}" font-size="${size}" fill="${fill}"${extra}>${esc(s)}</text>`

// panel is 470 x 470, drawn at translate(1138 150); content x from 32 to 438
const PX0 = 32
const PW = 406
function box(x, y, w, h, label, { size = 22, dark = false, fill } = {}) {
  const bg = dark ? INK : fill ?? '#fff'
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${bg}" stroke="${dark ? INK : LINE}"/>` +
    text(x + w / 2, y + h / 2 + size * 0.34, label, size, dark ? '#fff' : INK, 'middle')
}
const arrow = (x1, y1, x2, y2, red) =>
  `<path d="M${x1} ${y1} L${x2} ${y2}" fill="none" stroke="${red ? RED : '#a1a1aa'}" stroke-width="2"${red ? ' stroke-dasharray="6 4"' : ''}/>` +
  (x1 === x2 ? `<path d="M${x2 - 6} ${y2 - 9} L${x2} ${y2} L${x2 + 6} ${y2 - 9}" fill="none" stroke="${red ? RED : '#a1a1aa'}" stroke-width="2"/>` : '')
const row = (n, gap = 12) => {
  const w = (PW - gap * (n - 1)) / n
  return Array.from({ length: n }, (_, i) => ({ x: PX0 + i * (w + gap), w }))
}
// elbow from (x1,y1) down to (x2,y2) through mid y
const elbow = (x1, y1, x2, y2, red) => {
  const ym = (y1 + y2) / 2
  return `<path d="M${x1} ${y1} V${ym} H${x2} V${y2}" fill="none" stroke="${red ? RED : '#a1a1aa'}" stroke-width="2"${red ? ' stroke-dasharray="6 4"' : ''}/>`
}
const head = (x, y) => `<path d="M${x - 6} ${y - 9} L${x} ${y} L${x + 6} ${y - 9}" fill="none" stroke="#a1a1aa" stroke-width="2"/>`

// --- panel builders ---------------------------------------------------------------------------
// CI flow: trigger -> N shards -> publish (+ optional red failing shard) -> outputs
function ciPanel({ file, shards, shardSize, trigger, publish, outputs, failLast, foot }) {
  const H = 52
  const y = [78, 168, 258, 348]
  const g = []
  g.push(box(PX0, y[0], PW, H, trigger))
  const r = row(shards.length)
  r.forEach((c, i) => {
    g.push(elbow(PX0 + PW / 2, y[0] + H, c.x + c.w / 2, y[1]))
    g.push(head(c.x + c.w / 2, y[1]))
    g.push(box(c.x, y[1], c.w, H, shards[i], { size: shardSize }))
  })
  r.forEach((c, i) => {
    const red = failLast && i === r.length - 1
    g.push(elbow(c.x + c.w / 2, y[1] + H, PX0 + PW / 2, y[2], red))
  })
  g.push(head(PX0 + PW / 2, y[2]))
  g.push(box(PX0, y[2], PW, H, publish))
  const o = row(outputs.length)
  o.forEach((c, i) => {
    g.push(elbow(PX0 + PW / 2, y[2] + H, c.x + c.w / 2, y[3]))
    g.push(head(c.x + c.w / 2, y[3]))
    g.push(box(c.x, y[3], c.w, H, outputs[i], { size: 20 }))
  })
  return { file, body: g.join(''), title: 'ci.flow', right: 'trigger..publish', foot }
}

// Verdict flow: locale -> three signals -> one verdict
function verdictPanel({ start, signals, verdict, foot }) {
  const H = 52
  const y = [92, 206, 320]
  const g = []
  g.push(box(PX0, y[0], PW, H, start))
  const r = row(3)
  r.forEach((c, i) => {
    g.push(elbow(PX0 + PW / 2, y[0] + H, c.x + c.w / 2, y[1]))
    g.push(head(c.x + c.w / 2, y[1]))
    g.push(box(c.x, y[1], c.w, H, signals[i], { size: 19 }))
    g.push(elbow(c.x + c.w / 2, y[1] + H, PX0 + PW / 2, y[2]))
  })
  g.push(head(PX0 + PW / 2, y[2]))
  g.push(box(PX0, y[2], PW, H, verdict, { dark: true }))
  return { body: g.join(''), title: 'verdict.flow', right: 'signals..verdict', foot }
}

const projects = [
  {
    file: 'thumb-amazon-java.svg', alt: 'Amazon filter automation with Java and Selenium',
    top: 'amazon.in · filters', title: ['Amazon Filter', 'Automation'], stack: 'Java + Selenium',
    chips: ['Java 21', 'Selenium', 'TestNG'], bullets: ['Cross-browser runs', 'Page Object Model', 'Extent reports'],
    panel: ciPanel({ shards: ['shard 1', 'shard 2', 'shard 3'], shardSize: 20, trigger: 'push · PR · CRON · manual', publish: 'publish: Allure + Extent', outputs: ['GitHub Pages', 'Discord'], failLast: true, foot: '3 TestNG shards · 11 filter areas' }),
  },
  {
    file: 'thumb-amazon-playwright.svg', alt: 'Amazon filter automation with Playwright and TypeScript',
    top: 'amazon.in · filters', title: ['Amazon Filter', 'Automation'], stack: 'Playwright + TypeScript',
    chips: ['TypeScript', 'Playwright', 'Allure'], bullets: ['4 parallel CI shards', 'Page objects + flows', 'Soft assertions'],
    panel: ciPanel({ shards: ['1/4', '2/4', '3/4', '4/4'], shardSize: 20, trigger: 'push · PR · daily · manual', publish: 'merge: HTML + Allure', outputs: ['GitHub Pages'], foot: '4 shards × 2 workers · 8 test kinds' }),
  },
  {
    file: 'thumb-youtube-java.svg', alt: 'YouTube language validator with Java and Selenium',
    top: 'youtube · 50+ locales', title: ['Language', 'Validator'], stack: 'Java + Selenium',
    chips: ['Java 21', 'Selenium', 'Lingua'], bullets: ['Excel-driven data', 'Lingua detection', 'Parallel TestNG'],
    panel: verdictPanel({ start: 'locale (Excel row)', signals: ['text', 'Lingua', 'html lang'], verdict: '1 verdict per locale', foot: '9 checks · 3 signals must agree' }),
  },
  {
    file: 'thumb-youtube-playwright.svg', alt: 'YouTube language validator with Playwright and TypeScript',
    top: 'youtube · 50+ locales', title: ['Language', 'Validator'], stack: 'Playwright + TypeScript',
    chips: ['TypeScript', 'Playwright', 'eld'], bullets: ['Language detection', 'JSON-driven data', 'Nightly 4-shard CI'],
    panel: verdictPanel({ start: 'language row (JSON)', signals: ['text', 'eld', 'html lang'], verdict: 'result per language', foot: '9 checks · soft assertions' }),
  },
]

// Logos live in scripts/logos (Devicon, MIT). They are drawn in the thumbnail ink colour so the palette stays monochrome.
const logo = (name, x, y, size) => {
  const raw = readFileSync(join(logoDir, name.toLowerCase() + ".svg"), "utf8")
  const inner = raw.replace(/^[\s\S]*?<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "").replace(/ fill="[^"]*"/g, "").replace(/<path /g, `<path fill="${INK}" `)
  return `<svg x="${x}" y="${y}" width="${size}" height="${size}" viewBox="0 0 128 128" aria-hidden="true">${inner}</svg>`
}

function render(p) {
  // stack: one logo tile per tool, joined by "+", directly under the title
  let tx = 72
  const tag = p.stack.split(" + ").map((t, i) => {
    const size = 92
    const plus = i > 0 ? text(tx - 20, 424, "+", 40, MUTED, "middle") : ""
    const g = plus + `<rect x="${tx}" y="362" width="${size}" height="${size}" rx="8" fill="#fff" stroke="${INK}" stroke-width="2"/>${logo(t, tx + 18, 380, 56)}`
    tx += size + 40
    return g
  }).join("")
  let cx = 72
  const stackTools = p.stack.split(" + ")
  const chips = p.chips.filter((c) => !stackTools.includes(c)).map((c) => {
    const w = Math.round((c.length * 14.4 + 36) * 2) / 2
    const g = `<rect x="${cx}" y="480" width="${w}" height="52" rx="4" fill="#f4f4f5" stroke="${LINE}"/>` + text(cx + w / 2, 514, c, 24, INK, "middle")
    cx += w + 14
    return g
  }).join("")
  const bullets = p.bullets.map((b, i) => text(72, 584 + i * 40, "▸ " + b, 25, MUTED)).join("")
  const pn = p.panel
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 720" role="img" aria-label="${esc(p.alt)}">
  <defs><pattern id="dots" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r="1.2" fill="${INK}" fill-opacity="0.13"/></pattern></defs>
  <rect width="1440" height="720" fill="#fff"/>
  <rect width="1440" height="720" fill="url(#dots)"/>
  <rect x="24.5" y="24.5" width="1391" height="671" rx="6" fill="none" stroke="${LINE}"/>
  ${text(72, 90, p.top, 24, MUTED)}${text(1368, 90, "portfolio..project", 24, MUTED, "end")}
  <line x1="72" y1="112" x2="1368" y2="112" stroke="${LINE}"/>
  <g font-family="${SANS}" fill="${INK}" font-weight="800" font-size="96" letter-spacing="-2.5">
    <text x="72" y="228">${p.title[0]}</text>
    <text x="72" y="326">${p.title[1]}</text>
  </g>
  ${tag}
  ${chips}
  ${bullets}
  <g transform="translate(842 136) scale(1.12)">
    <rect width="470" height="470" rx="6" fill="#fff" stroke="${LINE}"/>
    <path d="M0 6a6 6 0 0 1 6-6h458a6 6 0 0 1 6 6v46H0z" fill="#f4f4f5"/>
    <line x1="0" y1="52" x2="470" y2="52" stroke="${LINE}"/>
    ${text(24, 34, pn.title, 22, MUTED)}${text(446, 34, pn.right, 22, MUTED, "end")}
    ${pn.body}
    ${text(32, 446, pn.foot, 21, MUTED)}
  </g>
</svg>
`
}

for (const p of projects) {
  writeFileSync(join(out, p.file), render(p))
  console.log('wrote', p.file)
}
