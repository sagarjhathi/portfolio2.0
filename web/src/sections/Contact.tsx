import { ArrowUpRight, Mail } from 'lucide-react'
import { Section } from './Section'
import { Reveal } from '@/components/fx/Reveal'
import { ContactForm } from '@/components/ci/ContactForm'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { GithubIcon, LinkedinIcon } from '@/components/icons'
import { profile } from '@/data/profile'
import { asset } from '@/lib/assets'

// The form is on the backlog: it only renders once VITE_CONTACT_ENDPOINT is set (see BACKLOG.md).
const formEnabled = Boolean(import.meta.env.VITE_CONTACT_ENDPOINT)

export function Contact() {
  const links = [
    { label: 'Email', text: profile.links.email, href: profile.links.emailCompose, Icon: Mail },
    { label: 'LinkedIn', text: 'sagar-hathi', href: profile.links.linkedin, Icon: LinkedinIcon },
    { label: 'GitHub', text: 'github.com/sagarjhathi', href: profile.links.github, Icon: GithubIcon },
  ]
  return (
    <Section id="contact" title={profile.contact.title}>
      <div className={formEnabled ? "grid gap-8 lg:grid-cols-2" : "max-w-2xl"}>
        <Reveal>
          {profile.contact.paragraphs.map((t) => (
            <p key={t} className="mb-4 text-lg text-muted-foreground">
              {t}
            </p>
          ))}
          <div className="mt-6 flex flex-wrap gap-3">
            <Button size="lg" asChild>
              <a href={profile.links.emailCompose} target="_blank" rel="noopener noreferrer">
                Say Hello <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href={asset(profile.resume)} target="_blank" rel="noopener noreferrer">
                View Resume
              </a>
            </Button>
          </div>
          <ul aria-label="Contact links" className="mt-8 space-y-3">
            {links.map(({ label, text, href, Icon }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 rounded-lg border bg-card p-4 transition-colors hover:border-primary">
                  <span className="rounded-md bg-accent p-2 text-accent-foreground">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="flex-1">
                    <b className="block">{label}</b>
                    <small className="text-muted-foreground">{text}</small>
                  </span>
                  <ArrowUpRight className="size-4 text-muted-foreground group-hover:text-primary" aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
        {formEnabled && (
        <Reveal delay={0.1}>
          <Card className="p-6">
            <h3 className="mb-4 text-xl font-semibold">Send a message</h3>
            <ContactForm />
          </Card>
        </Reveal>
        )}
      </div>
    </Section>
  )
}
