import { useState, useEffect } from 'react'
import { motion } from 'motion/react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { name: 'About', id: 'hero' },
    { name: 'Experience', id: 'experience' },
    { name: 'Projects', id: 'projects' },
    { name: 'Skills', id: 'skills' },
    { name: 'Achievements', id: 'leadership' },
    { name: 'Contact', id: 'contact' },
  ]

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.5, ease: [0.19, 1, 0.22, 1] }}
      className={`fixed top-0 inset-x-0 z-50 w-full transition-all duration-500 ${
        scrolled 
          ? 'bg-[#0a0a0f]/90 backdrop-blur-xl border-b border-white/10 shadow-lg'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-4">
        <div className="grid grid-cols-2 md:grid-cols-3 items-center">
          {/* Left: Brand */}
          <div className="flex justify-start">
            <button 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="text-white font-bold tracking-[0.2em] text-sm sm:text-base hover:text-blue-400 transition-colors whitespace-nowrap"
            >
              MICHAEL ANGELO
            </button>
          </div>

          {/* Center: Links (Hidden on small screens) */}
          <div className="hidden md:flex justify-center items-center gap-4 lg:gap-8">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => scrollTo(item.id)}
                className="px-2 py-2 text-sm font-semibold text-slate-300 hover:text-white transition-colors relative group tracking-wide"
              >
                {item.name}
                <span className="absolute inset-x-2 -bottom-1 h-px bg-blue-500 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300 ease-out" />
              </button>
            ))}
          </div>

        {/* Right: Resume Button */}
        <div className="flex justify-end">
          <a 
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2 bg-white text-black rounded-full text-xs sm:text-sm font-bold hover:bg-white/90 transition-all duration-300 hover:scale-105 shadow-[0_0_20px_rgba(255,255,255,0.2)]"
          >
            Resume
          </a>
        </div>
        </div>
      </div>
    </motion.nav>
  )
}
