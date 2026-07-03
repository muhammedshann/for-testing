import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// The squishy red SVG-blob "Order Now" button. Pops in with a spring once
// scrolled into view, is magnetically pulled toward the cursor while hovered,
// and squishes with a springy ease.
export default function BlobButton({ label = 'Order Now', href = '#cta' }) {
  const ref = useRef(null)
  const enter = () =>
    gsap.to(ref.current, { scale: 1.08, rotate: -2, duration: 0.4, ease: 'back.out(2.5)' })
  const leave = () => {
    xTo.current && xTo.current(0)
    yTo.current && yTo.current(0)
    gsap.to(ref.current, { scale: 1, rotate: 0, duration: 0.5, ease: 'elastic.out(1, 0.45)' })
  }
  const xTo = useRef(null)
  const yTo = useRef(null)
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect()
    xTo.current?.((e.clientX - (r.left + r.width / 2)) * 0.35)
    yTo.current?.((e.clientY - (r.top + r.height / 2)) * 0.35)
  }

  useEffect(() => {
    const el = ref.current
    if (!el) return
    xTo.current = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3' })
    yTo.current = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3' })
    gsap.set(el, { opacity: 0, scale: 0.6, y: 20 })
    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top 92%',
      once: true,
      onEnter: () =>
        gsap.to(el, { opacity: 1, scale: 1, y: 0, duration: 0.7, ease: 'back.out(2.2)', delay: 0.15 }),
    })
    return () => st.kill()
  }, [])

  return (
    <a
      ref={ref}
      href={href}
      onMouseEnter={enter}
      onMouseLeave={leave}
      onMouseMove={onMove}
      className="relative w-fit mx-auto border-none bg-transparent p-0 block cursor-pointer outline-none select-none"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="100%"
        viewBox="-10 -10 602 475"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full z-0 pointer-events-none"
      >
        <path
          stroke="#ffffff"
          strokeWidth="10"
          fill="#F91914"
          d="M310.777 0.20434C424.154 2.91791 540.733 50.9739 574.176 159.34C606.479 264.014 533.962 365.999 442.064 425.623C364.995 475.626 270.863 455.893 193.524 406.309C93.8313 342.395 -27.3608 259.503 5.48889 145.729C40.0621 25.9857 186.179 -2.77783 310.777 0.20434Z"
        />
      </svg>
      <span className="relative z-10 text-white font-bold text40 uppercase inline-block px-[4vw] py-[1.5vw] max-md:px-[10vw] max-md:py-[4vw]">
        {label}
      </span>
    </a>
  )
}
