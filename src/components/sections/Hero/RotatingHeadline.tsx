import * as m from 'motion/react-m'
import { useHeadlineRotation } from '../../../hooks/useHeadlineRotation'
import { hero } from './hero.config'

type HeadlineProps = { reduced: boolean; paused: boolean }

export function RotatingHeadline({ reduced, paused }: HeadlineProps) {
  const { ref, index, style } = useHeadlineRotation(hero.states.length, reduced, paused)

  // Stacking every pair reserves the longest line and tallest message at each width.
  return (
    <div ref={ref}>
      <h1 className="font-display text-headline font-[650] text-balance">
        {hero.headline}
        <m.span className="grid" style={style}>
          {hero.states.map(({ word }, i) => (
            <span
              key={word}
              className="col-start-1 row-start-1 aria-hidden:invisible"
              aria-hidden={i !== index}
            >
              {hero.continuation} {word}
            </span>
          ))}
        </m.span>
      </h1>
      <m.p
        style={style}
        className="mx-auto mt-5 grid max-w-screen-sm text-support text-balance lg:mt-6"
      >
        {hero.states.map(({ word, message }, i) => (
          <span
            key={word}
            className="col-start-1 row-start-1 aria-hidden:invisible"
            aria-hidden={i !== index}
          >
            {message}
          </span>
        ))}
      </m.p>
    </div>
  )
}
