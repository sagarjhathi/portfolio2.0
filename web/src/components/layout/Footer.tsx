import { Link } from 'react-router-dom'
import { GithubIcon, LinkedinIcon } from '@/components/icons'
import { profile } from '@/data/profile'
import { sections } from '@/data/nav'

export function Footer() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6">
        <Link to={{ pathname: '/', hash: 'top' }} className="font-mono font-semibold text-primary">
          &lt;Sagar Hathi/&gt;
        </Link>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm">
            {sections.map((s) => (
              <li key={s.id}>
                <Link className="inline-block py-1.5 text-muted-foreground hover:text-primary" to={{ pathname: '/', hash: s.id }}>
                  {s.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-3 text-muted-foreground">
          <a href={profile.links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="-m-1.5 p-1.5 hover:text-primary">
            <GithubIcon className="size-5" />
          </a>
          <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="-m-1.5 p-1.5 hover:text-primary">
            <LinkedinIcon />
          </a>
        </div>
      </div>
      <p className="pb-8 text-center text-sm text-muted-foreground">{profile.footerNote}</p>
    </footer>
  )
}
