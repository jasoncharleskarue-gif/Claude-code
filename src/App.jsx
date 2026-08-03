import { useEffect, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import { useSmoothScroll } from './hooks/useSmoothScroll'
import Cursor from './components/Cursor'
import CheckoutBanner from './components/CheckoutBanner'
import Nav from './components/Nav'
import Hero from './components/Hero'
import PriceBand from './components/PriceBand'
import Services from './components/Services'
import Showreel from './components/Showreel'
import Portfolio from './components/Portfolio'
import Stats from './components/Stats'
import Process from './components/Process'
import Pricing from './components/Pricing'
import Booking from './components/Booking'
import Footer from './components/Footer'
import { ASSETS } from './data/assets'

gsap.registerPlugin(ScrollTrigger)

/** Loading mark — holds until the showreel has enough buffered to open clean. */
function Loader({ done }) {
  return (
    <div
      className={`fixed inset-0 z-[200] flex items-center justify-center bg-paper transition-opacity duration-500 ${
        done ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
      aria-hidden={done}
    >
      <div className="flex flex-col items-center gap-6">
        <img src={ASSETS.logoMark} alt="" className="h-10 w-10 animate-pulse object-contain" />
        <span className="font-mono text-[10px] uppercase tracking-wider2 text-ink-dim">
          Loading
        </span>
      </div>
    </div>
  )
}

export default function App() {
  useSmoothScroll()
  const [ready, setReady] = useState(false)

  useEffect(() => {
    // Don't hold the page hostage to the network — show it either way.
    const t = setTimeout(() => setReady(true), 1400)
    const onLoad = () => setReady(true)
    window.addEventListener('load', onLoad)
    return () => {
      clearTimeout(t)
      window.removeEventListener('load', onLoad)
    }
  }, [])

  // Late-loading media (posters, plates) changes page height; ScrollTrigger
  // needs to remeasure or the pinned showreel starts at the wrong offset.
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    const t = setTimeout(refresh, 1200)
    return () => {
      window.removeEventListener('load', refresh)
      clearTimeout(t)
    }
  }, [])

  return (
    <>
      <Loader done={ready} />
      <Cursor />
      <Nav />
      <CheckoutBanner />
      <main>
        <Hero />
        <PriceBand />
        <Services />
        <Showreel />
        <Portfolio />
        <Stats />
        <Process />
        <Pricing />
        <Booking />
      </main>
      <Footer />
    </>
  )
}
