export default function VehicleTabs({ activeTab, onChange }) {

  const vehicles = ['V-Cross', 'Hi-Lander', 'Mu-X', 'D-MAX', 'S-CAB', 'S-CAB Z']

  return (
    <section id="products" className="bg-isuzu-red py-4">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap justify-center gap-2 md:gap-8">
          {vehicles.map((vehicle) => (
            <button
              key={vehicle}
              onClick={() => onChange(vehicle)}
              className={`px-4 md:px-8 py-3 text-sm md:text-base font-medium transition-all ${
                activeTab === vehicle
                  ? 'bg-white text-isuzu-red shadow-lg'
                  : 'text-white hover:bg-isuzu-red-dark'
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


