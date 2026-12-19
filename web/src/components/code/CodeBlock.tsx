import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { highlight } from '@/lib/highlight'
import type { CodeSnippet } from '@/data/projects'

export function CodeBlock({ snippet }: { snippet: CodeSnippet }) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(snippet.code)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      /* clipboard blocked */
    }
  }

  return (
    <figure className="overflow-hidden rounded-lg border border-border bg-code">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2">
        <span className="font-mono text-xs uppercase tracking-wide text-slate-300">{snippet.lang}</span>
        <button
          type="button"
          onClick={copy}
          className="inline-flex items-center gap-1.5 rounded px-2 py-1 text-xs text-slate-200 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-teal-300"
        >
          {copied ? <Check className="size-3.5" aria-hidden="true" /> : <Copy className="size-3.5" aria-hidden="true" />}
          <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>
      {/* tabIndex so keyboard users can scroll long lines */}
      <pre tabIndex={0} className="overflow-x-auto p-4 font-mono text-[13px] leading-6 text-code-foreground" aria-label={`${snippet.label} code`}>
        <code>{highlight(snippet.code, snippet.lang)}</code>
      </pre>
      {snippet.caption && <figcaption className="border-t border-white/10 px-4 py-2 text-xs text-slate-300">{snippet.caption}</figcaption>}
    </figure>
  )
}
