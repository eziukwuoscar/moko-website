import { ArrowUpRight } from 'lucide-react'

export function DemoLink({ compact = false }: { compact?: boolean }) {
  const size = compact
    ? 'inline-flex min-h-11 items-center justify-center gap-2 rounded-control border border-current px-3 text-sm font-medium transition-colors hover:bg-white/10 md:px-5 md:text-base'
    : 'demo-action min-h-13 px-6 text-base'

  return (
    <a href="/book-demo" className={`group ${size}`}>
      Book a demo
      <ArrowUpRight
        aria-hidden="true"
        size={18}
        className="transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
      />
    </a>
  )
}
