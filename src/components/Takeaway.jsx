import { useEffect, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MotionPathPlugin } from 'gsap/MotionPathPlugin'
import { InertiaPlugin } from 'gsap/InertiaPlugin'
import Jelly from './Jelly'
import PopText from './PopText'
import FadeText from './FadeText'

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin, InertiaPlugin)

// Exact flight path from the original site.
const FLIGHT_PATH =
  'M500 -139C557 -139 1550.43 364.378 1610.6 653.93C1745.6 1303.59 -160.566 551.165 -11.7069 1197.36C117.259 1757.21 1470.1 925.826 1474.12 1502.33C1478.15 2080.14 63.7084 1375.34 -11.707 1896.78C-107.419 2558.55 1928.5 2042.5 1928.5 2042.5'

// city cards, positions + reveal thresholds copied 1:1 from the original.
const CITIES = [
  { country: 'BERLIN', img: '/img/berlin.webp', alt: 'CRAV Burger takeaway packaging in Berlin', container: 'right-[5vw] top-[50vw] items-end', note: 'rotate-7 text-right' },
  { country: 'LONDON', img: '/img/london.webp', alt: 'CRAV Burger takeaway packaging in London', container: 'left-[35vw] top-[64vw] items-start', note: '-rotate-7 text-left' },
  { country: 'NEW YORK', img: '/img/newyork.webp', alt: 'CRAV Burger takeaway packaging in New York', container: 'right-[20vw] top-[80vw] items-end', note: 'rotate-12 text-right' },
  { country: 'SYDNEY', img: '/img/sydney.webp', alt: 'CRAV Burger takeaway packaging in Sydney', container: 'left-[15vw] top-[105vw] items-start', note: '-rotate-12 text-left' },
  { country: 'TOKYO', img: '/img/tokyo.webp', alt: 'CRAV Burger takeaway packaging in Tokyo', container: 'right-[14vw] top-[130vw] items-end', note: 'rotate-6 text-right' },
]
const THRESHOLDS = [0.14, 0.28, 0.5, 0.68, 0.91]

