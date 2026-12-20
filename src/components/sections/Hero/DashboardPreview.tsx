import { MokoShield } from '../../ui/MokoShield'
import { hero } from './hero.config'

export function DashboardPreview() {
  return (
    <figure className="mt-intro rounded-preview border border-light/60 bg-light/25 p-1.5 shadow-preview sm:p-2.5">
      <div className="overflow-hidden rounded-[calc(var(--radius-preview)-0.5rem)]">
        <div
          aria-hidden="true"
          className="flex h-8 items-center gap-1.5 bg-light px-4 sm:h-11 sm:gap-2 sm:px-5"
        >
          <span className="size-2 rounded-full bg-gray sm:size-2.5" />
          <span className="size-2 rounded-full bg-gray sm:size-2.5" />
          <span className="size-2 rounded-full bg-gray sm:size-2.5" />
        </div>
        <div className="relative grid h-preview-panel place-items-center overflow-hidden bg-secondary bg-preview text-light">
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
      </div>
    </figure>
  )
}
