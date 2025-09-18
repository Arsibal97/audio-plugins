import React from 'react'

const testimonials = [
  {
    quote:
      "These plugins have become essential tools in my studio. The quality and versatility are unmatched.",
    author: 'Alex Rossi — Grammy-Winning Producer',
    img: '/image_assets/testimonial-alex.jpg',
  },
  {
    quote:
      "I'm blown away by the warmth and character these plugins add to my mixes. They're a game-changer.",
    author: 'Isabella Moreau — Film Composer',
    img: '/image_assets/testimonial-isabella.jpg',
  },
  {
    quote:
      'The precision and control I get with these plugins are incredible. They\'ve elevated my productions to a new level.',
    author: 'Ethan Blake — Electronic Music Producer',
    img: '/image_assets/testimonial-ethan.jpg',
  },
  {
    quote:
      'I love the intuitive interface and the powerful sound shaping capabilities. These plugins are a must-have.',
    author: 'Olivia Chen — Indie Artist',
    img: '/image_assets/testimonial-olivia.jpg',
  },
]

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold tracking-tight mb-8">What the Pros Say</h2>
        <div className="grid gap-8 md:grid-cols-2">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="flex flex-col-reverse overflow-hidden rounded-lg bg-white/60 dark:bg-white/5 shadow-sm transition-shadow duration-300 hover:shadow-lg sm:flex-row"
            >
              <div className="flex flex-1 flex-col justify-center p-6 lg:p-8">
                <blockquote className="text-lg italic">“{t.quote}”</blockquote>
                <footer className="mt-4 text-sm text-gray-600 dark:text-gray-300">{t.author}</footer>
              </div>
              <div
                className="aspect-square w-full bg-cover bg-center sm:w-1/3"
                style={{ backgroundImage: `url(${t.img})` }}
                aria-hidden="true"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
