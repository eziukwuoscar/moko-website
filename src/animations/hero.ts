import { useSyncExternalStore } from 'react'

const preference = window.matchMedia('(prefers-reduced-motion: reduce)')

function subscribe(onChange: () => void) {
  preference.addEventListener('change', onChange)
  return () => preference.removeEventListener('change', onChange)
}

export function useReducedMotion() {
  return useSyncExternalStore(subscribe, () => preference.matches)
}

export const messageTransition = {
  intervalMs: 4000,
  distance: 8,
  halfDuration: 0.15,
} as const

const entrance = {
  heading: { delay: 0, duration: 0.4 },
  action: { delay: 0.2, duration: 0.4 },
  preview: { delay: 0.3, duration: 0.7 },
}

export function heroEntrance(reduced: boolean) {
  return (part: keyof typeof entrance) => ({
    initial: reduced ? (false as const) : { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    transition: reduced ? { duration: 0 } : { ...entrance[part], ease: 'easeOut' as const },
  })
}
