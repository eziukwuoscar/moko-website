import { Pause, Play } from 'lucide-react'
import { useState } from 'react'
import { Container } from '../../ui/Container'
import { groupCompanies, type Company } from './groupCompanies'
import { companies } from './companies.config'
import styles from './Companies.module.css'

type LogoGroupProps = {
  heading: string
  logos: Company[]
  onFailure: (asset: string) => void
}

function LogoGroup({ heading, logos, onFailure }: LogoGroupProps) {
  const [paused, setPaused] = useState(false)
  if (!logos.length) return null

  const moving = logos.length > 1
  const personal = logos.every(
    (logo) => logo.relationship === 'developer_employer' && logo.personalCapacity,
  )
  const items = logos.map(({ name, asset, paddedArtwork }) => (
    <li key={name} className="grid h-28 w-52 shrink-0 place-items-center lg:w-64">
      <img
        src={asset}
        alt={name}
        className={paddedArtwork ? 'h-17 w-40 object-contain' : 'h-9 w-32 object-contain'}
        onError={() => onFailure(asset)}
      />
    </li>
  ))
  const Icon = paused ? Play : Pause

  return (
    <div>
      <h2 className="text-balance font-display text-lg font-medium tracking-tight sm:text-xl">
        {heading}
      </h2>
      {personal && (
        <p className="mt-1 text-sm text-gray-light">
          Developers participated in a personal capacity.
        </p>
      )}
      <div className={moving ? styles.window : undefined} data-paused={paused || undefined}>
        <div className={styles.track}>
          <ul className={styles.group} role="list">
            {items}
          </ul>
          {moving && (
            <ul className={styles.group} aria-hidden="true">
              {items}
            </ul>
          )}
        </div>
      </div>
      {moving && (
        <button
          type="button"
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-gray/60 px-4 text-sm font-medium hover:bg-white/10 focus-visible:outline-white motion-reduce:hidden"
          onClick={() => setPaused(!paused)}
        >
          <Icon size={14} aria-hidden="true" />
          {paused ? 'Resume' : 'Pause'} animation
          <span className="sr-only"> — {heading}</span>
        </button>
      )}
    </div>
  )
}

export function Companies() {
  const [failed, setFailed] = useState<string[]>([])
  const { partners, employers } = groupCompanies(companies, failed)
  if (!partners.length && !employers.length) return null

  function exclude(asset: string) {
    setFailed((current) => (current.includes(asset) ? current : [...current, asset]))
  }

  return (
    <section className="bg-black py-10 text-center text-white md:py-14">
      <Container>
        <div className="space-y-12">
          <LogoGroup heading="Our design partners" logos={partners} onFailure={exclude} />
          <LogoGroup
            heading="Built with feedback from developers at"
            logos={employers}
            onFailure={exclude}
          />
        </div>
      </Container>
    </section>
  )
}
