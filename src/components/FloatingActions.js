export default function FloatingActions() {
  const scrollTo = (id) => {
    if (typeof window === 'undefined') return
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }
  const downloadBrochure = () => {
    if (typeof window === 'undefined') return
    window.open('/brochure.pdf', '_blank')
  }

  return (
    <div className="fixed z-50 right-2 sm:right-4 top-1/2 -translate-y-1/2 flex flex-col gap-3">
      <button
        onClick={() => scrollTo('services')}
        aria-label="Test Drive"
        className="btn-primary w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 p-0 rounded-md shadow-lg flex flex-col items-center justify-center gap-1 interactive"
      >
        <svg className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
          <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z"/>
          <path d="M3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H10a1 1 0 001-1V5a1 1 0 00-1-1H3zM14 7a1 1 0 00-1 1v6.05A2.5 2.5 0 0115.95 16H17a1 1 0 001-1V8a1 1 0 00-1-1h-3z"/>
        </svg>
        <span className="text-[10px] sm:text-xs leading-none">TEST DRIVE</span>
      </button>
      <button
        onClick={downloadBrochure}
        aria-label="Download Brochure"
        className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 p-0 rounded-md shadow-lg flex flex-col items-center justify-center gap-1 bg-white text-gray-900 hover:bg-gray-200 interactive"
      >
        <svg className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
          <path d="M3 3a1 1 0 011-1h12a1 1 0 011 1v6a1 1 0 11-2 0V4H6v5a1 1 0 11-2 0V3z"/>
          <path d="M10 12a1 1 0 011 1v2.586l1.293-1.293a1 1 0 111.414 1.414l-3.004 3.004a1 1 0 01-1.414 0L6.285 15.71a1 1 0 111.414-1.414L9 15.586V13a1 1 0 011-1z"/>
        </svg>
        <span className="text-[10px] sm:text-xs leading-none">DOWNLOAD</span>
      </button>
    </div>
  )
}


