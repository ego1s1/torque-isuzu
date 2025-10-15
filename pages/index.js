import Head from 'next/head'
import { useState } from 'react'
import Header from '../src/components/Header'
import HeroSection from '../src/components/ShowroomSlideshow'
import FloatingActions from '../src/components/FloatingActions'
import VehicleTabs from '../src/components/VehicleTabs'
import FeaturedVehicle from '../src/components/FeaturedVehicle'
import CompanyInfo from '../src/components/CompanyInfo'
import AboutSection from '../src/components/AboutSection'
import Footer from '../src/components/Footer'

export default function Home() {
  const [activeVehicle, setActiveVehicle] = useState('V-Cross')

  return (
    <>
      <Head>
        <title>Torque ISUZU - Never Stop</title>
        <meta name="description" content="Torque ISUZU Motors India - Premium vehicle dealership offering V-Cross, Hi-Lander, Mu-X, D-MAX and more." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen bg-gray-900">
        <Header />
        <main>
          <HeroSection />
          <VehicleTabs activeTab={activeVehicle} onChange={setActiveVehicle} />
          <FeaturedVehicle activeVehicle={activeVehicle} />
          <CompanyInfo />
          <AboutSection />
        </main>
        <Footer />
        <FloatingActions />
      </div>
    </>
  )
}
