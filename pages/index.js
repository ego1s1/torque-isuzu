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
import dynamic from 'next/dynamic'
const ContactSection = dynamic(() => import('../src/components/ContactSection'), { ssr: false })

export default function Home({ heroSlides = [], familySlides = [] }) {
  const [activeVehicle, setActiveVehicle] = useState('V-Cross')

  return (
    <>
      <Head>
        <title>Index Isuzu - Never Stop</title>
        <meta name="description" content="Index Isuzu Motors India - Premium vehicle dealership offering V-Cross, Hi-Lander, Mu-X, D-MAX and more." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        
        {/* Favicon */}
        <link rel="icon" href="/images/favicons/favicon.ico" />
        <link rel="icon" type="image/png" sizes="32x32" href="/images/favicons/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/images/favicons/favicon-16x16.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/images/favicons/apple-touch-icon.png" />
        <link rel="manifest" href="/images/favicons/site.webmanifest" />
        
        {/* Theme colors */}
        <meta name="theme-color" content="#D71920" />
        <meta name="msapplication-TileColor" content="#D71920" />
      </Head>

      <div className="min-h-screen bg-gray-900">
        <Header />
        <main>
          <HeroSection slides={heroSlides} />
          <VehicleTabs activeTab={activeVehicle} onChange={setActiveVehicle} />
          <FeaturedVehicle activeVehicle={activeVehicle} />
          <CompanyInfo slides={familySlides} />
          <AboutSection />
          <ContactSection />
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
