import React from 'react'

const posts = [
  {
    title: 'Mastering Techniques for Modern Music',
    excerpt:
      "Explore advanced mastering techniques to enhance your music's clarity and impact, ensuring it stands out in today's competitive landscape.",
    img: '/image_assets/blog-1.jpg',
  },
  {
    title: 'Tips for Mixing Vocals',
    excerpt:
      'Learn essential tips for mixing vocals, including EQ, compression, and effects, to achieve a professional and polished sound.',
    img: '/image_assets/blog-2.jpg',
  },
  {
    title: 'Plugin Updates and Enhancements',
    excerpt:
      'Stay informed about the latest updates and enhancements to our audio plugins, designed to improve your workflow and creativity.',
    img: '/image_assets/blog-3.jpg',
  },
  {
    title: 'Sound Design for Film and Games',
    excerpt:
      'Discover techniques for creating immersive soundscapes for film and games, using our plugins to craft unique and impactful audio experiences.',
    img: '/image_assets/blog-4.jpg',
  },
  {
    title: 'Optimizing Your Studio Setup',
    excerpt:
      'Get advice on optimizing your studio setup for better acoustics and workflow, ensuring a productive and efficient creative environment.',
    img: '/image_assets/blog-5.jpg',
  },
  {
    title: 'The Art of Music Production',
    excerpt:
      'Delve into the art of music production, from songwriting to final mix, with insights and tips to elevate your creative process.',
    img: '/image_assets/blog-6.jpg',
  },
]

export default function BlogSection() {
  return (
    <section id="blog" className="py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold tracking-tight mb-8">Latest News</h2>
        <div className="grid gap-8 md:grid-cols-2">
          {posts.map((p) => (
            <article
              key={p.title}
              className="group relative flex flex-col md:flex-row items-center gap-6 transition-transform duration-300 ease-in-out hover:-translate-y-1"
            >
              <div className="md:w-1/2 lg:w-2/5 overflow-hidden rounded-lg">
                <div
                  className="w-full h-0 pb-[56%] bg-cover bg-center transition-transform duration-300 ease-in-out group-hover:scale-105"
                  style={{ backgroundImage: `url(${p.img})` }}
                />
              </div>
              <div className="md:w-1/2 lg:w-3/5">
                <h3 className="text-2xl font-bold mb-2">{p.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{p.excerpt}</p>
                <a className="inline-block mt-4 text-primary font-semibold hover:underline" href="#">Read more →</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
