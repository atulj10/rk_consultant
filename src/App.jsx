import React from 'react'
import siteContent from './data/siteContent.json'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import HeroSection from './components/sections/HeroSection'
import ServiceHighlights from './components/sections/ServiceHighlights'
import AboutSection from './components/sections/AboutSection'
import HowItWorks from './components/sections/HowItWorks'
import EquipmentMarquee from './components/sections/EquipmentMarquee'
import ShopWithUs from './components/sections/ShopWithUs'
import SeoContentSection from './components/sections/SeoContentSection'

function App() {
  return (
    <>
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[var(--color-primary)] focus:px-5 focus:py-3 focus:text-sm focus:font-semibold"
      >
        {siteContent.ui.skipToContent}
      </a>
      <Navbar />
      <main>
        <HeroSection />
        <ServiceHighlights />
        <AboutSection />
        <HowItWorks />
        <EquipmentMarquee />
        <ShopWithUs />
        <SeoContentSection />
      </main>
      <Footer />
    </>
  )
}

export default App
