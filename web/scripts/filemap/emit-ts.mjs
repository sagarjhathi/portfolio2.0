import fs from 'fs'
const d=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
const g=d.groups.map(([id,label])=>({id,label}));
const ts=`import type { FileMapSpec } from '@/components/diagram/FileMapDiagram'

// File-level architecture maps. Files and links are generated from each project's real source: every class,
// its extends/implements, and the other project classes it references.
export const fileMaps: Record<string, FileMapSpec> = {
  'amazon-java': {
    title: 'Files of the Amazon (Java) framework',
    desc: 'Forty source files in six groups: tests, setup and inputs, flows, pages and safety, utilities and infrastructure. Tests call flows, flows use page objects and SafeActions, and everything sits on DriverManager and ConfigManager.',
    caption: 'files.diagram',
    range: '40 files · ${d.rel.length} links',
    groups: ${JSON.stringify(g)},
    nodes: ${JSON.stringify(d.nodes)},
    relations: ${JSON.stringify(d.rel)},
    note: 'Not drawn, to keep the lines readable: nearly every file uses LoggerUtility and ConfigManager, and every page object and flow extends BasePage (shown on each file as its extends label).',
  },
}
`
fs.writeFileSync(process.argv[3],ts)
