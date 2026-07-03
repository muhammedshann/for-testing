import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import PopText from './PopText'
import Eyebrow from './Eyebrow'

gsap.registerPlugin(ScrollTrigger)

// Ten signature burgers from around the world. Images reuse the local burger
// shots; names + countries carry the "world tour" theme.
export const BURGERS = [
  { name: 'American Classic', country: 'USA', img: '/img/menu/b1.jpg', desc: 'Double smashed patties, melted cheddar, pickles and our house special sauce.' },
  { name: 'Cheddar Avalanche', country: 'USA', img: '/img/menu/b2.jpg', desc: 'A molten cascade of aged cheddar over a juicy flat-top beef patty.' },
  { name: 'The Signature Stack', country: 'Spain', img: '/img/menu/b3.jpg', desc: 'Our flagship — caramelized crust, chili-honey glaze, toasted brioche bun.' },
  { name: 'Bold Berlin', country: 'Germany', img: '/img/menu/b4.jpg', desc: 'Smoky currywurst-spiced patty with crispy onions and curry ketchup.' },
  { name: 'London Royale', country: 'UK', img: '/img/menu/b9.jpg', desc: 'Aged beef, mature cheddar and a tangy brown-sauce mayo.' },
  { name: 'Tokyo Teriyaki', country: 'Japan', img: '/img/menu/b5.jpg', desc: 'Glazed teriyaki patty, pickled slaw and a toasted sesame bun.' },
  { name: 'Sydney Smash', country: 'Australia', img: '/img/menu/b7.jpg', desc: 'Beetroot, fried egg, bacon and smoky BBQ on a charred sourdough bun.' },
  { name: 'NYC Deli Stack', country: 'USA', img: '/img/menu/b8.jpg', desc: 'Pastrami-style beef, swiss and mustard with crunchy gherkins.' },
  { name: 'Bombay Masala', country: 'India', img: '/img/menu/b6.jpg', desc: 'Spiced crispy patty, fresh mint chutney and onions with masala mayo.' },
  { name: 'El Fuego', country: 'Mexico', img: '/img/menu/b10.jpg', desc: 'Jalapeño-cheddar patty, guacamole, salsa roja and a tortilla crunch.' },
]

// One menu card. Three isolated transform owners so nothing collides:
//  • .menu-cell  — column scroll-parallax (y)         [grid item, no clipping]
//  • .menu-card  — reveal (opacity/y, once) + 3D tilt (rotateX/Y/scale)
//  • inner img   — CSS group-hover zoom
function MenuCard({ b, i }) {
  const cell = useRef(null)
  const card = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // gentle column-based parallax — outer columns drift a touch more so the
      // grid feels layered as it scrolls past (kept small to avoid row overlap)
      const col = i % 5
      const depth = (col - 2) * 6
      gsap.fromTo(
        cell.current,
        { y: -depth },
        {
          y: depth,
          ease: 'none',
          scrollTrigger: { trigger: cell.current, start: 'top bottom', end: 'bottom top', scrub: true },
        }
      )
    }, cell)
    return () => ctx.revert()
  }, [i])

  const onMove = (e) => {
    const r = card.current.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5
    const py = (e.clientY - r.top) / r.height - 0.5
    gsap.to(card.current, {
      rotateY: px * 12,
      rotateX: -py * 12,
      scale: 1.05,
      transformPerspective: 800,
      transformOrigin: 'center',
      duration: 0.4,
      ease: 'power2.out',
    })
  }
  const onLeave = () =>
    gsap.to(card.current, { rotateX: 0, rotateY: 0, scale: 1, duration: 0.6, ease: 'power3.out' })

  return (
    <div ref={cell} className="menu-cell">
      <article
        ref={card}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        className="menu-card group bg-white rounded-[1.4vw] max-md:rounded-[4vw] overflow-hidden border-[.25vw] max-md:border-[1vw] border-black/10 shadow-[0_.6vw_1.6vw_rgba(27,27,27,.12)] hover:border-red transition-colors duration-300 cursor-pointer flex flex-col will-change-transform"
      >
        <div className="relative w-full aspect-square overflow-hidden">
          <img
            src={b.img}
            alt={b.name}
            className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <span className="absolute top-[.6vw] left-[.6vw] max-md:top-[2vw] max-md:left-[2vw] bg-red text-beige font-mouse-memoirs uppercase tracking-wide text-[.85vw] max-md:text-[3vw] px-[.8vw] py-[.25vw] max-md:px-[3vw] max-md:py-[1vw] rounded-full leading-none">
            {b.country}
          </span>
          <span className="absolute bottom-[.6vw] right-[.6vw] max-md:bottom-[2vw] max-md:right-[2vw] bg-mustard text-black font-modak text-[1vw] max-md:text-[3.5vw] px-[.7vw] py-[.2vw] max-md:px-[2.5vw] max-md:py-[.6vw] rounded-full leading-none rotate-[-6deg]">
            #{i + 1}
          </span>
        </div>
        <div className="p-[1vw] max-md:p-[3.5vw] flex flex-col gap-[.4vw] max-md:gap-[1.5vw]">
          <h3 className="font-modak text-red uppercase leading-[.9] text-[1.5vw] max-md:text-[5vw]">{b.name}</h3>
          <p className="font-mouse-memoirs text-black/70 leading-[1.05] text-[.95vw] max-md:text-[3.4vw]">
            {b.desc}
          </p>
        </div>
      </article>
    </div>
  )
}

