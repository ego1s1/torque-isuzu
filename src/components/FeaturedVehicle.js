import Image from 'next/image'
import { useEffect, useState } from 'react'

const vehicleData = {
  'V-Cross': {
    title: 'V-Cross',
    description:
      'Experience the perfect blend of power, performance, and reliability with the ISUZU V-Cross. Built for adventure and designed for excellence.',
    image: '/images/vehicles/v-cross.jpg'
  },
  'Hi-Lander': {
    title: 'Hi-Lander',
    description:
      'Versatile and capable for every journey, delivering comfort and utility you can count on.',
    image: '/images/vehicles/hi-lander.jpg'
  },
  'Mu-X': {
    title: 'Mu-X',
    description:
      'Premium SUV comfort with robust capability — ready for family and adventure alike.',
    image: '/images/vehicles/mu-x.jpg'
  },
  'D-MAX': {
    title: 'D-MAX',
    description:
      'Built tough for business and beyond, engineered for durability and efficiency.',
    image: '/images/vehicles/d-max.jpg'
  },
  'S-CAB': {
    title: 'S-CAB',
    description:
      'Smart utility with dependable performance to keep your work moving forward.',
    image: '/images/vehicles/s-cab.jpg'
  },
  'S-CAB Z': {
    title: 'S-CAB Z',
    description:
      'Style and substance in a hardworking package, designed for modern businesses.',
    image: '/images/vehicles/s-cab-z.jpg'
  }
}

export default function FeaturedVehicle({ activeVehicle = 'V-Cross' }) {
  const vehicle = vehicleData[activeVehicle] || vehicleData['V-Cross']
  const [isAnimating, setIsAnimating] = useState(false)
  const [currentVehicle, setCurrentVehicle] = useState(vehicle)

  useEffect(() => {
    if (activeVehicle !== currentVehicle.title) {
      setIsAnimating(true)
      
      // Start exit animation
      setTimeout(() => {
        setCurrentVehicle(vehicleData[activeVehicle] || vehicleData['V-Cross'])
        setIsAnimating(false)
      }, 200) // Half of the total animation duration
    }
  }, [activeVehicle, currentVehicle.title])

  return (
    <section className="relative bg-black h-[20rem] md:h-[24rem] overflow-hidden">
      <div className="absolute inset-y-0 right-0 w-full md:w-[60vw] clip-slant-left z-0">
        <div className={`relative w-full h-full transition-all duration-600 ease-in-out ${
          isAnimating ? 'opacity-0 scale-105' : 'opacity-100 scale-100'
        }`}>
          <Image
            key={currentVehicle.image}
            src={currentVehicle.image}
            alt={currentVehicle.title}
            fill
            className="object-cover"
            priority
          />
        </div>
      </div>

      <div className="container mx-auto px-0 md:px-0 relative z-10 h-full">
        <div className="grid md:grid-cols-2 gap-0 items-stretch h-full">
          <div className={`text-white space-y-6 px-4 md:px-8 flex flex-col justify-center transition-all duration-600 ease-in-out ${
            isAnimating ? 'opacity-0 translate-x-[-20px]' : 'opacity-100 translate-x-0'
          }`}>
            <div className="space-y-2">
              <p className="text-gray-300 text-lg transition-all duration-400 delay-100">ISUZU</p>
              <h2 className={`text-4xl md:text-6xl font-light tracking-wide transition-all duration-500 delay-200 ${
                isAnimating ? 'translate-y-[-10px] opacity-0' : 'translate-y-0 opacity-100'
              }`}>
                {currentVehicle.title}
              </h2>
            </div>

            <p className={`text-gray-200 text-lg leading-relaxed transition-all duration-500 delay-300 ${
              isAnimating ? 'translate-y-[10px] opacity-0' : 'translate-y-0 opacity-100'
            }`}>
              {currentVehicle.description}
            </p>

            <div className={`flex flex-col sm:flex-row gap-4 pt-4 transition-all duration-500 delay-400 ${
              isAnimating ? 'translate-y-[20px] opacity-0' : 'translate-y-0 opacity-100'
            }`}>
              <button className="border border-white text-white px-6 py-2 font-medium transition-all hover:bg-white hover:text-gray-900 flex items-center justify-center gap-2">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z"/>
                </svg>
                TEST DRIVE
              </button>
              <button className="btn-primary">
                BOOK NOW
              </button>
            </div>
          </div>

          <div className="md:col-start-2" />
        </div>
      </div>
    </section>
  )
}


