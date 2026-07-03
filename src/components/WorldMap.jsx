import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import PopText from './PopText'
import Eyebrow from './Eyebrow'
import { BURGERS } from './Menu'

gsap.registerPlugin(ScrollTrigger)

// Real interactive world map (Leaflet + Carto tiles, no API key). Each burger
// gets a pulsing pin at its city; hover/tap pops a themed card.
const LOCATIONS = [
  { name: 'American Classic', city: 'Chicago', ll: [41.88, -87.63] },
  { name: 'Cheddar Avalanche', city: 'Los Angeles', ll: [34.05, -118.24] },
  { name: 'NYC Deli Stack', city: 'New York', ll: [40.71, -74.01] },
  { name: 'El Fuego', city: 'Mexico City', ll: [19.43, -99.13] },
  { name: 'The Signature Stack', city: 'Madrid', ll: [40.42, -3.7] },
  { name: 'London Royale', city: 'London', ll: [51.51, -0.13] },
  { name: 'Bold Berlin', city: 'Berlin', ll: [52.52, 13.4] },
  { name: 'Bombay Masala', city: 'Mumbai', ll: [19.08, 72.88] },
  { name: 'Tokyo Teriyaki', city: 'Tokyo', ll: [35.68, 139.69] },
  { name: 'Sydney Smash', city: 'Sydney', ll: [-33.87, 151.21] },
]

const byName = Object.fromEntries(BURGERS.map((b) => [b.name, b]))

export default function WorldMap() {
  const root = useRef(null)
  const mapEl = useRef(null)
  const pinEls = useRef([])

  useEffect(() => {
    const map = L.map(mapEl.current, {
      zoomControl: true,
      scrollWheelZoom: false,
      worldCopyJump: true,
      minZoom: 1,
    }).setView([28, 5], 2)

    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
      subdomains: 'abcd',
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap &copy; CARTO',
    }).addTo(map)

    LOCATIONS.forEach((loc) => {
      const b = byName[loc.name]
      if (!b) return
      const icon = L.divIcon({
        className: 'bp-pin-wrap',
        // Leaflet positions `.bp-pin-wrap` itself via inline transform, so
        // scale/rotate for the entrance stagger live on this nested
        // `.bp-pin-inner` instead — animating it never fights Leaflet's own
        // translate3d positioning of the marker.
        html: '<span class="bp-pin-inner"><span class="bp-pin-ping"></span><span class="bp-pin-dot"></span></span>',
        iconSize: [22, 22],
        iconAnchor: [11, 11],
      })
      const m = L.marker(loc.ll, { icon }).addTo(map)
      const pinEl = m.getElement()
      if (pinEl) pinEls.current.push(pinEl)
      m.bindPopup(
        `<div class="bp-pop">
           <img src="${b.img}" alt="${b.name}" />
           <div class="bp-pop-body">
             <span class="bp-pop-name">${b.name}</span>
             <span class="bp-pop-meta">${loc.city} · ${b.country}</span>
           </div>
         </div>`,
        { className: 'bp-popup', closeButton: false, offset: [0, -4], maxWidth: 220 }
      )
      m.on('mouseover', () => m.openPopup())
      m.on('mouseout', () => m.closePopup())
      m.on('click', () => m.openPopup())
    })

    const t = setTimeout(() => map.invalidateSize(), 350)
    const onResize = () => map.invalidateSize()
    window.addEventListener('resize', onResize)

    return () => {
      clearTimeout(t)
      window.removeEventListener('resize', onResize)
      map.remove()
    }
  }, [])

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set('.map-panel', { opacity: 0 })
      const st = ScrollTrigger.create({
        trigger: '.map-panel',
        start: 'top 85%',
        once: true,
        onEnter: () => {
          gsap.to('.map-panel', { opacity: 1, duration: 1, ease: 'power2.out' })
          // pins drop in with a springy stagger once the panel has faded in
          const pins = pinEls.current
          const inners = pins.map((p) => p.querySelector('.bp-pin-inner')).filter(Boolean)
          gsap.set(inners, { scale: 0, rotate: -25 })
          gsap.to(pins, { opacity: 1, duration: 0.3, stagger: 0.06, delay: 0.5, ease: 'power1.out' })
          gsap.to(inners, {
            scale: 1,
            rotate: 0,
            duration: 0.6,
            stagger: 0.06,
            delay: 0.5,
            ease: 'back.out(2.4)',
          })
        },
      })
      return () => st.kill()
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section id="world-map" ref={root} className="bg-red w-full self relative overflow-clip">
      <div className="text-center space-y-[1vw] mb-[4vw] max-md:mb-[8vw]">
        <Eyebrow className="text-mustard -rotate-5 max-md:rotate-0 mx-auto uppercase text-stroke-180-mustard text-center text-[2.8vw] max-md:text-[8vw] font-modak leading-[.9]!">
          world tour
        </Eyebrow>
        <PopText
          as="h2"
          text="a burger in every city"
          className="text-stroke-180 text-center mx-auto leading-[.78]! text-beige heading300 uppercase w-[85%] max-md:w-full"
        />
      </div>

      <div className="map-panel relative mx-auto w-[88vw] max-md:w-[94vw] aspect-[2/1] max-md:aspect-[4/5] rounded-[2vw] max-md:rounded-[4vw] bg-beige border-[.4vw] max-md:border-[1.2vw] border-beige overflow-hidden shadow-[0_1.5vw_4vw_rgba(0,0,0,.25)]">
        <div ref={mapEl} className="bp-leaflet absolute inset-0 w-full h-full" />
      </div>

      <p className="text-center text-beige/90 font-mouse-memoirs uppercase tracking-wide text-[1.1vw] max-md:text-[4vw] mt-[2vw] max-md:mt-[5vw]">
        Hover a pin to taste the city · 10 cities, one obsession
      </p>
    </section>
  )
}
