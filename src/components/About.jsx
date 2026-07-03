import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import PopText from './PopText'
import FadeText from './FadeText'
import BlobButton from './BlobButton'
import Sticker from './Sticker'
import Eyebrow from './Eyebrow'

gsap.registerPlugin(ScrollTrigger)

const CARDS = [
  { src: '/img/about-1.webp', alt: 'Chef preparing a fresh smashed burger', rot: 'md:rotate-[5deg]' },
  { src: '/img/about-2.webp', alt: 'Close-up of melted cheese on a burger patty', rot: 'md:rotate-[-5deg]' },
  { src: '/img/about-3.webp', alt: 'CRAV restaurant atmosphere', rot: 'md:rotate-[8deg]' },
]

// Mouse-tilt on hover. The tilt lives on a nested wrapper so it never fights
// the outer `.about-card`'s scroll-entrance tween or its baked-in CSS rotate.
function TiltCard({ src, alt, className }) {
  const inner = useRef(null)

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5
    const py = (e.clientY - r.top) / r.height - 0.5
    gsap.to(inner.current, {
      rotateY: px * 16,
      rotateX: -py * 16,
      scale: 1.06,
      transformPerspective: 700,
      duration: 0.5,
      ease: 'power2.out',
    })
  }
  const onLeave = () => {
    gsap.to(inner.current, { rotateX: 0, rotateY: 0, scale: 1, duration: 0.6, ease: 'power3.out' })
  }

  return (
    <div
      className={`about-card ${className}`}
      style={{ willChange: 'transform' }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      <div ref={inner} className="h-full w-full">
        <img src={src} alt={alt} className="h-full w-full object-cover" />
      </div>
    </div>
  )
}

export default function About() {
  const root = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-card', {
        y: 110,
        opacity: 0,
        rotate: 0,
        stagger: 0.14,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.about-cards', start: 'top 82%' },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section
      id="about"
      ref={root}
      className="h-fit overflow-clip self relative z-100 text-center space-y-[2vw] w-full max-md:space-y-[6vw] py-[6vw]"
    >
      <div className="space-y-[1vw] relative max-md:space-y-[6vw]">
        <Eyebrow className="text-red z-100 relative top-[-1vw] max-md:top-0 -rotate-5 max-md:rotate-0 text-stroke-180 w-full text-center mx-auto text-[2.8vw] font-modak leading-[.9]! max-md:text-[8vw]">
          TOP CLASSIC
        </Eyebrow>
        <PopText
          as="h2"
          text="juicy cheesy fully Loaded"
          className="text-stroke-180 max-md:w-full w-[70%] text-center mx-auto leading-[.75]! text-red heading300 uppercase"
        />
        <p className="text-black text40 w-[45%] mt-[2vw] leading-[1.1] mx-auto max-md:w-[90%]">
          <FadeText>
            Burger Point is back and bolder than ever. Honoring our rich roots, we bring you the ultimate
            smashed experience fully loaded, hot, and crafted fresh.
          </FadeText>
        </p>
      </div>

      <div className="mx-auto mt-[2vw] mb-[4vw] w-full max-md:mt-[6vw] max-md:mb-[8vw]">
        <BlobButton />
      </div>

      <div className="relative grid h-fit w-full place-items-center px-[10vw] pb-[6vw] max-md:px-[4vw] max-md:pb-[12vw]">
        <Sticker
          src="/img/burgerselfie.png"
          className="absolute w-[15vw] max-md:w-[25vw] h-auto top-[-13vw] max-md:top-[-30vw] left-[5vw] max-md:-left-[4vw] z-50 drop-shadow-xl"
        />

        <div className="about-cards grid grid-cols-3 gap-[1vw] justify-center mx-auto max-w-[70vw] max-md:flex max-md:flex-row max-md:flex-nowrap max-md:items-end max-md:justify-center max-md:gap-[2vw] max-md:w-full max-md:pt-[4vw] max-md:pb-[2vw]">
          {CARDS.map((c) => (
            <TiltCard
              key={c.src}
              src={c.src}
              alt={c.alt}
              className={`h-[25vw] w-[20vw] rounded-[4%] overflow-hidden max-md:w-[35vw] max-md:h-[38vw] max-md:shrink-0 ${c.rot} max-md:rotate-0 cursor-pointer`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
