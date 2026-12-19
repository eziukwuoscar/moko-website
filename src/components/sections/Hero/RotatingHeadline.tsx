import * as m from 'motion/react-m'
import { useHeadlineRotation } from '../../../hooks/useHeadlineRotation'
import { hero } from './hero.config'

export function RotatingHeadline({ reduced }: { reduced: boolean }) {
  const { ref, index, style } = useHeadlineRotation(hero.states.length, reduced)
  const current = hero.states[index]

  return (
    <div ref={ref}>
      <h1 className="font-display text-headline font-[650]">
        <span className="block">{hero.headline}</span> {hero.continuation}{' '}
        <m.span style={style} className="inline-block text-primary">
          {current.word}
        </m.span>
      </h1>
      {/* Overlapping cells reserve the tallest sentence at the current font and width. */}
      <m.p style={style} className="mt-5 grid max-w-lg text-support text-balance lg:mt-6">
        {hero.states.map(({ word, message }) => (
          <span
            key={word}
            className="col-start-1 row-start-1 aria-hidden:invisible"
            aria-hidden={word !== current.word}
          >
            {message}
          </span>
        ))}
      </m.p>
    </div>
  )
}
