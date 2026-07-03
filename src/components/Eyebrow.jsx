import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Small "eyebrow" kicker label (TOP CLASSIC, EXPERIENCE, the menu, ...) that
// pops in a beat before the big headline beneath it animates in.
export default function Eyebrow({ as: Tag = 'p', children, className = '', start = 'top 92%' }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    gsap.set(el, { opacity: 0, y: 16, scale: 0.8 })
    const st = ScrollTrigger.create({
      trigger: el,
      start,
      once: true,
      onEnter: () => gsap.to(el, { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: 'back.out(2)' }),
    })
    return () => st.kill()
  }, [start])

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  )
}
