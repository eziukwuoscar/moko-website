import { MokoShield } from '../../ui/MokoShield'
import { hero } from './hero.config'

export function HeroBadge() {
  return (
    <p className="mb-5 flex items-center justify-center gap-2.5 text-sm font-medium tracking-wide sm:mb-6 sm:text-base">
      <MokoShield className="w-7 shrink-0 sm:w-8" />
      {hero.badge}
    </p>
  )
}
