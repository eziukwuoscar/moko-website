import { hero } from './hero.config'

export function HeroBadge() {
  return (
    <p className="mx-auto mb-6 w-fit rounded-lg border border-gray/75 px-3 py-2 text-center text-xs font-medium tracking-wider uppercase sm:px-4 sm:text-sm lg:mb-10">
      {hero.badge}
    </p>
  )
}
