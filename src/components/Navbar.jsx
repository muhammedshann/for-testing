import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import useMagnetic from '../hooks/useMagnetic'

gsap.registerPlugin(ScrollTrigger)

const LINKS = [
  { label: 'Home', href: '#hero' },
  { label: 'Menu', href: '#menu' },
  { label: 'World Map', href: '#world-map' },
  { label: 'Locations', href: '#location' },
  { label: 'Contact', href: '#footer' },
]

// Slide-up hover label (the original wraps every interactive word in a masked
// double-stack so the text rolls on hover).
function Roll({ children }) {
  return (
    <span className="overflow-hidden relative inline-block group">
      <span className="block group-hover:-translate-y-full translate-y-0 transition-all duration-300">
        {children}
      </span>
      <span
        className="block absolute inset-0 w-full h-full group-hover:translate-y-0 translate-y-full transition-all duration-300"
        aria-hidden="true"
      >
        {children}
      </span>
    </span>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const menu = useRef(null)
  const nav = useRef(null)
  const burgersPill = useMagnetic({ strength: 0.5 })
  const menuBtn = useMagnetic({ strength: 0.5 })

  useEffect(() => {
    if (!menu.current) return
    gsap.to(menu.current, {
      opacity: open ? 1 : 0,
      scale: open ? 1 : 0.3,
      duration: 0.4,
      ease: open ? 'back.out(1.7)' : 'power3.in',
      pointerEvents: open ? 'auto' : 'none',
    })
  }, [open])

  // Entrance: the bar drops in once on load, ahead of the preloader lifting.
  useEffect(() => {
    gsap.fromTo(
      nav.current,
      { yPercent: -120, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 0.8, delay: 0.4, ease: 'power3.out' }
    )
  }, [])

  // Scroll behavior: hide going down past the hero, reveal going up, and pick
  // up a condensed/blurred pill background once scrolled off the top.
  useEffect(() => {
    const el = nav.current
    if (!el) return
    let hidden = false
    let condensed = false

    const st = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        const y = self.scroll()
        const shouldCondense = y > 80
        if (shouldCondense !== condensed) {
          condensed = shouldCondense
          gsap.to(el, {
            backgroundColor: condensed ? 'rgba(245,227,205,0.7)' : 'rgba(245,227,205,0)',
            backdropFilter: condensed ? 'blur(10px)' : 'blur(0px)',
            boxShadow: condensed ? '0 .4vw 1.4vw rgba(27,27,27,.12)' : '0 0 0 rgba(0,0,0,0)',
            duration: 0.4,
            ease: 'power2.out',
          })
        }

        const goingDown = self.direction === 1
        const shouldHide = goingDown && y > 220
        if (shouldHide !== hidden) {
          hidden = shouldHide
          gsap.to(el, {
            yPercent: hidden ? -130 : 0,
            duration: 0.45,
            ease: hidden ? 'power2.in' : 'power3.out',
          })
        }
      },
    })
    return () => st.kill()
  }, [])

  return (
    <nav
      ref={nav}
      style={{ opacity: 0 }}
      className="fixed top-0 left-0 w-full z-999 flex items-center justify-between px-[2.5vw] max-md:px-[4vw] py-[1vw] max-md:py-[4vw]"
    >
      <a
        className="font-modak hover:scale-105 transition-all duration-300 text-red text-stroke-small text-[2.4vw] max-md:text-[7vw] leading-none whitespace-nowrap"
        href="#hero"
      >
        Burger Point
      </a>

      <div className="flex items-center gap-[1vw] max-md:gap-[3vw]">
        <a
          ref={burgersPill}
          className="font-mouse-memoirs transition-colors duration-300 flex items-center justify-center text-[1.3vw] max-md:text-[4vw] uppercase tracking-wide text-beige bg-red px-[1.6vw] py-[.5vw] max-md:px-[5vw] max-md:py-[1.8vw] group rounded-full hover:bg-black"
          href="#menu"
        >
          <Roll>Burgers</Roll>
        </a>

        <div className="relative">
          <button
            ref={menuBtn}
            onClick={() => setOpen((v) => !v)}
            className="flex items-center gap-[.6vw] max-md:gap-[2vw] px-[1.4vw] py-[.5vw] max-md:px-[4vw] group max-md:py-[1.8vw] rounded-full cursor-pointer transition-colors duration-400 border-[.15vw] max-md:border-[.4vw] bg-transparent border-black/20 hover:border-black"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            <span className="font-mouse-memoirs flex items-center justify-center uppercase text-[1.3vw] max-md:text-[4vw] tracking-wide transition-colors duration-300 text-black">
              <Roll>Menu</Roll>
            </span>
            <span
              className="relative shrink-0 w-[1.2vw] h-[1.2vw] max-md:w-[3.5vw] max-md:h-[3.5vw]"
              aria-hidden="true"
            >
              <span className="bg-black absolute left-0 top-0 block w-full h-[.15vw] max-md:h-[.5vw] rounded-full" />
              <span className="bg-black absolute left-0 top-1/2 block w-[70%] h-[.15vw] max-md:h-[.5vw] rounded-full -translate-y-1/2" />
              <span className="bg-black absolute left-0 bottom-0 block w-full h-[.15vw] max-md:h-[.5vw] rounded-full" />
            </span>
          </button>

          <div
            ref={menu}
            role="menu"
            className="absolute top-[calc(100%+1vw)] right-0 w-[18vw] max-md:w-[91vw] bg-red rounded-[1.2vw] max-md:rounded-[4vw] p-[2vw] max-md:mt-[5vw] max-md:p-[6vw] shadow-[0_1vw_3vw_rgba(27,27,27,.25)]"
            style={{ opacity: 0, scale: 0.3, transformOrigin: 'top right', pointerEvents: 'none' }}
          >
            <div className="flex flex-col gap-[.6vw] max-md:gap-[2vw]">
              {LINKS.map((l) => (
                <a
                  key={l.label}
                  role="menuitem"
                  onClick={() => setOpen(false)}
                  className="font-modak text-[2.4vw] max-md:text-[8vw] text-beige leading-[1.1] uppercase hover:text-mustard hover:scale-105 transition-transform duration-300 transform inline-block"
                  href={l.href}
                >
                  {l.label}
                </a>
              ))}
            </div>
            <div className="mt-[1.5vw] max-md:mt-[4vw] pt-[1vw] max-md:pt-[3vw] border-t border-beige/20">
              <p className="font-mouse-memoirs text-[.9vw] max-md:text-[3.5vw] text-beige/85 uppercase tracking-[.2em]">
                Est. 1997 — Navarra, España
              </p>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}
