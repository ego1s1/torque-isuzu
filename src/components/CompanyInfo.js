export default function CompanyInfo() {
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

          {/* Right Content - Company Image */}
          <div className="relative">
            <div className="bg-gray-100 h-96 flex items-center justify-center">
              <div className="text-center text-gray-500">
                <div className="w-24 h-24 mx-auto mb-4 bg-gray-300 flex items-center justify-center">
                  <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z"/>
                  </svg>
                </div>
                <p className="text-sm">Team/Facility Image</p>
                <p className="text-xs text-gray-400">Replace with company photo</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}