export default function Takeaway() {
  const root = useRef(null)
  const plane = useRef(null)
  const pathRef = useRef(null)
  const cityRefs = useRef([])

  // city cards get an inertia "throw" tied to mouse velocity (original behavior)
  useEffect(() => {
    const cleanups = []
    cityRefs.current.filter(Boolean).forEach((t) => {
      let lx = 0
      let ly = 0
      let vx = 0
      let vy = 0
      const baseRot = parseFloat(gsap.getProperty(t, 'rotation')) || 0
      const onMove = (e) => {
        vx = e.clientX - lx
        vy = e.clientY - ly
        lx = e.clientX
        ly = e.clientY
      }
      const onEnter = (e) => {
        vx = 0
        vy = 0
        lx = e.clientX
        ly = e.clientY
      }
      const onLeave = () => {
        gsap.to(t, {
          inertia: {
            x: { velocity: 25 * vx, end: 0 },
            y: { velocity: 25 * vy, end: 0 },
            rotation: { velocity: 1.5 * vx, end: baseRot },
            resistance: 170,
          },
          force3D: true,
        })
      }
      t.addEventListener('mousemove', onMove)
      t.addEventListener('mouseenter', onEnter)
      t.addEventListener('mouseleave', onLeave)
      cleanups.push(() => {
        t.removeEventListener('mousemove', onMove)
        t.removeEventListener('mouseenter', onEnter)
        t.removeEventListener('mouseleave', onLeave)
      })
    })
    return () => cleanups.forEach((fn) => fn())
  }, [])

  useLayoutEffect(() => {
    const section = root.current
    const planeEl = plane.current
    const pathEl = pathRef.current
    if (!section) return

    const ctx = gsap.context(() => {
      // shared scrollTrigger config — verbatim from the original site
      const cfg = { trigger: section, start: '-10% top', end: '75%', scrub: 1, invalidateOnRefresh: true }

      // city cards pop in / out as the scroll progress crosses each threshold
      const cards = cityRefs.current.filter(Boolean)
      cards.forEach((el) => gsap.set(el, { opacity: 0, scale: 0.8, rotate: 0 }))
      const shown = Array(cards.length).fill(false)
      ScrollTrigger.create({
        ...cfg,
        markers: false,
        onUpdate: (self) => {
          const p = self.progress
          THRESHOLDS.forEach((th, i) => {
            const el = cards[i]
            if (!el) return
            if (p >= th && !shown[i]) {
              gsap.fromTo(
                el,
                { opacity: 0, scale: 0.8, rotate: -15 + 30 * Math.random() },
                { opacity: 1, scale: 1.08, rotate: 5 - 10 * Math.random(), duration: 0.45, ease: 'back.out(2.2)', overwrite: 'auto', force3D: true }
              )
              shown[i] = true
            } else if (p < th && shown[i]) {
              gsap.to(el, { opacity: 0, scale: 0.8, rotate: -15 + 30 * Math.random(), duration: 0.28, ease: 'back.in(1.2)', overwrite: 'auto', force3D: true })
              shown[i] = false
            }
          })
        },
      })

      // the plane flies along the path — exact original setup
      if (planeEl && pathEl) {
        gsap.set(planeEl, { xPercent: -50, yPercent: -50 })
        gsap.to(planeEl, {
          motionPath: { path: pathEl, align: pathEl, alignOrigin: [0.5, 0.5], autoRotate: -90 },
          ease: 'none',
          force3D: true,
          scrollTrigger: { ...cfg },
        })
      }

      const t = setTimeout(() => ScrollTrigger.refresh(), 1000)
      const onLoad = () => ScrollTrigger.refresh()
      window.addEventListener('load', onLoad, { once: true })
      return () => {
        clearTimeout(t)
        window.removeEventListener('load', onLoad)
      }
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section id="map-desktop" ref={root} className="h-fit overflow-hidden w-full bg-mustard relative">
      <Jelly fill="#F5E3CD" />

      {/* plane (rides the path; sits behind the city cards, like the original) */}
      <div
        className="pointer-events-none absolute left-0 top-0 w-[15vw]"
        ref={plane}
        style={{ zIndex: 2, backfaceVisibility: 'hidden', transform: 'translate3d(0,0,0)' }}
      >
        <img src="/img/plane.png" alt="Plane" draggable="false" className="h-full w-full object-contain" />
      </div>

      <div className="relative self h-[163vw] w-full">
        <div className="absolute top-0 left-0 h-full w-full">
          <svg className="h-full w-full object-cover" width="1728" height="2176" viewBox="0 0 1728 2176" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path
              ref={pathRef}
              d={FLIGHT_PATH}
              stroke="#F4A804"
              strokeOpacity="0.5"
              strokeWidth="10"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="42 42"
            />
          </svg>
        </div>

        <div className="space-y-[2vw] mt-[20vw] relative z-10">
          <p className="text-mustard-dark -rotate-7 ml-[1vw] -translate-y-[6vw] uppercase text-stroke-180 text-[2.8vw] font-modak leading-[.9]!">
            take away
          </p>
          <PopText
            as="h2"
            text="QUALITY THAT TRAVELS WITH YOU"
            className="text-white text-stroke-180-mustard heading300 w-[80vw] leading-[.85]"
          />
          <p className="text40 w-[30vw] ml-[1vw] text-black font-mouse-memoirs leading-[1.1]">
            <FadeText>
              Freshly packed smash burgers, ready to go wherever you crave. From our flat-top to any
              corner of the globe, we ensure every layer stays hot and juicy.
            </FadeText>
          </p>
        </div>

        {CITIES.map((c, i) => (
          <div
            key={c.country}
            ref={(el) => (cityRefs.current[i] = el)}
            className={`absolute space-y-[1.5vw] z-200 flex flex-col ${c.container}`}
            style={{ cursor: 'pointer', willChange: 'transform' }}
          >
            <p className={`text-red ${c.note} uppercase text-stroke-small text40 font-modak leading-[.9]!`}>{c.country}˝</p>
            <div className="w-[14vw] rounded-[1vw] overflow-hidden h-[17vw]">
              <img src={c.img} alt={c.alt} draggable="false" className="h-full w-full object-cover" />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
