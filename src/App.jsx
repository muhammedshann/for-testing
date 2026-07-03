import { useEffect, useState } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import StickerDefs from './components/StickerDefs'
import Preloader from './components/Preloader'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import CheesyBand from './components/CheesyBand'
import Menu from './components/Menu'
import WorldMap from './components/WorldMap'
import Ingredients from './components/Ingredients'
import Takeaway from './components/Takeaway'
import CTA from './components/CTA'
import LocationMap from './components/LocationMap'
import Footer from './components/Footer'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    // Verification escape hatch: ?nosmooth disables Lenis so headless
    // screenshots reflect native scroll position.
    const noSmooth =
      typeof window !== 'undefined' && window.location.search.includes('nosmooth')
    if (noSmooth) {
      if (ready) requestAnimationFrame(() => ScrollTrigger.refresh())
      const onScroll = () => ScrollTrigger.update()
      window.addEventListener('scroll', onScroll)
      return () => window.removeEventListener('scroll', onScroll)
    }

    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true })
    if (typeof window !== 'undefined') window.__lenis = lenis
    lenis.on('scroll', ScrollTrigger.update)
    const raf = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    if (ready) {
      lenis.start()
      requestAnimationFrame(() => ScrollTrigger.refresh())
    } else {
      lenis.stop()
    }

    return () => {
      gsap.ticker.remove(raf)
      lenis.destroy()
    }
  }, [ready])

  return (
    <div className="relative w-full min-h-screen flex flex-col bg-beige">
      <StickerDefs />
      <Preloader onDone={() => setReady(true)} />
      <Navbar />

      <main>
        <Hero ready={ready} />
        <About />
        <Experience />
        <CheesyBand />
        <Menu />
        <WorldMap />
        <Ingredients />
        <Takeaway />
        <CTA />
        <LocationMap />
      </main>

      <Footer />
    </div>
  )
}
