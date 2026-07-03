import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Splits text into words that "pop" in (scale + rise) on scroll, mirroring the
// original site's data-pop reveal. Newlines become line breaks.
export default function PopText({
  as: Tag = 'h2',
  text,
  className = '',
  start = 'top 85%',
  stagger = 0.07,
  ...rest
}) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const words = el.querySelectorAll('[data-pop]')
    gsap.set(words, { yPercent: 120, opacity: 0, scale: 0.7, rotate: 6 })
    const st = ScrollTrigger.create({
      trigger: el,
      start,
      once: true,
      onEnter: () =>
        gsap.to(words, {
          yPercent: 0,
          opacity: 1,
          scale: 1,
          rotate: 0,
          duration: 0.85,
          ease: 'back.out(1.7)',
          stagger,
        }),
    })
    return () => st.kill()
  }, [text, start, stagger])

  const lines = String(text).split('\n')

  return (
    <Tag ref={ref} className={className} {...rest}>
      {lines.map((line, li) => (
        <span key={li} className="inline">
          {line.split(' ').map((word, wi) => (
            <span key={wi} className="inline-block overflow-hidden align-bottom">
              <span data-pop className="inline-block will-change-transform">
                {word}
              </span>
              {wi < line.split(' ').length - 1 ? ' ' : ''}
            </span>
          ))}
          {li < lines.length - 1 ? <br /> : null}
        </span>
      ))}
    </Tag>
  )
}
