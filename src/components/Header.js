import { useState } from 'react'
import Image from 'next/image'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMenuOpen(false)
  }

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div className="hover:drop-shadow-[0_0_8px_rgba(215,25,32,0.3)] transition-all duration-300 cursor-pointer">
              <Image src="/images/header.png" alt="Index Isuzu" width={160} height={40} priority />
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6 lg:space-x-8">
            <button 
              onClick={() => scrollToSection('home')}
              className="text-isuzu-red hover:text-isuzu-red-bright transition-colors"
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection('about')}
              className="text-isuzu-red hover:text-isuzu-red-bright transition-colors"
            >
              About Index
            </button>
            <button 
              onClick={() => scrollToSection('products')}
              className="text-isuzu-red hover:text-isuzu-red-bright transition-colors"
            >
              Products
            </button>
            <button 
              onClick={() => scrollToSection('services')}
              className="text-isuzu-red hover:text-isuzu-red-bright transition-colors"
            >
              Service Booking
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="text-isuzu-red hover:text-isuzu-red-bright transition-colors"
            >
              Contact Us
            </button>
            <button className="btn-primary interactive">
              GET A QUOTE
            </button>
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-gray-900 focus:outline-none interactive"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden py-4 border-t border-gray-200 bg-white">
            <div className="flex flex-col space-y-4">
              <button 
                onClick={() => scrollToSection('home')}
                className="text-isuzu-red hover:text-isuzu-red-bright transition-colors text-left"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection('about')}
                className="text-isuzu-red hover:text-isuzu-red-bright transition-colors text-left"
              >
                About Index
              </button>
              <button 
                onClick={() => scrollToSection('products')}
                className="text-isuzu-red hover:text-isuzu-red-bright transition-colors text-left"
              >
                Products
              </button>
              <button 
                onClick={() => scrollToSection('services')}
                className="text-isuzu-red hover:text-isuzu-red-bright transition-colors text-left"
              >
                Service Booking
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="text-isuzu-red hover:text-isuzu-red-bright transition-colors text-left"
              >
                Contact Us
              </button>
              <button className="btn-primary w-fit">
                GET A QUOTE
              </button>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}


