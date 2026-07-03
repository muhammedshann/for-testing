import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import PopText from './PopText'
import FadeText from './FadeText'

gsap.registerPlugin(ScrollTrigger)

// Full-screen hero: a giant outlined "THE BURGER" headline with the signature
// burger floating over it, corner taglines, and the oversized CRAV wordmark.
export default function Hero({ ready }) {
  const root = useRef(null)
  const burger = useRef(null)
  const float = useRef(null)

  useEffect(() => {
    if (!ready) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        burger.current,
        { scale: 0.7, y: 60, opacity: 0 },
        {
          scale: 1,
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: 'back.out(1.4)',
          delay: 0.2,
          onComplete: () => {
            // Gentle continuous bob/tilt so the burger reads as alive rather
            // than frozen once it settles — lives on a wrapping element so it
            // never fights the entrance (y) or scroll-parallax (yPercent)
            // tweens running on the image itself.
            gsap.to(float.current, {
              y: '-3%',
              rotate: 2,
              duration: 2.6,
              ease: 'sine.inOut',
              yoyo: true,
              repeat: -1,
            })
          },
        }
      )
      gsap.to(burger.current, {
        yPercent: 18,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      })
    }, root)
    return () => ctx.revert()
  }, [ready])

  return (
    <section
      id="hero"
      ref={root}
      className="h-screen w-full relative flex flex-col justify-between items-center pt-[8vw] max-md:pt-[40vw] max-md:h-[200vw] max-md:pb-[2vw]"
    >
      <div className="w-fit h-fit relative">
        <PopText
          as="h1"
          text="THE BURGER"
          start="top 95%"
          className="text-[30vw] leading-[.8] text-center text-red text-stroke-180 font-mouse-memoirs max-md:text-[26vw] max-md:leading-[.85]"
        />
        <PopText
          as="p"
          text={'SMASHED\nFRESH'}
          start="top 95%"
          className="absolute top-[10%] left-[10%] text-mustard-dark z-10 rotate-15 max-md:rotate-0 max-md:top-[2%] max-md:left-[2%] text-stroke-180 text-center text-[2.8vw] font-modak leading-[.9]! max-md:text-[6vw]"
        />
        <PopText
          as="p"
          text={'BOLD\nFLAVOR'}
          start="top 95%"
          className="absolute bottom-[10%] right-[10%] text-mustard-dark z-10 -rotate-15 max-md:rotate-0 max-md:bottom-[2%] max-md:right-[2%] text-stroke-180 text-center text-[2.8vw] font-modak leading-[.9]! max-md:text-[6vw]"
        />
      </div>

      <div className="size-[40vw] z-20 absolute top-[60%] -translate-y-[60%] left-1/2 -translate-x-1/2 max-md:size-[80vw] max-md:top-[110vw] max-md:-translate-y-[50%]">
        <div ref={float} className="h-full w-full">
          <img
            ref={burger}
            src="/img/burgerH.webp"
            alt="Burger Point Artisan Smashed Burger with fresh ingredients"
            className="h-full w-full object-contain"
          />
        </div>
      </div>

      <PopText
        as="p"
        text="BURGER POINT"
        start="top 95%"
        className="text-center text-[9vw] max-md:text-[13vw] font-modak uppercase mt-[15vw] relative z-20 text-stroke-180 text-[#F4A804] translate-y-[-6vw] max-md:mt-[6vw] max-md:absolute max-md:top-[133vw] max-md:-translate-y-1/2"
      />

      <div className="w-full absolute bottom-0 left-0 flex justify-between px-[2.5vw] py-[2vw] max-md:static max-md:flex-col max-md:gap-[4vw] max-md:items-center max-md:px-[5vw] max-md:py-0">
        <div className="w-[23vw] max-md:w-full">
          <p className="text40 leading-none max-md:text-center">
            <FadeText delay={0.3}>
              Smashed hot on the flat top, our prime patties lock in ultimate juiciness under a
              caramelized crust.
            </FadeText>
          </p>
        </div>
        <div className="w-[23vw] max-md:w-full">
          <p className="text40 leading-none text-right max-md:text-center">
            <FadeText delay={0.45}>
              Topped with melted cheddar and our signature chili honey glaze crafted to satisfy your
              cravings since 1997.
            </FadeText>
          </p>
        </div>
      </div>
    </section>
  )
}
