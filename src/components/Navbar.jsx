import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Menu, X } from 'lucide-react'

export default function Navbar({ tabs, activeTab, onTabChange }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false)
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const selectTab = (id) => {
    onTabChange(id)
    setMobileOpen(false)
  }

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5, ease: [0.19, 1, 0.22, 1] }}
        className={`fixed top-0 inset-x-0 z-50 w-full transition-all duration-500 ${
          scrolled
            ? 'bg-[#070914]/85 backdrop-blur-xl border-b border-white/15 shadow-[0_10px_35px_rgba(0,0,0,0.5),0_1px_20px_rgba(56,189,248,0.2)]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-4">
          <div className="grid grid-cols-2 md:grid-cols-3 items-center">

            {/* Left: Brand */}
            <div className="flex justify-start">
              <button
                onClick={() => selectTab('overview')}
                className="group flex items-center gap-2.5 text-white font-bold tracking-[0.2em] text-sm sm:text-base hover:text-sky-300 transition-colors whitespace-nowrap"
              >
                <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(56,189,248,0.9)] animate-pulse" />
                MICHAEL ANGELO
              </button>
            </div>

            {/* Center: Links (desktop) */}
            <div className="hidden lg:flex justify-center items-center gap-3 xl:gap-7">
              {tabs.map((item) => (
                <button
                  key={item.id}
                  onClick={() => selectTab(item.id)}
                  className={`px-2 py-2 text-sm font-semibold transition-colors relative group tracking-wide ${activeTab === item.id ? 'text-white' : 'text-slate-400 hover:text-white'}`}
                >
                  {item.label}
                  <span className={`absolute inset-x-2 -bottom-1 h-px bg-cyan-400 transition-transform origin-left duration-300 ease-out shadow-[0_0_8px_rgba(56,189,248,0.8)] ${activeTab === item.id ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} />
                </button>
              ))}
            </div>

            {/* Right: Resume + Hamburger */}
            <div className="flex justify-end items-center gap-3">
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2 bg-white text-slate-950 rounded-full text-xs sm:text-sm font-bold hover:bg-slate-100 transition-all duration-300 hover:scale-105 shadow-[0_0_25px_rgba(255,255,255,0.4)]"
              >
                Resume
              </a>

              {/* Hamburger — mobile only */}
              <button
                onClick={() => setMobileOpen((o) => !o)}
                className="lg:hidden p-2 rounded-lg bg-white/10 border border-white/15 text-white hover:bg-white/20 transition-all"
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
              onClick={() => setMobileOpen(false)}
            />

            {/* Drawer panel */}
            <motion.div
              key="drawer"
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.3, ease: [0.19, 1, 0.22, 1] }}
              className="fixed top-[72px] inset-x-4 z-50 rounded-2xl bg-[#0d0d14]/95 border border-white/10 backdrop-blur-xl shadow-2xl overflow-hidden lg:hidden"
            >
              <div className="flex flex-col py-3">
                {tabs.map((item, i) => (
                  <motion.button
                    key={item.id}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.25, delay: i * 0.05 }}
                    onClick={() => selectTab(item.id)}
                    className={`flex items-center justify-between px-6 py-4 text-base font-semibold transition-all ${activeTab === item.id ? 'bg-white/[0.08] text-white' : 'text-slate-300 hover:text-white hover:bg-white/[0.06]'}`}
                  >
                    {item.label}
                    {activeTab === item.id && <span className="text-cyan-300 text-xs tracking-widest uppercase">Active</span>}
                  </motion.button>
                ))}

                {/* Divider + Resume in drawer */}
                <div className="mx-6 my-2 h-px bg-white/[0.06]" />
                <div className="px-6 py-3">
                  <a
                    href="/resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-full py-3 bg-white text-black rounded-xl text-sm font-bold hover:bg-white/90 transition-all"
                  >
                    Download Resume
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
