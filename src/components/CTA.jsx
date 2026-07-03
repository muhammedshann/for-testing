import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Jelly from './Jelly'
import PopText from './PopText'
import FadeText from './FadeText'
import BlobButton from './BlobButton'
import Sticker from './Sticker'
import Eyebrow from './Eyebrow'

gsap.registerPlugin(ScrollTrigger)

// Closing call-to-action: oversized "feel the Change" headline beside the hero
// product shot, with the peeling burger-boy sticker.
export default function CTA() {
  const root = useRef(null)
  const img = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // matches the CheesyBand/Hero treatment: the photo starts zoomed and
      // settles as you scroll it through view, instead of sitting static.
      gsap.fromTo(
        img.current,
        { scale: 1.18, yPercent: -5 },
        {
          scale: 1,
          yPercent: 5,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
        }
      )
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section id="cta" ref={root} className="h-fit w-full pt-[18vw] max-md:pt-[12vw] overflow-clip relative bg-beige">
      <Jelly fill="#ffd750" />

      <div className="h-screen my-[8vw] mt-0 flex items-center justify-center w-full relative max-md:my-[2vw] max-md:mt-0 max-md:h-fit max-md:flex-col max-md:gap-0 max-md:px-[2vw]">
        <Sticker
          src="/img/burger-boy.png"
          alt="Happy customer enjoying a CRAV artisan burger"
          width="35vw"
          className="absolute z-[222] bottom-[1vw] max-md:bottom-[65vw] max-md:left-[2vw] max-md:translate-x-0! -rotate-45 left-1/2 -translate-x-1/2 w-[35vw] h-auto max-md:w-[70vw] object-contain max-md:mb-[4vw]"
        />

        <div className="w-[60vw] flex items-start gap-[2vw] justify-center flex-col self h-full max-md:w-full max-md:gap-[4vw] max-md:items-center max-md:h-fit">
          <Eyebrow className="text-red -rotate-7 ml-[.5vw] uppercase text-stroke-180 font-modak leading-[.9]! text60 max-md:rotate-0 max-md:ml-0 max-md:text-center">
            FEEL IT
          </Eyebrow>
          <PopText
            as="h2"
            text={'feel the\nChange'}
            start="top 88%"
            className="text-red text-stroke-180 heading300 uppercase leading-[.75] max-md:leading-[.85]! max-md:text-[10vw] max-md:text-center"
          />
          <p className="text40 w-[30vw] font-mouse-memoirs leading-[1.1] max-md:w-full max-md:text-[4vw] max-md:text-center">
            <FadeText delay={0.25}>
              Smashed for the bold, built for the hungry. Dive into a legendary craft experience
              where every crispy edge and juicy layer rules.
            </FadeText>
          </p>
          <div className="max-md:w-full max-md:flex max-md:justify-center">
            <BlobButton />
          </div>
        </div>

        <div className="w-[45vw] rounded-[2vw] overflow-hidden h-[60vw] max-md:w-full max-md:h-[40vh] max-md:min-h-[40vw] max-md:rounded-[4vw]">
          <img
            ref={img}
            src="/img/cta.webp"
            alt="Premium smashed burger on a wooden board"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  )
}
