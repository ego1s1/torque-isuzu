export default function AboutSection() {
  return (
    <section id="about" className="bg-gray-100 py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          {/* About TORQUE ISUZU */}
          <div className="bg-white border border-gray-200 overflow-hidden shadow">
            <div className="h-48 bg-gray-100 flex items-center justify-center">
              <img src="/images/about/about.jpg" alt="About Torque Isuzu" className="h-full w-full object-cover" />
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
              <img src="/images/about/sales.jpg" alt="Sales" className="h-full w-full object-cover" />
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
              <img src="/images/about/service.jpg" alt="Service" className="h-full w-full object-cover" />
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


