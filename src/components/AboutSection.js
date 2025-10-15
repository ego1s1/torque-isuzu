export default function AboutSection() {
  return (
    <section id="about" className="bg-gray-100 py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          {/* About TORQUE ISUZU */}
          <div className="bg-white border border-gray-200 overflow-hidden shadow">
            <div className="h-48 bg-gray-100 flex items-center justify-center">
              <div className="text-center text-gray-500">
                <div className="w-16 h-16 mx-auto mb-2 bg-gray-300 flex items-center justify-center">
                  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z"/>
                  </svg>
                </div>
                <p className="text-xs">About Image</p>
              </div>
            </div>
            <div className="p-6 text-gray-900">
              <h3 className="text-xl font-semibold mb-4">About TORQUE ISUZU</h3>
              <p className="text-gray-700 text-sm leading-relaxed mb-6">
                Torque Isuzu is dedicated to serve global expertise with an Indian focus. 
                Our collaborative endeavour is to provide the best quality products and 
                services available and to ensure our customers peace of mind. Our sales 
                team are always on toes to provide best of our services to our valued customers.
              </p>
              <button className="btn-primary w-full">
                Explore
              </button>
            </div>
          </div>

          {/* Sales */}
          <div className="bg-white border border-gray-200 overflow-hidden shadow">
            <div className="h-48 bg-gray-100 flex items-center justify-center">
              <div className="text-center text-gray-500">
                <div className="w-16 h-16 mx-auto mb-2 bg-gray-300 flex items-center justify-center">
                  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z"/>
                  </svg>
                </div>
                <p className="text-xs">Sales Image</p>
              </div>
            </div>
            <div className="p-6 text-gray-900">
              <h3 className="text-xl font-semibold mb-4">Sales</h3>
              <p className="text-gray-700 text-sm leading-relaxed mb-6">
                Our expert sales team is dedicated to helping you find the perfect ISUZU 
                vehicle that meets your needs. We provide comprehensive product information, 
                competitive pricing, and exceptional customer service throughout your 
                buying journey.
              </p>
              <button className="btn-primary w-full">
                Explore
              </button>
            </div>
          </div>

          {/* Service */}
          <div className="bg-white border border-gray-200 overflow-hidden shadow">
            <div className="h-48 bg-gray-100 flex items-center justify-center">
              <div className="text-center text-gray-500">
                <div className="w-16 h-16 mx-auto mb-2 bg-gray-300 flex items-center justify-center">
                  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd"/>
                  </svg>
                </div>
                <p className="text-xs">Service Image</p>
              </div>
            </div>
            <div className="p-6 text-gray-900" id="services">
              <h3 className="text-xl font-semibold mb-4">Service</h3>
              <p className="text-gray-700 text-sm leading-relaxed mb-6">
                We provide top-notch, reliable service to our customers on a regular basis, 
                so that your Isuzu car stays intact and in its best condition. Our expert 
                maintenance and mechanical experts ensure to deliver highest quality 
                repairing and servicing for an all-round maintenance of your car.
              </p>
              <button className="btn-primary w-full">
                BOOK NOW
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}


