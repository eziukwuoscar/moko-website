import { domAnimation, LazyMotion } from 'motion/react'
import * as m from 'motion/react-m'
import { heroEntrance, useReducedMotion } from '../../../animations/hero'
import { Container } from '../../ui/Container'
import { DashboardPreview } from './DashboardPreview'
import { HeroBadge } from './HeroBadge'
import { HeroLeadForm } from './HeroLeadForm'
import { RotatingHeadline } from './RotatingHeadline'

export function Hero() {
  const reduced = useReducedMotion()
  const enter = heroEntrance(reduced)

  return (
    <LazyMotion features={domAnimation} strict>
      <section className="py-10 md:grid md:min-h-[calc(100svh-var(--spacing-header-desktop))] md:items-center md:py-8 lg:pt-10 lg:pb-intro">
        <Container>
          <HeroBadge />
          <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,9fr)_minmax(0,11fr)]">
            <div className="@container min-w-0">
              <m.div {...enter('heading')}>
                <RotatingHeadline reduced={reduced} />
              </m.div>
              <m.div {...enter('action')} className="mt-6 max-w-lg lg:mt-8">
                <HeroLeadForm />
              </m.div>
            </div>
            <m.div {...enter('preview')} className="text-center">
              <DashboardPreview />
            </m.div>
          </div>
        </Container>
      </section>
    </LazyMotion>
  )
}
