// A static, accessible diagram of how the projects run in CI (triggers -> parallel shards -> report).
// Facts come from the project pages: push, pull request, nightly CRON and manual triggers; a matrix of parallel
// shards; Extent and Allure reports published to GitHub Pages and a Discord message, even when a shard fails.
const mono = 'var(--font-mono)'

function Label({ x, y, children, anchor = 'start' }: { x: number; y: number; children: string; anchor?: 'start' | 'middle' }) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontFamily={mono} fontSize="11" fill="var(--muted-foreground)">
      {children}
    </text>
  )
}

function Box({ x, y, w, h, children, dashed }: { x: number; y: number; w: number; h: number; children?: React.ReactNode; dashed?: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="3" fill="var(--card)" stroke="var(--input)" strokeDasharray={dashed ? '4 3' : undefined} />
      {children}
    </g>
  )
}

export function PipelineDiagram() {
  const triggers = ['push / PR', 'nightly CRON', 'manual run']
  return (
    <figure className="overflow-hidden rounded-lg border bg-card">
      <figcaption className="flex items-center justify-between border-b bg-muted px-4 py-2 font-mono text-xs text-muted-foreground">
        <span>ci-pipeline.diagram</span>
        <span>trigger..report</span>
      </figcaption>
      <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="CI pipeline diagram">
        <svg viewBox="0 0 560 300" className="min-w-[480px]" role="img" aria-labelledby="pd-title pd-desc">
          <title id="pd-title">How a test run flows through CI</title>
          <desc id="pd-desc">
            A push, pull request, nightly schedule or manual run starts a suite that is split into parallel shards. One shard is
            shown failing. The report is still published to GitHub Pages and announced on Discord.
          </desc>

          <Label x={8} y={24}>trigger</Label>
          <Label x={200} y={24}>suite</Label>
          <Label x={428} y={24}>publish</Label>

          {triggers.map((t, i) => {
            const y = 56 + i * 68
            return (
              <g key={t}>
                <Box x={8} y={y} w={128} h={44}>
                  <text x={72} y={y + 27} textAnchor="middle" fontFamily={mono} fontSize="12" fill="var(--foreground)">
                    {t}
                  </text>
                </Box>
                <path d={`M136 ${y + 22} H168 V148 H200`} fill="none" stroke="var(--input)" />
              </g>
            )
          })}

          <Box x={200} y={40} w={190} h={216}>
            <text x={216} y={64} fontFamily={mono} fontSize="12" fontWeight="600" fill="var(--foreground)">
              test suite
            </text>
            <text x={216} y={80} fontFamily={mono} fontSize="10" fill="var(--muted-foreground)">
              matrix of parallel shards
            </text>
            {[0, 1, 2, 3].map((i) => {
              const x = 216 + (i % 2) * 84
              const y = 100 + Math.floor(i / 2) * 76
              const failed = i === 3
              return (
                <g key={i}>
                  <rect x={x} y={y} width="72" height="60" rx="3" fill={failed ? 'var(--destructive)' : 'var(--muted)'} stroke={failed ? 'var(--destructive)' : 'var(--input)'} />
                  <text x={x + 36} y={y + 26} textAnchor="middle" fontFamily={mono} fontSize="11" fill={failed ? '#fff' : 'var(--foreground)'}>
                    {`shard ${i + 1}`}
                  </text>
                  <text x={x + 36} y={y + 44} textAnchor="middle" fontFamily={mono} fontSize="12" fontWeight="700" fill={failed ? '#fff' : 'var(--success)'}>
                    {failed ? '✕ fail' : '✓ pass'}
                  </text>
                </g>
              )
            })}
          </Box>

          <path d="M390 148 H428" fill="none" stroke="var(--input)" />
          <path d="M390 196 H428" fill="none" stroke="var(--destructive)" strokeDasharray="4 3" />

          <Box x={428} y={96} w={124} h={140}>
            <text x={442} y={120} fontFamily={mono} fontSize="12" fontWeight="600" fill="var(--foreground)">
              report
            </text>
            {['Extent', 'Allure', '→ GitHub Pages', '→ Discord'].map((line, i) => (
              <text key={line} x={442} y={146 + i * 20} fontFamily={mono} fontSize="11" fill="var(--muted-foreground)">
                {line}
              </text>
            ))}
          </Box>

        </svg>
      </div>
      <p className="flex items-center gap-2 border-t px-4 py-2 font-mono text-xs text-muted-foreground">
        <span className="inline-block size-2 rounded-sm bg-destructive" aria-hidden="true" />
        failed shard. The publish job runs anyway, so the failing run is the one with a report.
      </p>
    </figure>
  )
}
