import { useState } from 'react'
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
  const [typing, setTyping] = useState(false)

  return (
    <LazyMotion features={domAnimation} strict>
      <section className="bg-hero py-intro text-center text-light">
        <Container>
          <HeroBadge />
          <m.div {...enter('heading')}>
            <RotatingHeadline reduced={reduced} paused={typing} />
          </m.div>
          <m.div
            {...enter('action')}
            className="mx-auto mt-6 max-w-[32.5rem] sm:mt-8 [&_:focus-visible]:outline-light"
            onFocus={(event) => setTyping(event.target instanceof HTMLInputElement)}
            onBlur={() => setTyping(false)}
          >
            <HeroLeadForm />
          </m.div>
          <DashboardPreview />
        </Container>
      </section>
    </LazyMotion>
  )
}
