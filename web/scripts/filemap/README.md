# File-map diagrams: how to build the next three

Done: all four projects (amazon-java a3942e4, youtube-java 25340e0, the two Playwright projects next).
Data lives in `src/data/fileMaps.ts` (`fileMaps[slug]`); `ProjectPage.tsx` shows it in the Architecture
section and falls back to the old flowchart for projects without an entry.

## Still to do
- `youtube-java` (Java: reuse `java-filemap.mjs`, change the repo, the group lists `G`, the `role` text)
- `amazon-playwright` (TypeScript)
- `youtube-playwright` (TypeScript)

## Steps per project
1. List files: `curl -s "https://api.github.com/repos/sagarjhathi/<repo>/git/trees/HEAD?recursive=1"`
   and download each source file (`.java` or `.ts`) into a temp folder.
2. Links: Java = other class names referenced in the code (skip LoggerUtility, ConfigManager, BasePage
   as lines, mention them in the note). TypeScript = resolve each `import ... from './x'` to a project file.
3. Group the files into 5-6 columns by folder (tests / setup / flows / pages / utilities / infrastructure).
4. Write a short role (max 28 characters) for each file from reading it. Do not guess.
5. Emit the entry with `emit-ts.mjs` (`node emit-ts.mjs out.json src/data/fileMaps.ts`; it currently writes
   only the `amazon-java` entry, so change it to merge a new slug instead of overwriting).
6. Update `e2e/flow.spec.ts` (the region name is `<title> (scrollable)`), then run `npx tsc -b`,
   `npm run build`, the e2e suite, and take a screenshot (also hover one file) in light and dark.
7. Commit one project per commit. Preview servers: start with `--bypass-lock` and stop them by PID.

## Notes
- Gotcha: Node run from Git Bash cannot read `/tmp/...` paths inside code. Pass paths as arguments.
- The scripts here were written against a temp folder (`/tmp/aj`) holding the downloaded repo and `list.txt`.
