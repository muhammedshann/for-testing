import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import PopText from './PopText'

gsap.registerPlugin(ScrollTrigger)

const LINKS = [
  { label: 'Home', href: '#hero' },
  { label: 'Burgers', href: '#about' },
  { label: 'Spices', href: '#ingredients' },
  { label: 'Contact', href: '#footer' },
]

const JUGGLE = [
  { src: '/img/lettuce.webp', left: '12%', w: '11vw' },
  { src: '/img/tomato.webp', left: '34%', w: '9vw' },
  { src: '/img/cheese-logo.webp', left: '56%', w: '12vw' },
  { src: '/img/meat.webp', left: '80%', w: '13vw' },
]

function Roll({ children }) {
  return (
    <span className="overflow-hidden relative inline-block group">
      <span className="block group-hover:-translate-y-full translate-y-0 transition-all duration-300">{children}</span>
      <span className="block absolute inset-0 w-full h-full group-hover:translate-y-0 translate-y-full transition-all duration-300" aria-hidden="true">
        {children}
      </span>
    </span>
  )
}

export default function Footer() {
  const root = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Top row (nav links + copyright) and the contact grid below the rule
      // were the only static content on the page — everything else reveals on
      // scroll. Bring them in with a staggered fade-up like every other section.
      const navLinks = gsap.utils.toArray('.footer-nav-link')
      const contactItems = gsap.utils.toArray('.footer-contact-item')
      gsap.set([...navLinks, '.footer-copyright', ...contactItems], { opacity: 0, y: 24 })
      ScrollTrigger.create({
        trigger: root.current,
        start: 'top 95%',
        once: true,
        onEnter: () => {
          gsap.to(navLinks, { opacity: 1, y: 0, duration: 0.6, stagger: 0.06, ease: 'power3.out' })
          gsap.to('.footer-copyright', { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out', delay: 0.1 })
          gsap.to(contactItems, {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.08,
            ease: 'power3.out',
            delay: 0.15,
          })
        },
      })

      const items = gsap.utils.toArray('.juggle')
      gsap.set(items, { opacity: 0, y: 0 })
      // Once the footer enters view, the ingredients fade in and keep juggling —
      // tossed high up over the giant CRAV wordmark in staggered arcs, spinning
      // as they go, so it reads as continuous juggling on top of CRAV.
      const start = () => {
        items.forEach((el, i) => {
          gsap.to(el, { opacity: 1, duration: 0.4, delay: i * 0.15 })
          gsap.to(el, {
            keyframes: [
              { y: '-17vw', duration: 0.85, ease: 'power2.out' },
              { y: '0vw', duration: 0.85, ease: 'power2.in' },
            ],
            rotate: i % 2 ? 360 : -360,
            transformOrigin: '50% 50%',
            repeat: -1,
            delay: i * 0.15,
          })
        })
      }
      ScrollTrigger.create({ trigger: root.current, start: 'top bottom', once: true, onEnter: start })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <footer id="footer" ref={root} className="h-fit w-full overflow-hidden self relative">
      <div className="relative z-30 flex items-center justify-between gap-[2vw] pb-[1vw] max-md:flex-col max-md:items-center max-md:gap-[4vw] max-md:pb-[6vw]">
        <nav className="flex flex-wrap items-center gap-x-[2vw] gap-y-[.6vw] max-md:gap-x-[5vw] max-md:gap-y-[2vw]" aria-label="Footer navigation">
          {LINKS.map((l) => (
            <a key={l.label} className="footer-nav-link text40 uppercase font-mouse-memoirs hover:text-red transition-colors" href={l.href}>
              <Roll>{l.label}</Roll>
            </a>
          ))}
        </nav>
        <p className="footer-copyright text40 max-md:hidden uppercase opacity-80 font-mouse-memoirs">© 2026 Burger Point — All rights reserved</p>
      </div>

      <div className="relative z-30">
        <div className="h-[2px] w-full bg-black/20" />
      </div>

      {/* contact details */}
      <div className="relative z-30 grid grid-cols-4 gap-[2vw] pt-[1.6vw] pb-[1vw] max-md:grid-cols-2 max-md:gap-[5vw] max-md:pt-[5vw]">
        {[
          { label: 'Visit', value: 'Marine Drive, Ernakulam,\nKochi, Kerala 682031' },
          { label: 'Call', value: '+91 98765 43210' },
          { label: 'Email', value: 'hello@burgerpoint.shop' },
          { label: 'Follow', value: 'Instagram · TikTok · X' },
        ].map((c) => (
          <div key={c.label} className="footer-contact-item">
            <p className="font-modak text-red uppercase leading-none text-[1.3vw] max-md:text-[5vw]">{c.label}</p>
            <p className="font-mouse-memoirs uppercase tracking-wide text-black/75 leading-[1.15] text-[1vw] max-md:text-[3.6vw] whitespace-pre-line">
              {c.value}
            </p>
          </div>
        ))}
      </div>

      <div className="relative z-30 max-md:hidden">
        <div className="h-[2px] w-full bg-black/20" />
      </div>
      <div className="relative z-30 max-md:hidden pt-[1vw] opacity-80">
        <p className="text40 uppercase font-mouse-memoirs">Smashed patties · toasted buns · est. 1997</p>
      </div>

      <div className="mt-[8vw] relative min-h-[40vw] flex items-end justify-center overflow-hidden max-md:mt-[5vw] max-md:min-h-[50vw]">
        <div className="pointer-events-none absolute inset-x-0 bottom-[2vw] h-0 z-20" aria-hidden="true">
          {JUGGLE.map((j) => (
            <img
              key={j.src}
              src={j.src}
              alt=""
              draggable="false"
              className="juggle"
              style={{ position: 'absolute', bottom: 0, left: j.left, width: j.w, willChange: 'transform, opacity' }}
            />
          ))}
        </div>
        <PopText
          as="h2"
          text={'BURGER\nPOINT'}
          stagger={0.1}
          className="text-[22vw] font-modak leading-[.78] text-center text-red text-stroke z-10 relative uppercase"
        />
      </div>
    </footer>
  )
}
