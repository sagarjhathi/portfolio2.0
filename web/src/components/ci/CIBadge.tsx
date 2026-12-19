export function CIBadge({ repo, workflow = 'ci.yml' }: { repo: string; workflow?: string }) {
  const page = `https://github.com/${repo}/actions/workflows/${workflow}`
  return (
    <a
      href={page}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-7 items-center align-middle"
      aria-label={`GitHub Actions status for ${repo} (${workflow}), opens GitHub`}
    >
      <img
        src={`${page}/badge.svg`}
        alt={`CI status of ${repo}: ${workflow}`}
        width={110}
        height={20}
        loading="lazy"
        decoding="async"
        style={{ height: 20, width: 'auto', minWidth: 90 }}
      />
    </a>
  )
}
