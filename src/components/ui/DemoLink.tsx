import { ArrowUpRight } from 'lucide-react'

export function DemoLink({ compact = false }: { compact?: boolean }) {
  const size = compact
    ? 'min-h-11 px-4 text-sm md:px-5 md:text-base'
    : 'min-h-13 px-6 text-base'

  return (
    <a href="/book-demo" className={`group demo-action ${size}`}>
      Book a demo
      <ArrowUpRight
        aria-hidden="true"
        size={18}
        className="transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
      />
    </a>
  )
}
