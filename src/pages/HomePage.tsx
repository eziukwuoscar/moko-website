import { Companies } from '../components/sections/Companies/Companies'
import { Hero } from '../components/sections/Hero/Hero'
import { Header } from '../components/layout/Header'

export function HomePage() {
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
      </main>
    </>
  )
}
