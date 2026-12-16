import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import Work from '@/components/Work'
import { About, Education, Journey, Learning } from '@/components/Sections'
import { Contact, Footer } from '@/components/Contact'
import { useReveal } from '@/hooks'

export default function App() {
  useReveal()

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Learning />
        <Work />
        <Journey />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
