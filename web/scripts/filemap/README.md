# File-map diagrams

All four projects have a file map. The data is in `src/data/fileMaps.ts` (`fileMaps[slug]`), and
`ProjectPage.tsx` shows it in the Architecture section.

Use these steps to rebuild a map after its project's source changes, or to add a new project.

## Scripts
| Script | Used for |
| --- | --- |
| `java-filemap.mjs` | `amazon-java` |
| `java-filemap-youtube.mjs` | `youtube-java` |
| `ts-filemap.mjs` | `amazon-playwright`, `youtube-playwright` |
| `emit-ts.mjs` | writes one project's entry into `fileMaps.ts` |

## Steps
1. List the files: `curl -s "https://api.github.com/repos/sagarjhathi/<repo>/git/trees/HEAD?recursive=1"`.
2. Download the source files (`.java` or `.ts`) into a temp folder, keeping their repo paths, and write
   those paths to `list.txt` in that folder, one per line.
3. Give every file a group and a short role (max 28 characters), written from reading it. Do not guess.
   - Java: edit the group lists `G` and the `role` object in the project's script.
   - TypeScript: write a `config.json`:
     `{ "groups": [[id, label]], "files": { "path": [group, role] }, "skipTargets": [paths] }`.
     The configs used for the current maps are not in the repo. Data files (`.json`, `.mjs`) go in
     `files` but not in `list.txt`.
4. Build the JSON:
   - Java: from the temp folder, `node <path to script>`. It reads `list.txt` and writes `out.json`.
   - TypeScript: `node ts-filemap.mjs <temp folder> <config.json> <out.json>`.
5. Write the entry, from `web/`:
   `node scripts/filemap/emit-ts.mjs <out.json> src/data/fileMaps.ts <slug> "<title>" "<desc>" "<note>"`.
   It replaces that slug's entry and keeps the others. To keep the current title, desc and note, copy
   them from `fileMaps.ts`.
6. For a new project or a changed title, update `e2e/flow.spec.ts` (the region name is
   `<title> (scrollable)`).
7. Run `npx tsc -b`, `npm run build` and the e2e suite, and check the diagram in light and dark (also
   hover one file).

## Links between files
- Java: a link is another class name referenced in the code. `LoggerUtility`, `ConfigManager` and
  `BasePage` are not drawn as lines, so mention them in the note.
- TypeScript: relative imports resolved to project files, plus any data file whose name appears in a
  source file. Targets in `skipTargets` are not drawn.

## Gotcha
Node run from Git Bash cannot read `/tmp/...` paths written inside code. Pass paths as arguments.
