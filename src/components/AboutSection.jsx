import React from 'react'

export default function AboutSection() {
  return (
    <section id="about" className="py-16 bg-background-light/60 dark:bg-background-dark/40">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-center lg:gap-16">
          <div className="w-full lg:w-1/2">
            <div className="overflow-hidden rounded-xl shadow-lg">
              <div
                className="w-full h-0 pb-[66%] bg-center bg-no-repeat bg-cover"
                style={{ backgroundImage: `url('/image_assets/about-hero.jpg')` }}
              />
            </div>
          </div>
          <div className="w-full lg:w-1/2">
            <div className="flex flex-col gap-6">
              <h2 className="text-3xl font-extrabold tracking-tight">Crafting Soundscapes with Precision</h2>
              <p className="text-base text-gray-700 dark:text-gray-300">
                With over a decade of experience in audio engineering, I specialize in creating innovative audio plugins that enhance the creative process for musicians and sound designers. My philosophy is rooted in simplicity, functionality, and sonic excellence, ensuring that each tool is both intuitive and powerful.
              </p>
              <a
                href="#products"
                className="inline-flex w-fit items-center justify-center rounded-lg h-12 px-6 bg-primary text-white text-base font-bold hover:bg-primary/90 transition-colors"
              >
                Explore My Work
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
