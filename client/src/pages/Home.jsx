import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Hero from '../sections/Hero'
import MacbookScroll from '../sections/MacbookScroll'
import Services from '../sections/Services'
import Business from '../sections/Business'
import Process from '../sections/Process'
import Stats from '../sections/Stats'
import Cases from '../sections/Cases'
import TechStack from '../sections/TechStack'
import ROICalculator from '../sections/ROICalculator'
import FAQ from '../sections/FAQ'
import Contact from '../sections/Contact'

export default function Home() {
  const { hash } = useLocation()

  // Links like /#cases from other pages land here; scroll to the section.
  useEffect(() => {
    if (!hash) return
    const el = document.querySelector(hash)
    if (el) el.scrollIntoView()
  }, [hash])

  return (
    <main style={{ minHeight: '100vh' }}>
      <Hero />
      <MacbookScroll />
      <Services />
      <Business />
      <Process />
      <Stats />
      <Cases />
      <TechStack />
      <ROICalculator />
      <FAQ />
      <Contact />
    </main>
  )
}
