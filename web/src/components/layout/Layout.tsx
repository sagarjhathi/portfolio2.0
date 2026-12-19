import { useEffect, useState } from 'react'
import { Outlet } from 'react-router-dom'
import { Header } from './Header'
import { Footer } from './Footer'
import { CommandPalette } from './CommandPalette'
import { ScrollManager } from './ScrollManager'
import { TooltipProvider } from '@/components/ui/tooltip'
import { AnimatedBackground } from '@/components/fx/AnimatedBackground'

export function Layout() {
  const [paletteOpen, setPaletteOpen] = useState(false)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPaletteOpen((o) => !o)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <TooltipProvider delayDuration={200}>
      <div id="top" className="relative isolate">
        <AnimatedBackground />
        <a
          href="#main"
          onClick={(e) => {
            e.preventDefault()
            const m = document.getElementById('main')
            m?.focus()
            m?.scrollIntoView()
          }}
          className="sr-only z-50 rounded-md bg-primary px-4 py-2 font-medium text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <ScrollManager />
        <Header onOpenPalette={() => setPaletteOpen(true)} />
        <main id="main" tabIndex={-1}>
          <Outlet />
        </main>
        <Footer />
        <CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} />
      </div>
    </TooltipProvider>
  )
}
