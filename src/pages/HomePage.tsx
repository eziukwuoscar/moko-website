import { useEffect } from 'react'
import { Header } from '../components/layout/Header'
import { Companies } from '../components/sections/Companies/Companies'
import { FAQ } from '../components/sections/FAQ/FAQ'
import { Hero } from '../components/sections/Hero/Hero'
import { HowItWorks } from '../components/sections/HowItWorks/HowItWorks'

export function HomePage() {
  useEffect(() => {
    // On a direct visit the browser can resolve the fragment before React mounts.
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-20 focus:bg-light focus:p-3"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Companies />
        <HowItWorks />
        <FAQ />
      </main>
    </>
  )
}
