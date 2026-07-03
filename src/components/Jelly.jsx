import { useEffect, useRef } from 'react'
import gsap from 'gsap'

// Wavy "jelly" SVG divider that sits at the top (or flipped bottom) of a
// section, with the fill matching the colour bleeding in from the next band.
// It gently squashes/stretches forever so it actually reads as "jelly".
const TOP = 'M1536,0 H-1 V135 S184.32,65 460.8,155 S860.16,105 1121.28,137 S1413.12,105 1536,105 V0'
const BOTTOM =
  'M1536,300 H-1 V135 S184.32,235 460.8,145 S860.16,195 1121.28,163 S1413.12,195 1536,195 V300'

export default function Jelly({ fill, flip = false, className = '' }) {
  const svg = useRef(null)

  useEffect(() => {
    const el = svg.current
    if (!el) return
    // subtle continuous wobble — scaleY breathes and the whole wave drifts a
    // hair sideways so the divider feels soft/gelatinous, never dead flat.
    gsap.set(el, { transformOrigin: flip ? '50% 100%' : '50% 0%' })
    const tl = gsap.timeline({ repeat: -1, yoyo: true })
    tl.to(el, { scaleY: 1.08, duration: 2.6, ease: 'sine.inOut' }).to(
      el,
      { scaleY: 0.96, duration: 2.6, ease: 'sine.inOut' }
    )
    const drift = gsap.to(el, {
      x: '0.6%',
      duration: 3.4,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
    })
    return () => {
      tl.kill()
      drift.kill()
    }
  }, [flip])

  return (
    <div
      className={`z-99 w-full absolute left-0 right-0 overflow-x-clip max-md:left-0 max-md:right-0 ${
        flip ? 'bottom-[-.5vw] max-md:bottom-0' : 'top-0'
      } ${className}`}
    >
      <svg
        ref={svg}
        className="jelly pointer-events-none block w-full max-w-[100vw] h-[300px] max-md:h-auto"
        width="100%"
        viewBox="0 0 1536 300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d={flip ? BOTTOM : TOP} fill={fill} />
      </svg>
    </div>
  )
}
