import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Decorative cut-out image (peel/sticker effect removed per request) — pops
// in with a springy scale+spin once scrolled into view, then settles into a
// slow continuous float on a nested element so it never sits dead still.
export default function Sticker({ src, alt = '', className = '', style = {}, rotate = '0deg', width = '100%' }) {
  const wrap = useRef(null)
  const float = useRef(null)

  useEffect(() => {
    const el = wrap.current
    const floatEl = float.current
    if (!el) return
    gsap.set(el, { opacity: 0, scale: 0.35, rotate: 20 })
    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top 90%',
      once: true,
      onEnter: () => {
        gsap.to(el, { opacity: 1, scale: 1, rotate: 0, duration: 1, ease: 'back.out(1.6)' })
        gsap.to(floatEl, {
          y: '-3%',
          rotate: '+=3',
          duration: 2.4,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
          delay: 0.6,
        })
      },
    })
    return () => st.kill()
  }, [])

  return (
    <div ref={wrap} className={className} style={style}>
      <div ref={float}>
        <img
          src={src}
          alt={alt}
          draggable="false"
          className="w-full h-auto object-contain drop-shadow-xl"
          style={{ transform: `rotate(${rotate})`, width }}
        />
      </div>
    </div>
  )
}
