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
import Services from './components/Services'
import AISystems from './components/AISystems'

const tabs = [
  { id: 'overview', label: 'Overview' },
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'ai-systems', label: 'AI Systems' },
  { id: 'services', label: 'Services' },
  { id: 'stack', label: 'Stack' },
  { id: 'experience', label: 'Experience' },
]

function Portfolio() {
  const [showIntro, setShowIntro] = useState(() => !sessionStorage.getItem('introSeen'))
  const [activeTab, setActiveTab] = useState('overview')
  const location = useLocation()

  const handleIntroComplete = () => {
    sessionStorage.setItem('introSeen', '1')
    setShowIntro(false)
  }

  useEffect(() => {
    const handleTabRequest = (event) => setActiveTab(event.detail)
    window.addEventListener('portfolio-tab', handleTabRequest)
    return () => window.removeEventListener('portfolio-tab', handleTabRequest)
  }, [])

  useEffect(() => {
    if (location.state?.tab && !showIntro) setActiveTab(location.state.tab)
  }, [location.state, showIntro])

  const activeContent = {
    overview: <Hero />,
    about: <About />,
    work: <Projects />,
    'ai-systems': <AISystems />,
    services: <Services />,
    stack: <Skills />,
    experience: <Experience />,
  }[activeTab]

  return (
    <div className="portfolio-shell relative h-dvh min-h-screen overflow-hidden bg-[#070913] text-white selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Global Ambient Lighting Overhead Canopy */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[1600px] h-[650px] bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(56,189,248,0.22),rgba(147,51,234,0.18),transparent_70%)] pointer-events-none z-0" />
      <div className="fixed top-24 left-1/2 -translate-x-1/2 w-[900px] h-[350px] bg-cyan-500/[0.12] blur-[140px] pointer-events-none z-0" />

      <AnimatePresence mode="wait">
        {showIntro && <WelcomeIntro key="intro" onComplete={handleIntroComplete} />}
      </AnimatePresence>

      {!showIntro && (
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
          className="relative z-10"
        >
          <Navbar tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />
          <div className="h-[calc(100dvh-76px)] min-h-0 overflow-y-auto overflow-x-hidden pt-[76px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.35, ease: [0.19, 1, 0.22, 1] }}
              >
                {activeContent}
              </motion.div>
            </AnimatePresence>
          </div>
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
