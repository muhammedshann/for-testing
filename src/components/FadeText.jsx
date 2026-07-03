import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Simple fade-up reveal used for the body copy blocks (original starts them at
// opacity:0 and eases them in once scrolled into view).
export default function FadeText({ children, className = '', delay = 0, start = 'top 88%', y = 28 }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    gsap.set(el, { opacity: 0, y })
    const st = ScrollTrigger.create({
      trigger: el,
      start,
      once: true,
      onEnter: () =>
        gsap.to(el, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', delay }),
    })
    return () => st.kill()
  }, [delay, start, y])

  return (
    <span ref={ref} className={`inline-block ${className}`}>
      {children}
    </span>
  )
}
