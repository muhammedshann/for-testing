import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import PopText from './PopText'
import Eyebrow from './Eyebrow'
import useMagnetic from '../hooks/useMagnetic'

gsap.registerPlugin(ScrollTrigger)

const CONTACT = [
  { label: 'Address', value: 'Marine Drive, Ernakulam,\nKochi, Kerala 682031, India' },
  { label: 'Phone', value: '+91 98765 43210' },
  { label: 'Email', value: 'hello@burgerpoint.shop' },
  { label: 'Hours', value: 'Mon – Sun · 11:00 AM – 11:00 PM' },
]

export default function LocationMap() {
  const root = useRef(null)
  const directionsBtn = useMagnetic({ strength: 0.45 })

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.loc-reveal', {
        y: 50,
        opacity: 0,
        stagger: 0.12,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: root.current, start: 'top 80%' },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section id="location" ref={root} className="bg-mustard w-full self relative overflow-clip">
      <div className="text-center space-y-[1vw] mb-[3vw] max-md:mb-[8vw]">
        <Eyebrow className="text-red -rotate-5 max-md:rotate-0 mx-auto uppercase text-stroke-180 text-center text-[2.8vw] max-md:text-[8vw] font-modak leading-[.9]!">
          find us
        </Eyebrow>
        <PopText
          as="h2"
          text="visit us in kochi"
          className="text-stroke-180-mustard text-center mx-auto leading-[.78]! text-white heading300 uppercase w-[80%] max-md:w-full"
        />
      </div>

      <div className="grid grid-cols-2 gap-[2vw] max-w-[88vw] mx-auto items-stretch max-md:grid-cols-1 max-md:gap-[6vw]">
        {/* contact details */}
        <div className="loc-reveal bg-beige rounded-[2vw] max-md:rounded-[5vw] p-[2.5vw] max-md:p-[7vw] flex flex-col justify-center gap-[1.6vw] max-md:gap-[5vw] border-[.3vw] max-md:border-[1vw] border-black/10">
          {CONTACT.map((c) => (
            <div key={c.label}>
              <p className="font-modak text-red uppercase leading-none text-[1.6vw] max-md:text-[6vw]">{c.label}</p>
              <p className="font-mouse-memoirs uppercase tracking-wide text-black/80 leading-[1.15] text-[1.15vw] max-md:text-[4vw] whitespace-pre-line">
                {c.value}
              </p>
            </div>
          ))}
          <a
            ref={directionsBtn}
            href="https://www.google.com/maps?q=Kochi,Kerala,India"
            target="_blank"
            rel="noopener noreferrer"
            className="w-fit mt-[.5vw] inline-block bg-red text-beige font-mouse-memoirs uppercase tracking-wide text-[1.1vw] max-md:text-[4vw] px-[1.8vw] py-[.7vw] max-md:px-[6vw] max-md:py-[2.5vw] rounded-full hover:bg-black transition-colors"
          >
            Get Directions
          </a>
        </div>

        {/* google map */}
        <div className="loc-reveal rounded-[2vw] max-md:rounded-[5vw] overflow-hidden border-[.3vw] max-md:border-[1vw] border-beige shadow-[0_1.2vw_3vw_rgba(0,0,0,.25)] min-h-[28vw] max-md:min-h-[80vw]">
          <iframe
            title="Burger Point — Kochi location"
            src="https://maps.google.com/maps?q=Kochi%2C%20Kerala%2C%20India&t=&z=12&ie=UTF8&iwloc=&output=embed"
            className="w-full h-full"
            style={{ border: 0, minHeight: '100%' }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  )
}
