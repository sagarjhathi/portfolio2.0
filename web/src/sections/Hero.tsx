import { lazy, Suspense, Component, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Mail } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { GithubIcon, LinkedinIcon } from '@/components/icons'
import { Reveal } from '@/components/fx/Reveal'
import { profile } from '@/data/profile'
import { asset } from '@/lib/assets'
import { useMediaQuery } from '@/hooks/useMediaQuery'

const HeroScene = lazy(() => import('@/components/fx/HeroScene'))

class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}

export function Hero() {
  const wide = useMediaQuery('(min-width: 1024px)')
  const reduce = useMediaQuery('(prefers-reduced-motion: reduce)')
  const showScene = wide && !reduce

  return (
    <section aria-labelledby="hero-title" className="relative scroll-mt-20">
      <div className="mx-auto grid min-h-[calc(100svh-4rem)] max-w-6xl items-center gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <Reveal>
            <p className="font-mono text-primary">{profile.heroIntro}</p>
            <h1 id="hero-title" className="mt-2 text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
              {profile.name}.
            </h1>
            <p className="mt-3 text-2xl font-semibold text-muted-foreground sm:text-3xl">{profile.tagline}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">{profile.heroDescription}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button size="lg" asChild>
                <Link to={{ pathname: '/', hash: 'projects' }}>
                  See the work <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href={asset(profile.resume)} target="_blank" rel="noopener noreferrer">
                  Resume <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              </Button>
            </div>
            <ul aria-label="Main stack" className="mt-8 flex flex-wrap gap-2">
              {profile.heroStack.map((s) => (
                <li key={s}>
                  <Badge variant="mono">{s}</Badge>
                </li>
              ))}
            </ul>
            <ul aria-label="Social links" className="mt-6 flex gap-2">
              <li>
                <Button variant="secondary" size="sm" asChild>
                  <a href={profile.links.github} target="_blank" rel="noopener noreferrer">
                    <GithubIcon className="size-4" /> GitHub
                  </a>
                </Button>
              </li>
              <li>
                <Button variant="secondary" size="sm" asChild>
                  <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">
                    <LinkedinIcon className="size-4" /> LinkedIn
                  </a>
                </Button>
              </li>
              <li>
                <Button variant="secondary" size="sm" asChild>
                  <a href={profile.links.emailCompose} target="_blank" rel="noopener noreferrer">
                    <Mail className="size-4" aria-hidden="true" /> Email
                  </a>
                </Button>
              </li>
            </ul>
          </Reveal>
        </div>

        {showScene && (
          <div className="relative hidden h-[480px] lg:block" aria-hidden="true">
            <SceneBoundary>
              <Suspense fallback={null}>
                <HeroScene />
              </Suspense>
            </SceneBoundary>
          </div>
        )}
      </div>
    </section>
  )
}
