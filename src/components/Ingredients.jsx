import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Eyebrow from './Eyebrow'

gsap.registerPlugin(ScrollTrigger)

const LINES = ['Every Layer', 'Packed With', 'Signature', 'Flavor']

const FLOATS = [
  { src: '/img/tomato.webp', alt: 'Fresh organic tomato slice', cls: 'w-[18vw] max-md:w-[26vw] right-[15vw] max-md:right-[5vw] top-[18vw] max-md:top-[25vw] z-10', depth: -120 },
  { src: '/img/cheese.webp', alt: 'Premium cheddar cheese slice', cls: 'w-[23vw] max-md:w-[32vw] left-[14vw] max-md:left-[5vw] top-[37vw] max-md:top-[65vw] z-20', depth: 90 },
  { src: '/img/meat.webp', alt: 'Smashed artisan beef patty', cls: 'w-[20vw] max-md:w-[28vw] right-[16vw] max-md:right-[5vw] bottom-[-4vw] max-md:bottom-[-10vw] z-30', depth: -70 },
  { src: '/img/lettuce.webp', alt: 'Crispy garden lettuce leaf', cls: 'w-[24vw] max-md:w-[36vw] left-[15vw] max-md:left-[5vw] top-[5vw] max-md:top-[20vw] z-40', depth: 140 },
]

export default function Ingredients() {
  const root = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // word lines pop in
      gsap.from('.ing-line > span', {
        yPercent: 120,
        opacity: 0,
        scale: 0.7,
        rotate: 5,
        stagger: 0.12,
        duration: 0.85,
        ease: 'back.out(1.7)',
        scrollTrigger: { trigger: '.ing-lines', start: 'top 80%' },
      })
      // floating ingredients drift on scroll (transform on the OUTER wrapper)
      gsap.utils.toArray('.float-ing').forEach((el, i) => {
        gsap.fromTo(
          el,
          { y: 0 },
          {
            y: FLOATS[i].depth,
            ease: 'none',
            scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
          }
        )
        gsap.from(el, {
          scale: 0.5,
          opacity: 0,
          rotate: i % 2 ? 20 : -20,
          duration: 0.9,
          ease: 'back.out(1.5)',
          scrollTrigger: { trigger: root.current, start: 'top 75%' },
        })
      })

      // cursor parallax on the INNER wrapper so it never fights the scroll
      // tween above — each item shifts by a depth-scaled amount toward the
      // cursor, giving the produce a layered, reactive feel.
      if (!window.matchMedia('(hover: none)').matches) {
        const inners = gsap.utils.toArray('.float-inner')
        const movers = inners.map((el) => ({
          xTo: gsap.quickTo(el, 'x', { duration: 0.8, ease: 'power3' }),
          yTo: gsap.quickTo(el, 'y', { duration: 0.8, ease: 'power3' }),
        }))
        const onMove = (e) => {
          const nx = e.clientX / window.innerWidth - 0.5
          const ny = e.clientY / window.innerHeight - 0.5
          movers.forEach((m, i) => {
            const f = (i % 2 ? 1 : -1) * (26 + i * 10)
            m.xTo(nx * f)
            m.yTo(ny * f)
          })
        }
        window.addEventListener('mousemove', onMove)
        return () => window.removeEventListener('mousemove', onMove)
      }
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section id="ingredients" ref={root} className="h-fit max-md:py-[14vw] w-full px-[2.5vw] relative">
      <div className="h-fit pt-[2vw] relative z-100 space-y-[3vw] w-full max-md:space-y-[6vw]">
        <Eyebrow className="text-red -rotate-7 max-md:rotate-0 mx-auto uppercase text-stroke-180 text-center text-[2.8vw] max-md:text-[8vw] font-modak leading-[.9]!">
          Pure quality
        </Eyebrow>
        <div className="ing-lines max-md:mt-[10vw] flex flex-col gap-[1vw] w-full items-center justify-center">
          {LINES.map((l) => (
            <p
              key={l}
              className="ing-line heading300 mx-auto text-center w-[60vw] max-md:w-full leading-[.75] uppercase text-stroke-180 text-red overflow-hidden"
            >
              <span className="inline-block will-change-transform">{l}</span>
            </p>
          ))}
        </div>

        {FLOATS.map((f) => (
          <div key={f.src} className={`float-ing absolute h-auto ${f.cls}`} style={{ willChange: 'transform' }}>
            <div className="float-inner" style={{ willChange: 'transform' }}>
              <img src={f.src} alt={f.alt} className="h-full w-full object-contain" />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
