import React from 'react'

const heroBg = '/image_assets/hero-bg.jpg'

export default function HeroSection() {
  return (
    <section id="hero" aria-label="Hero">
      <div className="relative h-[60vh] min-h-[400px] md:h-screen md:min-h-[600px] flex items-center justify-center text-white">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${heroBg})` }} />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 flex flex-col items-center gap-6 text-center px-4">
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter max-w-4xl">Crafting Sound, Shaping Reality</h1>
          <p className="text-lg md:text-xl max-w-2xl text-gray-200">
            Explore our suite of professional audio plugins, meticulously engineered to elevate your sound design and music production.
          </p>
          <a href="#products" className="inline-flex items-center justify-center h-12 px-6 text-base font-bold bg-primary text-white rounded-lg hover:bg-primary/90 transition-all duration-300 transform hover:scale-105">
            Explore Plugins
          </a>
        </div>
      </div>
    </section>
  )
}
