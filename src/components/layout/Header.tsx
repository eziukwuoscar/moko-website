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
      className="sticky top-0 z-10 max-h-dvh overflow-y-auto bg-light shadow-header"
      onKeyDown={(event) => {
        if (open && event.key === 'Escape') {
          setOpen(false)
          toggle.current?.focus()
        }
      }}
    >
      <Container>
        <div className="grid grid-cols-[1fr_auto_auto] items-center gap-2 py-4 [reading-flow:grid-rows] md:min-h-header-desktop md:gap-x-8 lg:gap-x-10">
          <Wordmark />
          <button
            type="button"
            ref={toggle}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="primary-navigation"
            onClick={() => setOpen(!open)}
            className="col-start-3 row-start-1 grid size-11 place-items-center rounded-control hover:bg-gray-light md:hidden"
          >
            <Icon aria-hidden="true" />
          </button>
          <nav
            id="primary-navigation"
            aria-label="Primary"
            className={`${open ? 'flex' : 'hidden'} col-span-full row-start-2 flex-col border-b border-gray-light pb-2 md:col-span-1 md:col-start-2 md:row-start-1 md:flex md:flex-row md:gap-8 md:border-0 md:pb-0 lg:gap-10`}
          >
            {links.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className="inline-flex min-h-11 items-center font-medium transition-[color] hover:text-primary"
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="col-start-2 row-start-1 justify-self-end md:col-start-3">
            <DemoLink compact />
          </div>
        </div>
      </Container>
    </header>
  )
}