export default function Menu() {
  const root = useRef(null)
  const chef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.menu-card')
      gsap.set(cards, { opacity: 0, y: 70 })
      ScrollTrigger.create({
        trigger: '.menu-grid',
        start: 'top 85%',
        once: true,
        onEnter: () =>
          gsap.to(cards, { opacity: 1, y: 0, stagger: 0.08, duration: 0.8, ease: 'power3.out' }),
      })

      // Chef: slides/rotates out from the wall once the section is in view,
      // and the video only plays while it's actually on screen — no wasted
      // decode/CPU work for a clip that's off-screen most of the page.
      const video = chef.current
      if (video) {
        gsap.set(video, { opacity: 0, x: 60, rotate: 8 })
        ScrollTrigger.create({
          trigger: root.current,
          start: 'top 85%',
          once: true,
          onEnter: () => gsap.to(video, { opacity: 1, x: 0, rotate: 0, duration: 1, ease: 'power3.out' }),
        })
        ScrollTrigger.create({
          trigger: root.current,
          start: 'top bottom',
          end: 'bottom top',
          onEnter: () => video.play(),
          onEnterBack: () => video.play(),
          onLeave: () => video.pause(),
          onLeaveBack: () => video.pause(),
        })
      }
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section id="menu" ref={root} className="bg-beige w-full self relative overflow-clip">
      {/* chef peeking out of the right "wall" (background removed, transparent WebM) */}
      <video
        ref={chef}
        className="pointer-events-none select-none absolute right-0 top-[2vw] w-[27vw] z-20 max-md:w-[55vw] max-md:top-[4vw] drop-shadow-[0_1vw_2vw_rgba(0,0,0,.18)]"
        src="/video/chef.webm"
        poster="/video/chef.png"
        loop
        muted
        playsInline
        preload="metadata"
        aria-hidden="true"
      />

      <div className="text-center space-y-[1vw] mb-[5vw] max-md:mb-[10vw]">
        <Eyebrow className="text-red -rotate-5 max-md:rotate-0 mx-auto uppercase text-stroke-180 text-center text-[2.8vw] max-md:text-[8vw] font-modak leading-[.9]!">
          the menu
        </Eyebrow>
        <PopText
          as="h2"
          text={"world's best burgers"}
          className="text-stroke-180 text-center mx-auto leading-[.78]! text-red heading300 uppercase w-[80%] max-md:w-full"
        />
        <p className="text-black text40 w-[45%] mt-[1.5vw] leading-[1.1] mx-auto max-md:w-[90%]">
          Ten legends, one flat-top. A hand-picked tour of the planet's boldest smash burgers —
          crafted fresh, served loud.
        </p>
      </div>

      <div className="menu-grid grid grid-cols-5 gap-[1.4vw] max-w-[92vw] mx-auto max-md:grid-cols-2 max-md:gap-[4vw]">
        {BURGERS.map((b, i) => (
          <MenuCard key={b.name} b={b} i={i} />
        ))}
      </div>
    </section>
  )
}
