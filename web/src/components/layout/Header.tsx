import { useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Command as CommandIcon, Menu } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Kbd } from '@/components/ui/kbd'
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { ThemeToggle } from './ThemeToggle'
import { ScrollProgress } from './ScrollProgress'
import { profile } from '@/data/profile'
import { sectionIds, sections } from '@/data/nav'
import { useActiveSection } from '@/hooks/useActiveSection'
import { asset } from '@/lib/assets'
import { cn } from '@/lib/utils'

const isMac = typeof navigator !== 'undefined' && /mac/i.test(navigator.userAgent)

export function Header({ onOpenPalette }: { onOpenPalette: () => void }) {
  // set when a menu link was used: focus is then left where the page scrolled to, not sent back to the menu button
  const leftByLink = useRef(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const { pathname } = useLocation()
  const onHome = pathname === '/'
  const spy = useActiveSection(sectionIds, onHome)
  const active = onHome ? spy : pathname.startsWith('/projects/') ? 'projects' : null

  const linkClass = (id: string) =>
    cn(
      'rounded-md px-3 py-2 text-sm font-medium transition-colors hover:text-primary',
      active === id ? 'text-primary' : 'text-muted-foreground',
    )

  return (
    <header className="sticky top-0 z-40 border-b bg-background">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link to="/" className="font-mono text-base font-semibold text-primary" aria-label={`${profile.name}, home`}>
          &lt;Sagar Hathi/&gt;
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {sections.map((s) => (
            <Link
              key={s.id}
              to={{ pathname: '/', hash: s.id }}
              className={linkClass(s.id)}
              aria-current={active === s.id ? (onHome ? 'location' : 'page') : undefined}
            >
              {s.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <Button variant="secondary" size="sm" onClick={onOpenPalette} className="hidden gap-2 sm:inline-flex" aria-label="Open command palette">
            <CommandIcon className="size-4" aria-hidden="true" />
            <span className="hidden text-muted-foreground lg:inline">Search</span>
            <Kbd className="hidden lg:inline-flex">{isMac ? '⌘' : 'Ctrl'} K</Kbd>
          </Button>
          <ThemeToggle />
          <Button variant="outline" size="sm" asChild className="hidden md:inline-flex">
            <a href={asset(profile.resume)} target="_blank" rel="noopener noreferrer">
              Resume
            </a>
          </Button>

          <Sheet>
            <SheetTrigger asChild>
              <Button ref={menuButton} variant="ghost" size="icon" className="md:hidden" aria-label="Open navigation menu">
                <Menu className="size-5" aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent
              onCloseAutoFocus={(e) => {
                // Return focus ourselves without scrolling: the default focus() on the sticky menu button scrolled the page back up.
                e.preventDefault()
                if (leftByLink.current) leftByLink.current = false
                else menuButton.current?.focus({ preventScroll: true })
              }}
            >
              <SheetTitle className="font-mono text-primary">&lt;Sagar Hathi/&gt;</SheetTitle>
              <SheetDescription className="sr-only">Site navigation</SheetDescription>
              <nav aria-label="Mobile" className="flex flex-col gap-1">
                {sections.map((s) => (
                  <SheetClose asChild key={s.id}>
                    <Link to={{ pathname: '/', hash: s.id }} onClick={() => (leftByLink.current = true)} className={cn(linkClass(s.id), 'py-3 text-base')}>
                      {s.label}
                    </Link>
                  </SheetClose>
                ))}
                <SheetClose asChild>
                  <a href={asset(profile.resume)} target="_blank" rel="noopener noreferrer" className="rounded-md px-3 py-3 text-base font-medium text-muted-foreground hover:text-primary">
                    Resume
                  </a>
                </SheetClose>
              </nav>
              <SheetClose asChild>
                <Button variant="secondary" onClick={onOpenPalette} className="mt-auto">
                  <CommandIcon className="size-4" aria-hidden="true" /> Search
                </Button>
              </SheetClose>
            </SheetContent>
          </Sheet>
        </div>
      </div>
      <ScrollProgress />
    </header>
  )
}


