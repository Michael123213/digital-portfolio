import { useState, useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'motion/react'

// Components (to be created)
import Navbar from './components/Navbar'
import WelcomeIntro from './components/WelcomeIntro'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Skills from './components/Skills'
import About from './components/About'
import Contact from './components/Contact'
import ProjectDetail from './components/ProjectDetail'

function Portfolio() {
  const [showIntro, setShowIntro] = useState(() => !sessionStorage.getItem('introSeen'))
  const location = useLocation()

  const handleIntroComplete = () => {
    sessionStorage.setItem('introSeen', '1')
    setShowIntro(false)
  }

  useEffect(() => {
    if (location.state?.scrollTo && !showIntro) {
      const el = document.getElementById(location.state.scrollTo)
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 80)
      }
    }
  }, [location.state, showIntro])

  return (
    <div className="relative min-h-screen bg-[#0a0a0f] text-white">
      <AnimatePresence mode="wait">
        {showIntro && <WelcomeIntro key="intro" onComplete={handleIntroComplete} />}
      </AnimatePresence>

      {!showIntro && (
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
        >
          <Navbar />
          <Hero />
          <Experience />
          <Projects />
          <Skills />
          <About />
          <Contact />
        </motion.main>
      )}
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Portfolio />} />
      <Route path="/project/:id" element={<ProjectDetail />} />
    </Routes>
  )
}

export default App
