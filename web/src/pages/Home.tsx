import { Hero } from '@/sections/Hero'
import { About } from '@/sections/About'
import { Skills } from '@/sections/Skills'
import { Experience } from '@/sections/Experience'
import { Projects } from '@/sections/Projects'
import { Contact } from '@/sections/Contact'
import { SiteQuality } from '@/sections/SiteQuality'
import { MetricsStrip } from '@/sections/MetricsStrip'
import { profile } from '@/data/profile'

export default function Home() {
  return (
    <>
      <Hero />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <MetricsStrip label="At a glance" items={[...profile.about.stats]} />
      </div>
      <About />
      <Skills />
      <Experience />
      <Projects />
      <SiteQuality />
      <Contact />
    </>
  )
}
