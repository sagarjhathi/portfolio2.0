import { Section } from './Section'
import { Reveal } from '@/components/fx/Reveal'
import { LighthouseBadges } from '@/components/ci/LighthouseBadges'

export function SiteQuality() {
  return (
    <Section id="quality" title="This site, measured" intro="A QA engineer's portfolio should be tested too. These are the Lighthouse scores for this page." className="py-12 sm:py-16">
      <Reveal>
        <LighthouseBadges />
      </Reveal>
    </Section>
  )
}
