import { Section } from './Section'
import { Reveal } from '@/components/fx/Reveal'
import { LighthouseBadges, useLighthouseScores } from '@/components/ci/LighthouseBadges'

/** Renders nothing until CI has written real Lighthouse numbers to lighthouse.json. */
export function SiteQuality() {
  const scores = useLighthouseScores()
  if (!scores) return null
  return (
    <Section id="quality" title="This site, measured" intro="A QA engineer's portfolio should be tested too. These are the Lighthouse scores for this page." className="py-12 sm:py-16">
      <Reveal>
        <LighthouseBadges scores={scores} />
      </Reveal>
    </Section>
  )
}
