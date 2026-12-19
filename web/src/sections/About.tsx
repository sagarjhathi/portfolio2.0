import { Zap, ShieldCheck, GitBranch, SlidersHorizontal } from 'lucide-react'
import { Section } from './Section'
import { Reveal } from '@/components/fx/Reveal'
import { Card } from '@/components/ui/card'
import { profile } from '@/data/profile'

const icons = [Zap, ShieldCheck, GitBranch, SlidersHorizontal]

export function About() {
  return (
    <Section id="about" title="About Me">
      <Reveal>
        <p className="max-w-3xl text-xl leading-relaxed">{profile.about.lead}</p>
        <h3 className="mt-10 text-lg font-semibold text-primary">{profile.about.focusHeading}</h3>
      </Reveal>
      <ul className="mt-4 grid gap-4 sm:grid-cols-2">
        {profile.about.focus.map((f, i) => {
          const Icon = icons[i % icons.length]
          return (
            <li key={f}>
              <Reveal delay={i * 0.05}>
                <Card className="flex h-full items-start gap-4 p-5">
                  <span className="rounded-md bg-accent p-2 text-accent-foreground">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <p>{f}</p>
                </Card>
              </Reveal>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
