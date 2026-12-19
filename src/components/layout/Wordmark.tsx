import { Link } from 'react-router'

export function Wordmark() {
  return (
    <Link
      to="/"
      aria-label="Moko home"
      className="inline-flex min-h-11 items-center justify-self-start font-display text-3xl font-bold tracking-[-0.065em] text-primary"
    >
      Moko
    </Link>
  )
}
