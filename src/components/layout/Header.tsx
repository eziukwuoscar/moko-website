import { Menu, X } from 'lucide-react'
import { useRef, useState } from 'react'
import { Container } from '../ui/Container'
import { DemoLink } from '../ui/DemoLink'
import { Wordmark } from './Wordmark'

const links = [
  { label: 'Product', href: '#features' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'FAQ', href: '#faq' },
]

export function Header() {
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const Icon = open ? X : Menu

  return (
    <header
      className="@container sticky top-0 z-10 max-h-dvh overflow-y-auto border-b border-header-divider bg-hero-start text-white [&_:focus-visible]:outline-white"
      onKeyDown={(event) => {
        if (open && event.key === 'Escape') {
          setOpen(false)
          toggle.current?.focus()
        }
      }}
    >
      <Container>
        <div className="grid grid-cols-[1fr_auto_auto] @max-[19rem]:grid-cols-[1fr_auto] items-center gap-2 py-4 [reading-flow:grid-rows] md:min-h-header-desktop md:grid-cols-[1fr_auto_1fr] md:gap-x-8 lg:gap-x-10">
          <Wordmark />
          <button
            type="button"
            ref={toggle}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="primary-navigation"
            onClick={() => setOpen(!open)}
            className="col-start-3 row-start-1 grid @max-[19rem]:col-start-2 size-11 place-items-center rounded-control hover:bg-white/10 md:hidden"
          >
            <Icon aria-hidden="true" />
          </button>
          <nav
            id="primary-navigation"
            aria-label="Primary"
            className={`${open ? 'flex' : 'hidden'} col-span-full row-start-2 @max-[19rem]:row-start-3 flex-col pt-2 md:col-span-1 md:col-start-2 md:row-start-1 md:flex md:flex-row md:gap-8 md:pt-0 lg:gap-10`}
          >
            {links.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className="inline-flex min-h-11 items-center font-medium underline-offset-4 hover:underline"
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="col-start-2 row-start-1 justify-self-end @max-[19rem]:col-span-full @max-[19rem]:row-start-2 @max-[19rem]:justify-self-center md:col-start-3">
            <DemoLink compact />
          </div>
        </div>
      </Container>
    </header>
  )
}
