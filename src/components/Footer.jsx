import React from 'react'

export default function Footer() {
  return (
    <footer className="bg-background-light dark:bg-background-dark border-t border-gray-200 dark:border-gray-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-wrap justify-center md:justify-start gap-x-6 gap-y-2 text-sm text-gray-500 dark:text-gray-400">
            <a className="hover:text-primary transition-colors" href="#privacy">Privacy Policy</a>
            <a className="hover:text-primary transition-colors" href="#terms">Terms of Service</a>
            <a className="hover:text-primary transition-colors" href="#contact">Contact Us</a>
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400">© 2025 Audio Plugins. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
