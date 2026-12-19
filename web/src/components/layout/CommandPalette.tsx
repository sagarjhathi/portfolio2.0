import { useNavigate } from 'react-router-dom'
import { FileText, Folder, Hash, Mail, Moon, Sun } from 'lucide-react'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command'
import { GithubIcon, LinkedinIcon } from '@/components/icons'
import { profile } from '@/data/profile'
import { projects } from '@/data/projects'
import { sections } from '@/data/nav'
import { useTheme } from '@/hooks/useTheme'
import { asset } from '@/lib/assets'

export function CommandPalette({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const navigate = useNavigate()
  const { theme, toggle } = useTheme()

  const run = (fn: () => void) => () => {
    onOpenChange(false)
    // let the dialog unmount first so focus/scroll restore does not fight navigation
    window.setTimeout(fn, 0)
  }
  const external = (url: string) => run(() => window.open(url, '_blank', 'noopener,noreferrer'))

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent hideClose className="top-[20%] max-w-xl translate-y-0 gap-0 overflow-hidden p-0">
        <DialogTitle className="sr-only">Command palette</DialogTitle>
        <DialogDescription className="sr-only">Search for a section, project or action, then press Enter.</DialogDescription>
        <Command label="Command palette" loop>
          <CommandInput placeholder="Jump to a section, project or action..." />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandGroup heading="Sections">
              {sections.map((s) => (
                <CommandItem key={s.id} value={`section ${s.label}`} onSelect={run(() => navigate({ pathname: '/', hash: s.id }))}>
                  <Hash className="size-4" aria-hidden="true" /> {s.label}
                </CommandItem>
              ))}
            </CommandGroup>
            <CommandGroup heading="Projects">
              {projects.map((p) => (
                <CommandItem key={p.slug} value={`project ${p.name} ${p.stack}`} onSelect={run(() => navigate(`/projects/${p.slug}`))}>
                  <Folder className="size-4" aria-hidden="true" /> {p.name} <span className="text-muted-foreground">· {p.stack}</span>
                </CommandItem>
              ))}
            </CommandGroup>
            <CommandGroup heading="Links">
              <CommandItem value="resume pdf cv" onSelect={external(asset(profile.resume))}>
                <FileText className="size-4" aria-hidden="true" /> Open resume (PDF)
              </CommandItem>
              <CommandItem value="contact email" onSelect={external(profile.links.emailCompose)}>
                <Mail className="size-4" aria-hidden="true" /> Email {profile.links.email}
              </CommandItem>
              <CommandItem value="github" onSelect={external(profile.links.github)}>
                <GithubIcon className="size-4" /> GitHub
              </CommandItem>
              <CommandItem value="linkedin" onSelect={external(profile.links.linkedin)}>
                <LinkedinIcon className="size-4" /> LinkedIn
              </CommandItem>
            </CommandGroup>
            <CommandGroup heading="Preferences">
              <CommandItem value="toggle theme dark light" onSelect={run(toggle)}>
                {theme === 'dark' ? <Sun className="size-4" aria-hidden="true" /> : <Moon className="size-4" aria-hidden="true" />}
                Switch to {theme === 'dark' ? 'light' : 'dark'} theme
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </DialogContent>
    </Dialog>
  )
}
