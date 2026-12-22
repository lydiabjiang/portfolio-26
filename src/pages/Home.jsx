import { useEffect } from 'react'
import Hero from '../components/Hero'
import Principles from '../components/Principles'
import Prototypes from '../components/Prototypes'
import Work from '../components/Work'
import { site } from '../content'

export default function Home() {
  useEffect(() => {
    document.title = `${site.name} — ${site.role}`
  }, [])

  return (
    <main>
      <Hero />
      <Work />
      <Principles />
      <Prototypes />
    </main>
  )
}
