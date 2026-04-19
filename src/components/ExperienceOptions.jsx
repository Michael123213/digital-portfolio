import { useState, useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { MapPin, Calendar, ImageIcon, ExternalLink, ChevronRight, Briefcase } from 'lucide-react'

// Dummy Data
const experiences = [
  {
    company: 'Abigail Miller Law Office',
    role: 'Solo Front-End Developer / UI/UX Designer',
    location: 'Cebu City',
    period: '2026 – Present',
    type: 'Full-time',
    details: ['Developed responsive interfaces for legal service platforms', 'Built reusable components for inquiries', 'Integrated AI-assisted features'],
  },
  {
    company: 'NG KHAI DEVELOPMENT CORPORATION',
    role: 'IT Engineering Intern',
    location: 'Cebu City',
    period: '2025',
    type: 'Internship',
    details: ['Assisted with network setup and connectivity', 'Configured CCTV systems', 'Troubleshooted hardware issues'],
  }
]

// ── CONCEPT 1: GLOWING TIMELINE ──
function Concept1Timeline() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start center", "end center"] })
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"])

  return (
    <div ref={containerRef} className="relative max-w-4xl mx-auto py-20 px-4">
      {/* Background Line */}
      <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-white/5 -translate-x-1/2 rounded-full" />
      {/* Animated Glowing Line */}
      <motion.div 
        style={{ height: lineHeight }} 
        className="absolute left-8 md:left-1/2 top-0 w-1 bg-gradient-to-b from-blue-500 to-purple-500 -translate-x-1/2 rounded-full shadow-[0_0_15px_rgba(59,130,246,0.5)]" 
      />

      <div className="space-y-24">
        {experiences.map((exp, idx) => {
          const isEven = idx % 2 === 0
          return (
            <div key={idx} className="relative flex flex-col md:flex-row items-center justify-between w-full">
              {/* Glowing Dot */}
              <div className="absolute left-8 md:left-1/2 w-5 h-5 bg-[#050508] border-4 border-blue-500 rounded-full -translate-x-1/2 z-10 shadow-[0_0_10px_rgba(59,130,246,0.8)]" />
              
              {/* Content Card */}
              <motion.div 
                initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className={`w-full md:w-[45%] pl-20 md:pl-0 ${isEven ? 'md:pr-16 md:text-right' : 'md:pl-16 md:ml-auto'}`}
              >
                <div className="p-8 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md hover:bg-white/[0.05] transition-colors">
                  <span className="text-blue-400 font-bold tracking-widest text-xs uppercase">{exp.period}</span>
                  <h3 className="text-2xl font-bold text-white mt-2 mb-1">{exp.role}</h3>
                  <p className="text-slate-400 text-sm mb-4">{exp.company}</p>
                  <ul className={`space-y-2 text-sm text-slate-300 ${isEven ? 'md:flex md:flex-col md:items-end' : ''}`}>
                    {exp.details.map((d, i) => <li key={i}>• {d}</li>)}
                  </ul>
                </div>
              </motion.div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

// ── CONCEPT 2: SPOTLIGHT HOVER ──
function Concept2Spotlight() {
  const handleMouseMove = (e, cardId) => {
    const card = document.getElementById(cardId)
    if (!card) return
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    card.style.setProperty('--mouse-x', `${x}px`)
    card.style.setProperty('--mouse-y', `${y}px`)
  }

  return (
    <div className="max-w-4xl mx-auto py-20 px-4 space-y-8">
      {experiences.map((exp, idx) => {
        const cardId = `spotlight-card-${idx}`
        return (
          <div
            key={idx}
            id={cardId}
            onMouseMove={(e) => handleMouseMove(e, cardId)}
            className="group relative rounded-3xl bg-white/[0.02] border border-white/10 overflow-hidden"
          >
            {/* Spotlight Gradient */}
            <div 
              className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{
                background: `radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), rgba(139, 92, 246, 0.15), transparent 40%)`
              }}
            />
            {/* Border Spotlight */}
            <div 
              className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 border border-transparent"
              style={{
                mask: `linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)`,
                maskComposite: `exclude`,
                WebkitMask: `linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)`,
                WebkitMaskComposite: `xor`,
                background: `radial-gradient(400px circle at var(--mouse-x) var(--mouse-y), rgba(139, 92, 246, 0.8), transparent 40%) border-box`
              }}
            />

            <div className="relative p-10 z-10 flex flex-col md:flex-row gap-8 items-start">
              <div className="p-4 rounded-2xl bg-white/5 shrink-0">
                <Briefcase className="w-8 h-8 text-purple-400" />
              </div>
              <div className="flex-1">
                <h3 className="text-3xl font-bold text-white mb-2">{exp.role}</h3>
                <p className="text-lg text-purple-300 mb-6">{exp.company}</p>
                <div className="flex gap-4 mb-6 text-sm text-slate-400">
                  <span className="flex items-center gap-1"><Calendar className="w-4 h-4"/> {exp.period}</span>
                  <span className="flex items-center gap-1"><MapPin className="w-4 h-4"/> {exp.location}</span>
                </div>
                <ul className="space-y-3">
                  {exp.details.map((d, i) => (
                    <li key={i} className="text-slate-300 flex items-start gap-3">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-purple-500 shrink-0"/> {d}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

// ── CONCEPT 3: STICKY DECK ──
function Concept3Sticky() {
  return (
    <div className="max-w-4xl mx-auto py-20 px-4 pb-64">
      {experiences.map((exp, idx) => {
        return (
          <div 
            key={idx} 
            className="sticky top-32 pt-8"
            style={{ zIndex: idx }}
          >
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-[#0f0f16] border border-white/20 rounded-[2rem] p-12 shadow-[0_-10px_40px_rgba(0,0,0,0.5)]"
            >
              <div className="flex justify-between items-start mb-8">
                <div>
                  <span className="px-4 py-2 rounded-full bg-blue-500/10 text-blue-400 text-sm font-bold tracking-widest uppercase">{exp.type}</span>
                  <h3 className="text-4xl font-bold text-white mt-6 mb-2">{exp.role}</h3>
                  <p className="text-xl text-slate-400">{exp.company}</p>
                </div>
                <div className="text-right hidden md:block">
                  <p className="text-2xl font-light text-white">{exp.period}</p>
                  <p className="text-slate-500 mt-1">{exp.location}</p>
                </div>
              </div>
              
              <div className="h-px w-full bg-white/10 my-8" />
              
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {exp.details.map((d, i) => (
                  <li key={i} className="bg-white/5 rounded-xl p-4 text-slate-300 border border-white/5">
                    {d}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        )
      })}
    </div>
  )
}


export default function ExperienceOptions() {
  return (
    <div className="bg-[#050508] min-h-screen pt-20 space-y-40">
      
      <section>
        <div className="text-center mb-10 px-4">
          <h2 className="text-4xl font-bold text-white">Concept 1: <span className="text-blue-400">Glowing Timeline</span></h2>
          <p className="text-slate-400 mt-4">A classic, highly visual vertical timeline that draws the eye downward.</p>
        </div>
        <Concept1Timeline />
      </section>

      <div className="w-full h-px bg-white/10 max-w-7xl mx-auto" />

      <section>
        <div className="text-center mb-10 px-4">
          <h2 className="text-4xl font-bold text-white">Concept 2: <span className="text-purple-400">Spotlight Hover Cards</span></h2>
          <p className="text-slate-400 mt-4">Move your mouse over the cards below to see the interactive spotlight effect.</p>
        </div>
        <Concept2Spotlight />
      </section>

      <div className="w-full h-px bg-white/10 max-w-7xl mx-auto" />

      <section>
        <div className="text-center mb-10 px-4">
          <h2 className="text-4xl font-bold text-white">Concept 3: <span className="text-emerald-400">Sticky Deck of Cards</span></h2>
          <p className="text-slate-400 mt-4">Scroll down slowly. Notice how the second card slides OVER the first card and sticks to the top.</p>
        </div>
        <Concept3Sticky />
      </section>

    </div>
  )
}
