import { MokoShield } from '../../ui/MokoShield'
import { hero } from './hero.config'

export function DashboardPreview() {
  return (
    <div className="relative grid aspect-[16/10] place-items-center overflow-hidden rounded-preview border border-secondary bg-secondary bg-preview text-light shadow-preview">
      <svg
        viewBox="-400 -250 800 500"
        preserveAspectRatio="none"
        className="absolute size-full min-w-[32rem] stroke-light/15 md:min-w-[40rem]"
        fill="none"
        aria-hidden="true"
      >
        {Array.from({ length: 26 }, (_, index) => (
          <path
            key={index}
            d="M0-156 142-108V-18C142 62 88 123 0 166-88 123-142 62-142-18V-108Z"
            transform={`scale(${1.25 + index * 0.085})`}
            vectorEffect="non-scaling-stroke"
            strokeWidth="0.8"
          />
        ))}
      </svg>
      <div className="flex flex-col items-center gap-3 text-sm font-medium md:gap-5 md:text-lg">
        <MokoShield className="w-11 md:w-18" />
        {hero.preview}
      </div>
    </div>
  )
}
