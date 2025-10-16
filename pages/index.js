import Head from 'next/head'
import fs from 'fs'
import path from 'path'
import { useState } from 'react'
import Header from '../src/components/Header'
import HeroSection from '../src/components/ShowroomSlideshow'
import FloatingActions from '../src/components/FloatingActions'
import VehicleTabs from '../src/components/VehicleTabs'
import FeaturedVehicle from '../src/components/FeaturedVehicle'
import CompanyInfo from '../src/components/CompanyInfo'
import AboutSection from '../src/components/AboutSection'
import Footer from '../src/components/Footer'

export default function Home({ heroSlides = [], familySlides = [] }) {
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
          <HeroSection slides={heroSlides} />
          <VehicleTabs activeTab={activeVehicle} onChange={setActiveVehicle} />
          <FeaturedVehicle activeVehicle={activeVehicle} />
          <CompanyInfo slides={familySlides} />
          <AboutSection />
        </main>
        <Footer onSelectModel={(model) => setActiveVehicle(model)} />
        <FloatingActions />
      </div>
    </>
  )
}

export async function getStaticProps() {
  const exts = new Set(['.jpg', '.jpeg', '.png', '.webp'])
  const heroDir = path.join(process.cwd(), 'public', 'images', 'hero')
  const familyDir = path.join(process.cwd(), 'public', 'images', 'family')

  const readDirSafe = (dir) => {
    try {
      return fs
        .readdirSync(dir)
        .filter((f) => exts.has(path.extname(f).toLowerCase()))
        .map((f) => path.posix.join('/images', path.basename(dir), f))
    } catch {
      return []
    }
  }

  const heroSlides = readDirSafe(heroDir)
  const familySlides = readDirSafe(familyDir)

  return { props: { heroSlides, familySlides } }
}
