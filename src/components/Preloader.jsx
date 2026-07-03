import { useEffect, useRef } from 'react'
import gsap from 'gsap'

// Layered curtain intro: three coloured sheets cover the screen with a
// "Craving..." label, then peel upward to reveal the page.
const LAYERS = ['#f91814', '#EF6F2E', '#F4A804']

export default function Preloader({ onDone }) {
  const root = useRef(null)
  const label = useRef(null)
  const sheets = useRef([])

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        gsap.set(root.current, { display: 'none' })
        onDone()
      },
    })
    tl.set(sheets.current, { yPercent: 0 })
      .fromTo(label.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' })
      .to(label.current, { opacity: 0, y: -20, duration: 0.4, ease: 'power2.in' }, '+=0.7')
      .to(
        sheets.current,
        { yPercent: -100, duration: 0.9, ease: 'power4.inOut', stagger: 0.12 },
        '-=0.1'
      )

    const fallback = setTimeout(onDone, 4000)
    return () => {
      tl.kill()
      clearTimeout(fallback)
    }
  }, [onDone])

  return (
    <div ref={root} className="fixed inset-0 z-[9999] overflow-hidden pointer-events-none">
      {LAYERS.map((c, i) => (
        <div
          key={c}
          ref={(el) => (sheets.current[i] = el)}
          className="curtain-layer"
          style={{ background: c, zIndex: i }}
        />
      ))}
      <div ref={label} className="absolute inset-0 flex items-center justify-center z-10">
        <span className="font-modak text-[#4C0016] heading180 uppercase">Craving...</span>
      </div>
    </div>
  )
}
