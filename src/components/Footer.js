export default function Footer({ onSelectModel }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const scrollToId = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  const goToModel = (modelKey) => {
    if (typeof onSelectModel === 'function') onSelectModel(modelKey)
    scrollToId('products')
  }

  return (
    <footer id="footer" className="bg-black text-white py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-isuzu-red">Index Isuzu</h3>
            <ul className="space-y-2 text-gray-300">
              <li><button onClick={() => scrollToId('about')} className="hover:text-white transition-colors">About Us</button></li>
              <li><button onClick={() => scrollToId('services')} className="hover:text-white transition-colors">Our Services</button></li>
              <li><a href="#" className="hover:text-white transition-colors">Career</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms & Conditions</a></li>
            </ul>
          </div>

          {/* Vehicle Models */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-isuzu-red">Our Vehicles</h3>
            <ul className="space-y-2 text-gray-300">
              <li><button onClick={() => goToModel('V-Cross')} className="hover:text-white transition-colors">V-Cross</button></li>
              <li><button onClick={() => goToModel('Hi-Lander')} className="hover:text-white transition-colors">Hi-Lander</button></li>
              <li><button onClick={() => goToModel('Mu-X')} className="hover:text-white transition-colors">Mu-X</button></li>
              <li><button onClick={() => goToModel('D-MAX')} className="hover:text-white transition-colors">D-MAX Super Strong</button></li>
              <li><button onClick={() => goToModel('S-CAB')} className="hover:text-white transition-colors">D-MAX S-CAB</button></li>
            </ul>
          </div>

          {/* Quick Actions */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-isuzu-red">Quick Actions</h3>
            <ul className="space-y-2 text-gray-300">
              <li><a href="tel:9004033349" className="hover:text-white transition-colors">Test Drive Booking</a></li>
              <li><button onClick={() => scrollToId('services')} className="hover:text-white transition-colors">Service Booking</button></li>
              <li><a href="mailto:Venkatesh@indexisuzu.in" className="hover:text-white transition-colors">Send Email</a></li>
              <li><a href="tel:9004033349" className="hover:text-white transition-colors">Call Now</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-isuzu-red">Contact Info</h3>
            <div className="space-y-3 text-gray-300 text-sm">
              <div>
                <p className="flex items-start gap-2">
                  <svg className="w-4 h-4 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/>
                  </svg>
                  <a href="https://maps.app.goo.gl/YPwzAkSr3Nk1R8XR9" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                    SH-8/9 Bldg 4-A, Avirahi Homes, Link Road, Near Sardar Vallabh Bhai Patel Poly Tech, Borivali West, Mumbai, Mumbai Suburban, Maharashtra, 400103
                  </a>
                </p>
              </div>
              <div>
                <p className="flex items-center gap-2">
                  <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
                  </svg>
                  <a href="mailto:Venkatesh@indexisuzu.in" className="hover:text-white transition-colors">
                    Venkatesh@indexisuzu.in
                  </a>
                </p>
              </div>
              <div>
                <p className="flex items-center gap-2">
                  <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/>
                  </svg>
                  <a href="tel:9004033349" className="hover:text-white transition-colors">
                    90040 33349
                  </a>
                </p>
              </div>
            </div>

            <div className="flex gap-4 mt-6">
              <a href="https://www.facebook.com/indexisuzu" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M22 12.07C22 6.48 17.52 2 11.93 2 6.34 2 1.86 6.48 1.86 12.07c0 4.99 3.65 9.13 8.43 9.93v-7.02H7.9v-2.91h2.39V9.41c0-2.36 1.4-3.66 3.55-3.66 1.03 0 2.12.18 2.12.18v2.33h-1.2c-1.18 0-1.55.73-1.55 1.48v1.78h2.64l-.42 2.91h-2.22V22c4.78-.8 8.43-4.94 8.43-9.93z"/>
                </svg>
              </a>
              <a href="https://www.instagram.com/indexisuzu/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm0 2a3 3 0 00-3 3v10a3 3 0 003 3h10a3 3 0 003-3V7a3 3 0 00-3-3H7zm5 3a5 5 0 110 10 5 5 0 010-10zm0 2.2a2.8 2.8 0 100 5.6 2.8 2.8 0 000-5.6zM18 6.5a1 1 0 110 2 1 1 0 010-2z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            COPYRIGHT © 2025 Index Commercial Vehicles Pvt. Ltd. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}


