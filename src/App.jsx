import React from 'react'
import Header from './components/Header.jsx'
import HeroSection from './components/HeroSection.jsx'
import ProductsSection from './components/ProductsSection.jsx'
import TestimonialsSection from './components/TestimonialsSection.jsx'
import SupportSection from './components/SupportSection.jsx'
import CommunitySection from './components/CommunitySection.jsx'
import Footer from './components/Footer.jsx'
import AboutSection from './components/AboutSection.jsx'
import BlogSection from './components/BlogSection.jsx'

export default function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <HeroSection />
        <ProductsSection />
        <TestimonialsSection />
        <AboutSection />
        <BlogSection />
        <SupportSection />
        <CommunitySection />
      </main>
      <Footer />
    </div>
  )
}
