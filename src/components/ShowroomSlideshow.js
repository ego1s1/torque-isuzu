import { useEffect, useState } from 'react'
import Image from 'next/image'

function HeroSection({ slides = [] }) {
  const [index, setIndex] = useState(0)

  // Autoplay rotation
  useEffect(() => {
    if (!slides || slides.length === 0) return
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length)
    }, 4000)
    return () => clearInterval(id)
  }, [slides])

  return (
    <section id="home" className="relative h-[60vh] md:h-[70vh] overflow-hidden bg-black" aria-label="Showroom slideshow">
      <div className="absolute inset-0">
        {(slides || []).map((s, i) => (
          <Image
            key={typeof s === 'string' ? s : s.src}
            src={typeof s === 'string' ? s : s.src}
            alt={typeof s === 'string' ? 'Slide' : (s.alt || 'Slide')}
            fill
            className={`object-cover will-change-opacity transition-opacity duration-700 ease-in-out ${i === index ? 'opacity-100' : 'opacity-0'}`}
            priority={i === index}
          />
        ))}
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/10 to-black/40 pointer-events-none" />

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`w-2.5 h-2.5 rounded-full ${i === index ? 'bg-white' : 'bg-white/50'}`}
          />)
        )}
      </div>
    </section>
  )
}

export default HeroSection


