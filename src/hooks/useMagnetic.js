import { useEffect, useRef } from 'react'
import gsap from 'gsap'

// Magnetic hover: the element is gently pulled toward the cursor while hovered
// and springs back on leave. GSAP owns the transform (x/y/scale), so any
// element using this must NOT also drive `transform` via CSS hover.
export default function useMagnetic({ strength = 0.4, scale = 1.06 } = {}) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    // pointer-fine only — skip the magnet on touch devices
    if (window.matchMedia('(hover: none)').matches) return

    const xTo = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3' })
    const yTo = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3' })

    const onMove = (e) => {
      const r = el.getBoundingClientRect()
      xTo((e.clientX - (r.left + r.width / 2)) * strength)
      yTo((e.clientY - (r.top + r.height / 2)) * strength)
    }
    const onEnter = () => gsap.to(el, { scale, duration: 0.3, ease: 'power3.out' })
    const onLeave = () => {
      xTo(0)
      yTo(0)
      gsap.to(el, { scale: 1, duration: 0.6, ease: 'elastic.out(1, 0.4)' })
    }

    el.addEventListener('mousemove', onMove)
    el.addEventListener('mouseenter', onEnter)
    el.addEventListener('mouseleave', onLeave)
    return () => {
      el.removeEventListener('mousemove', onMove)
      el.removeEventListener('mouseenter', onEnter)
      el.removeEventListener('mouseleave', onLeave)
    }
  }, [strength, scale])

  return ref
}
