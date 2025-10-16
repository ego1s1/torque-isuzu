import { useState, useEffect } from 'react'
import Image from 'next/image'

export default function CompanyInfo({ slides = [] }) {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-gray-900 space-y-6">
            <h2 className="text-3xl md:text-4xl font-light text-gray-900">
              THE TORQUE ISUZU FAMILY
            </h2>

            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                With every delivery, we provide top-notch and timely services to all our 
                customers. We are available 24/7 for all your queries with prompt and clear 
                response so that there is an establishment of efficient communication and 
                transparency.
              </p>

              <p>
                All our services are provided by expert mechanics and technicians who are 
                experienced in the field and dedicated to offer their best to their customers. 
                We are equipped with premium quality, state-of-the-art facilities to provide 
                the best driving and ownership experience to our customers.
              </p>

              <p>
                As an Isuzu owner, you are heartily welcome to the Torque Isuzu Family, one 
                of Isuzu's biggest dealership! With us, you are bound to experience the 
                best of Isuzu.
              </p>
            </div>

            <button className="btn-primary mt-6">
              KNOW MORE
            </button>
          </div>

          <div className="relative h-96 bg-gray-100 overflow-hidden">
            <FamilySlideshow slides={slides} />
          </div>
        </div>
      </div>
    </section>
  )
}

function FamilySlideshow({ slides = [] }) {
  const hasSlides = slides && slides.length > 0
  const [idx, setIdx] = useState(0)
  useEffect(() => {
    if (!hasSlides) return
    const id = setInterval(() => setIdx((p) => (p + 1) % slides.length), 5000)
    return () => clearInterval(id)
  }, [hasSlides, slides])
  const prev = () => hasSlides && setIdx((p) => (p - 1 + slides.length) % slides.length)
  const next = () => hasSlides && setIdx((p) => (p + 1) % slides.length)

  return (
    <div className="absolute inset-0">
      {hasSlides ? (
        slides.map((src, i) => (
          <Image key={src} src={src} alt="Family" fill className={`object-cover transition-opacity duration-500 ${i === idx ? 'opacity-100' : 'opacity-0'}`} priority={i===idx} />
        ))
      ) : (
        <div className="w-full h-full flex items-center justify-center text-gray-400">Add images to /public/images/family</div>
      )}
      <div className="absolute inset-y-0 left-0 flex items-center px-2">
        <button aria-label="Previous" onClick={prev} className="bg-black/40 hover:bg-black/60 text-white w-8 h-8 grid place-items-center">
          <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M12.707 15.707a1 1 0 01-1.414 0l-5-5a1 1 0 010-1.414l5-5a1 1 0 111.414 1.414L8.414 10l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd"/></svg>
        </button>
      </div>
      <div className="absolute inset-y-0 right-0 flex items-center px-2">
        <button aria-label="Next" onClick={next} className="bg-black/40 hover:bg-black/60 text-white w-8 h-8 grid place-items-center">
          <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M7.293 4.293a1 1 0 011.414 0l5 5a1 1 0 010 1.414l-5 5a1 1 0 11-1.414-1.414L11.586 10 7.293 5.707a1 1 0 010-1.414z" clipRule="evenodd"/></svg>
        </button>
      </div>
    </div>
  )
}


