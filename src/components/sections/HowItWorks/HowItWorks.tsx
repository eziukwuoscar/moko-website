import { ArrowRight, Pause, Play, RotateCcw } from 'lucide-react'
import { useInView } from 'motion/react'
import { useEffect, useReducer, useRef } from 'react'
import { Container } from '../../ui/Container'
import { MokoShield } from '../../ui/MokoShield'
import { EnvironmentGraph } from './EnvironmentGraph'
import { lastStep, playback, stepDuration, steps } from './walkthrough'
import styles from './HowItWorks.module.css'

const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
const stepNumber = (index: number) => String(index + 1).padStart(2, '0')

function useWalkthrough() {
  const panel = useRef<HTMLElement>(null)
  const visible = useInView(panel, { amount: 0.2 })
  const [{ index, playing }, dispatch] = useReducer(playback, {
    index: 0,
    playing: !motionPreference.matches,
  })

  useEffect(() => {
    function pauseIfReduced() {
      if (motionPreference.matches) dispatch({ type: 'pause' })
    }
    motionPreference.addEventListener('change', pauseIfReduced)
    return () => motionPreference.removeEventListener('change', pauseIfReduced)
  }, [])

  useEffect(() => {
    if (!visible || !playing) return
    let timer: number
    function schedule() {
      window.clearTimeout(timer)
      if (!document.hidden)
        timer = window.setTimeout(() => dispatch({ type: 'tick' }), stepDuration)
    }
    schedule()
    document.addEventListener('visibilitychange', schedule)
    return () => {
      window.clearTimeout(timer)
      document.removeEventListener('visibilitychange', schedule)
    }
  }, [index, playing, visible])

  return { panel, visible, index, playing, dispatch }
}

function StepText({
  step,
  descriptionId,
}: {
  step: (typeof steps)[number]
  descriptionId?: string
}) {
  return (
    <span className="block">
      <span className="block font-display text-xl font-semibold tracking-tight xl:text-2xl">
        {step.title}
      </span>
      <span id={descriptionId} className="mt-2 block text-base leading-relaxed">
        {step.description}
      </span>
    </span>
  )
}

function Finding({ index }: { index: number }) {
  return (
    <div className={styles.finding} aria-live="polite" aria-atomic="true">
      {steps.map((step, i) => (
        <div
          key={step.title}
          className="col-start-1 row-start-1 aria-hidden:invisible"
          aria-hidden={index !== i}
        >
          <h3 className={i >= 2 ? styles.alert : undefined}>{step.result}</h3>
          {'actions' in step ? (
            <ol className="list-decimal pl-5">
              {step.actions.map((action) => (
                <li key={action}>{action}</li>
              ))}
            </ol>
          ) : (
            <p>{step.detail}</p>
          )}
        </div>
      ))}
    </div>
  )
}

export function HowItWorks() {
  const { panel, visible, index, playing, dispatch } = useWalkthrough()
  const end = index === lastStep
  const PlaybackIcon = end ? RotateCcw : playing ? Pause : Play

  return (
    <section id="how-it-works" aria-labelledby="walkthrough-heading" className={styles.section}>
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold tracking-widest text-primary uppercase">
            How it works
          </p>
          <h2 id="walkthrough-heading" className={styles.headline}>
            Proactive security that evolves with your stack
          </h2>
          <p className={`mx-auto max-w-xl text-balance sm:text-lg ${styles.summary}`}>
            Follow a single change in production from the first sign of exposure to a clear plan for
            your team.
          </p>
        </div>
        <div className="mt-10 grid items-stretch gap-5 md:mt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.16fr)] lg:gap-[5%]">
          <div>
            <div role="group" aria-label="Walkthrough steps" className={styles.steps}>
              {steps.map((step, i) => (
                <button
                  key={step.title}
                  type="button"
                  aria-label={stepNumber(i) + ' ' + step.title}
                  aria-describedby={`walkthrough-description-${i}`}
                  aria-current={index === i ? 'step' : undefined}
                  onClick={() => dispatch({ type: 'select', index: i })}
                >
                  <span className={styles.marker}>{stepNumber(i)}</span>
                  <span className="hidden lg:block">
                    <StepText step={step} descriptionId={`walkthrough-description-${i}`} />
                  </span>
                </button>
              ))}
            </div>
            <div className="mt-5 grid text-center text-balance lg:hidden">
              {steps.map((step, i) => (
                <div
                  key={step.title}
                  className="col-start-1 row-start-1 aria-hidden:invisible"
                  aria-hidden={index !== i}
                >
                  <StepText step={step} />
                </div>
              ))}
            </div>
          </div>
          <article
            ref={panel}
            className={styles.panel}
            aria-label="Illustrative product demo"
            data-visible={visible}
          >
            <div className={styles.panelTop}>
              <div>
                <p className="text-xs font-medium tracking-widest text-gray-light uppercase">
                  Production example
                </p>
                <p className="mt-1 flex items-center gap-2 text-sm font-medium">
                  <MokoShield className="w-4" /> Moko · Read-only
                </p>
              </div>
              <span className={styles.number} aria-hidden="true">
                {stepNumber(index)}
              </span>
            </div>
            <div className={styles.stage}>
              <EnvironmentGraph index={index} />
              <Finding index={index} />
            </div>
            <div className={styles.controls}>
              <button type="button" onClick={() => dispatch({ type: 'toggle' })}>
                <PlaybackIcon aria-hidden="true" size={16} />
                {end ? 'Replay' : playing ? 'Pause' : 'Play'}
              </button>
              <button type="button" onClick={() => dispatch({ type: 'next' })}>
                {end ? 'Start over' : 'Next step'}
                {end ? (
                  <RotateCcw aria-hidden="true" size={16} />
                ) : (
                  <ArrowRight aria-hidden="true" size={16} />
                )}
              </button>
            </div>
          </article>
        </div>
      </Container>
    </section>
  )
}
