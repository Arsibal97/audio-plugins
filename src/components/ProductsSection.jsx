import React from 'react'

const products = [
  {
    title: 'EchoMaster Pro',
    desc:
      'A versatile echo plugin with advanced controls for creating rich, spatial effects. Perfect for adding depth and character to vocals, instruments, and soundscapes. EchoMaster Pro offers a wide range of echo types, from classic tape echo to modern digital delays.',
    img: '/image_assets/product-echomaster.jpg',
  },
  {
    title: 'ToneSculptor EQ',
    desc:
      'A powerful equalizer with a clean, transparent sound. Features multiple bands, adjustable slopes, and a real-time spectrum analyzer for precise tone shaping.',
    img: '/image_assets/product-tonesculptor.jpg',
  },
  {
    title: 'Compressor X',
    desc:
      'A dynamic range compressor with a smooth, musical character. Ideal for controlling dynamics, adding punch, and enhancing the overall impact of your tracks.',
    img: '/image_assets/product-compressorx.jpg',
  },
  {
    title: 'Reverb Suite',
    desc:
      'A collection of high-quality reverbs, including plate, hall, and room, meticulously modeled to deliver realistic and immersive spatial effects.',
    img: '/image_assets/product-reverb.jpg',
  },
]

export default function ProductsSection() {
  return (
    <section id="products" className="bg-background-light dark:bg-background-dark py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold tracking-tight mb-8">Products</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {products.map((p) => (
            <div
              key={p.title}
              className="group rounded-lg border border-gray-200 dark:border-gray-800 bg-white/60 dark:bg-white/5 overflow-hidden shadow hover:shadow-lg transition-all duration-300"
            >
              <img
                src={p.img}
                alt={p.title}
                className="w-full h-74 object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="p-6">
                <h3 className="text-lg font-bold mb-2">{p.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}