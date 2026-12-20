import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useMotionValue, useTransform } from 'motion/react'
import { messageTransition } from '../animations/hero'

const { intervalMs, distance, halfDuration } = messageTransition

export function useHeadlineRotation(count: number, reducedMotion: boolean, paused: boolean) {
  const ref = useRef<HTMLDivElement>(null)
  const visible = useInView(ref)
  const [index, setIndex] = useState(0)

  // Both pieces of text follow the same motion value and swap while invisible.
  const y = useMotionValue(0)
  const opacity = useTransform(y, [-distance, 0, distance], [0, 1, 0])

  useEffect(() => {
    if (reducedMotion || paused || !visible) return

    let timer: number
    function advance() {
      animate(y, -distance, {
        duration: halfDuration,
        ease: 'easeIn',
        onComplete() {
          setIndex((current) => (current + 1) % count)
          y.jump(distance)
          animate(y, 0, { duration: halfDuration, ease: 'easeOut' })
        },
      })
    }

    function stop() {
      window.clearInterval(timer)
      y.jump(0)
    }

    function updatePlayback() {
      stop()
      if (!document.hidden) timer = window.setInterval(advance, intervalMs)
    }

    updatePlayback()
    document.addEventListener('visibilitychange', updatePlayback)
    return () => {
      stop()
      document.removeEventListener('visibilitychange', updatePlayback)
    }
  }, [reducedMotion, paused, visible, count, y])

  return { ref, index: reducedMotion ? 0 : index, style: { y, opacity } }
}
