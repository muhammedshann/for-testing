import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Jelly from './Jelly'

gsap.registerPlugin(ScrollTrigger)

// Full-bleed cheesy-burger image, framed by jelly waves top and bottom, with a
// slow parallax scale so the photo drifts as it scrolls past.
export default function CheesyBand() {
  const img = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        img.current,
        { scale: 1.15, yPercent: -6 },
        {
          scale: 1,
          yPercent: 6,
          ease: 'none',
          scrollTrigger: { trigger: img.current, start: 'top bottom', end: 'bottom top', scrub: true },
        }
      )
    })
    return () => ctx.revert()
  }, [])

  return (
    <div className="h-[120vh] max-md:h-[70vh] w-full relative overflow-hidden">
      <Jelly fill="#f91814" />
      <Jelly fill="#f5e3cd" flip className="max-md:!bottom-[-7vw]" />
      <img
        ref={img}
        src="/img/cheesyBurger.webp"
        alt="CRAV Signature Cheesy Burger with dripping cheese"
        className="h-full w-full object-cover"
      />
    </div>
  )
}
