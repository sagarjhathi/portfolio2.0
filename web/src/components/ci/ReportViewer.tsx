import { useRef, useState } from 'react'
import { ArrowLeft, ExternalLink } from 'lucide-react'
import { DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'

/**
 * The live CI report inside the preview dialog, with a Back button.
 *
 * The reports are published on the same GitHub Pages origin as this site, so the frame is readable. That lets us
 * keep screenshots, logs and sub-reports inside the preview (their links normally open a new tab), track where
 * the frame has been for Back, and pass Esc through to the dialog. If the browser reports a different origin
 * (local development) none of that is possible and the viewer behaves as a plain frame without Back.
 */
export function ReportViewer({ title, url }: { title: string; url: string }) {
  const frame = useRef<HTMLIFrameElement>(null)
  const [trail, setTrail] = useState<string[]>([url])
  const [readable, setReadable] = useState(true)
  const current = trail[trail.length - 1]

  const onLoad = () => {
    const win = frame.current?.contentWindow
    let doc: Document | null = null
    let href = ''
    try {
      doc = win?.document ?? null
      href = win?.location.href ?? ''
    } catch {
      doc = null
    }
    if (!win || !doc || !href || href === 'about:blank') {
      setReadable(false)
      return
    }
    setReadable(true)
    setTrail((t) => {
      if (t[t.length - 1] === href) return t
      // landing on the previous entry means the frame went Back
      if (t.length > 1 && t[t.length - 2] === href) return t.slice(0, -1)
      return [...t, href]
    })

    const sameOrigin = (u: string) => {
      try {
        return new URL(u, href).origin === win.location.origin
      } catch {
        return false
      }
    }
    // Links the report would open in a new tab (screenshots, logs, sub-reports) load in this frame instead.
    doc.addEventListener(
      'click',
      (e) => {
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return
        const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null
        if (!a || a.hasAttribute('download') || a.target === '_self' || a.target === '') return
        if (!/^https?:/.test(a.href) || !sameOrigin(a.href)) return
        e.preventDefault()
        win.location.assign(a.href)
      },
      true,
    )
    const open = win.open.bind(win)
    win.open = (u?: string | URL, target?: string, features?: string) => {
      if (u && sameOrigin(String(u))) {
        win.location.assign(String(u))
        return null
      }
      return open(u, target, features)
    }
    // keys pressed inside the frame never reach the page: hand Esc to the dialog
    doc.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
    })
  }

  const back = () => {
    try {
      frame.current?.contentWindow?.history.back()
    } catch {
      /* cross-origin: Back is not offered */
    }
  }
  const canBack = readable && trail.length > 1
  const label = (() => {
    try {
      const path = decodeURIComponent(new URL(current).pathname.split('/').filter(Boolean).slice(1).join('/'))
      return path || 'Report home'
    } catch {
      return 'Report home'
    }
  })()

  return (
    <>
      <div className="flex items-start gap-3 pr-8">
        {readable && (
          <Button type="button" variant="outline" size="sm" onClick={back} disabled={!canBack} aria-label="Back in the report" className="mt-0.5 shrink-0 gap-1.5">
            <ArrowLeft className="size-4" aria-hidden="true" /> Back
          </Button>
        )}
        <div className="min-w-0">
          <DialogTitle className="text-lg font-semibold">{title}: live report</DialogTitle>
          <DialogDescription className="truncate text-sm text-muted-foreground" title={current}>
            {readable ? `Viewing ${label}` : 'Loaded from GitHub Pages. If the preview stays blank, open the report in a new tab.'}
          </DialogDescription>
        </div>
      </div>
      <iframe ref={frame} src={url} onLoad={onLoad} title={`${title} CI report`} loading="lazy" className="size-full rounded-md border bg-white" referrerPolicy="no-referrer" />
      <div className="flex justify-end">
        <Button asChild>
          <a href={current} target="_blank" rel="noopener noreferrer">
            Open in new tab <ExternalLink className="size-4" aria-hidden="true" />
          </a>
        </Button>
      </div>
    </>
  )
}
