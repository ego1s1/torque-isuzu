export default function VehicleTabs({ activeTab, onChange }) {

  const vehicles = ['V-Cross', 'Hi-Lander', 'Mu-X', 'D-MAX', 'S-CAB', 'S-CAB Z']

  return (
    <section id="products" className="bg-isuzu-red py-4">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap justify-center gap-2 md:gap-6 lg:gap-8">
          {vehicles.map((vehicle) => (
            <button
              key={vehicle}
              onClick={() => onChange(vehicle)}
              className={`px-3 md:px-6 lg:px-8 py-2.5 md:py-3 text-sm md:text-base font-medium transition-all duration-300 ease-in-out transform hover:scale-105 ${
                activeTab === vehicle
                  ? 'bg-white text-isuzu-red shadow-lg scale-105'
                  : 'text-white hover:bg-isuzu-red-dark hover:shadow-md'
              }`}
            >
              {vehicle}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}


