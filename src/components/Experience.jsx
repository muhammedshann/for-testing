import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import PopText from './PopText'
import FadeText from './FadeText'
import Jelly from './Jelly'
import Sticker from './Sticker'
import Eyebrow from './Eyebrow'

gsap.registerPlugin(ScrollTrigger)

// A single googly eye: white capsule + black pupil that tracks the cursor.
// Sized in container-query units (cqw = 1% of the burger stage width) so the
// eyes always scale proportionally with the burger, whatever its size.
function Eye({ flip = false }) {
  return (
    <div
      className={`absolute top-[2%] ${flip ? 'right-[36%] translate-x-1/2' : 'left-[36%] -translate-x-1/2'} z-20`}
    >
      <div
        className={`${flip ? 'scale-x-[-1]' : ''} mx-auto flex items-center justify-center`}
        style={{ width: '9cqw', marginBottom: '1.2cqw' }}
      >
        <svg width="100%" viewBox="0 0 182 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M7.2666 74.5742C7.2666 74.5742 45.7896 11.0167 85.7666 8.57418C128.957 5.93536 174.767 74.5742 174.767 74.5742"
            stroke="white"
            strokeWidth="17"
          />
        </svg>
      </div>
      <div
        className="bg-white flex items-center justify-center overflow-hidden mx-auto"
        style={{ width: '7.7cqw', height: '11.6cqw', borderRadius: '50% / 60%' }}
      >
        <div className="relative bg-white" style={{ width: '70%', height: '75%', borderRadius: '50% / 60%' }}>
          <div
            className="pupil"
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              width: '100%',
              height: '4cqw',
              transform: 'translate(-50%,-50%)',
              transformOrigin: '50% 50%',
            }}
          >
            <div style={{ width: '2.9cqw', height: '3.9cqw', borderRadius: '50% / 55%', background: 'black' }} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Experience() {
  const root = useRef(null)
  const stage = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const pupils = stage.current?.querySelectorAll('.pupil') || []
      const onMove = (e) => {
        pupils.forEach((p) => {
          const r = p.getBoundingClientRect()
          const cx = r.left + r.width / 2
          const cy = r.top + r.height / 2
          const a = Math.atan2(e.clientY - cy, e.clientX - cx)
          const d = Math.min(r.width, 40) * 0.25
          gsap.to(p, { x: Math.cos(a) * d, y: Math.sin(a) * d, duration: 0.4, ease: 'power2.out' })
        })
      }
      window.addEventListener('mousemove', onMove)
      return () => window.removeEventListener('mousemove', onMove)
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <div id="experience" className="h-fit -mt-[15vw] max-md:-mt-[10vw] self flex items-center justify-center relative w-full bg-red" ref={root}>
      <Jelly fill="#f5e3cd" />

      <div className="h-fit relative mt-[6vw] max-md:mt-[10vw] flex flex-col items-center justify-center translate-y-[2vw] max-md:translate-y-[5vw] z-10 w-full overflow-hidden pb-[2vw] max-md:pb-[15vw]">
        <Sticker
          src="/img/fries.webp"
          className="w-[14vw] max-md:w-[25vw] h-auto absolute top-[5vw] max-md:top-[30vw] left-[5vw] max-md:-left-[4vw] z-50"
        />
        <Sticker
          src="/img/burger.webp"
          className="w-[18vw] max-md:w-[35vw] h-auto absolute top-[20vw] max-md:top-[35vw] right-[2vw] max-md:-right-[6vw] z-50"
        />

        <div className="relative z-20 w-full flex flex-col items-center">
          <Eyebrow className="text-red absolute -rotate-8 max-md:rotate-0 text-stroke-180 text-center top-[5vw] max-md:top-[6vw] left-1/2 -translate-x-1/2 text-[2.8vw] max-md:text-[7vw] font-modak leading-[.9]! z-0 mix-blend-overlay opacity-80">
            EXPERIENCE
          </Eyebrow>
          <PopText
            as="h2"
            text={'food that\nfeels good'}
            className="text-center text-[10vw] font-mouse-memoirs uppercase max-md:text-[14vw] leading-[.8] w-full text-beige relative z-20 mt-[2vw] max-md:mt-[15vw]"
          />
        </div>

        <div className="flex items-end justify-between w-full px-0 max-md:px-[4vw] max-md:flex-col max-md:items-center relative max-md:mt-[15vw]">
          <div className="max-md:absolute max-md:bottom-[-15vw] max-md:left-0 z-20 max-md:text-left">
            <p className="text-beige whitespace-nowrap font-mouse-memoirs uppercase leading-[1.1] text40 max-md:text-[6vw]">
              <FadeText>
                450 kcal
                <br /> High Protein
                <br /> Fresh Ingredients
              </FadeText>
            </p>
          </div>

          <div
            className="h-auto translate-y-0 w-[34vw] max-md:w-screen relative z-10 mx-auto"
            ref={stage}
            style={{ containerType: 'inline-size' }}
          >
            <Eye />
            <Eye flip />
            <img
              src="/img/burgerwithhands.webp"
              alt="burger with hands"
              className="h-full w-full object-contain relative z-10"
            />
            <p
              className="text-mustard-dark absolute rotate-15 text-stroke-180 text-center font-modak leading-[.9]! z-30"
              style={{ width: '18cqw', bottom: '18cqw', right: '18cqw', fontSize: '5cqw' }}
            >
              BOLD FLAVOUR
            </p>
          </div>

          <div className="max-md:absolute max-md:bottom-[-15vw] max-md:right-0 z-20 max-md:text-right">
            <p className="text-beige font-mouse-memoirs uppercase leading-[1.1] text-right text40 max-md:text-[6vw] whitespace-nowrap">
              <FadeText>
                100% Organic
                <br /> Zero Guilt
                <br /> True Taste
              </FadeText>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
