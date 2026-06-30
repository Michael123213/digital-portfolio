import { useRef, useState } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react'
import { MapPin, Calendar, ExternalLink, ImageIcon, X, ChevronLeft, ChevronRight, ImageOff } from 'lucide-react'
import { ImageWithFallback } from './ImageWithFallback'
import ConstellationBackground from './ConstellationBackground'

// ── GALLERY MODAL ──────────────────────────────────────────────────────────────
function GalleryModal({ isOpen, onClose, photos, title }) {
  const [currentIndex, setCurrentIndex] = useState(0)
  if (!isOpen) return null

  const handleNext = (e) => { e.stopPropagation(); setCurrentIndex((p) => (p + 1) % photos.length) }
  const handlePrev = (e) => { e.stopPropagation(); setCurrentIndex((p) => (p - 1 + photos.length) % photos.length) }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-xl p-4 md:p-8"
        onClick={onClose}
      >
        <button onClick={onClose} className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors z-50">
          <X className="w-6 h-6" />
        </button>
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }} transition={{ type: 'spring', bounce: 0, duration: 0.4 }}
          className="relative w-full max-w-5xl aspect-[16/9] bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden shadow-2xl flex flex-col"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="absolute top-0 left-0 right-0 p-4 bg-gradient-to-b from-black/80 to-transparent z-10">
            <h3 className="text-white font-semibold">{title}</h3>
            <p className="text-slate-400 text-sm">{currentIndex + 1} of {photos.length}</p>
          </div>
          <div className="relative flex-1">
            <AnimatePresence mode="wait">
              <motion.div key={currentIndex} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }} className="absolute inset-0">
                <ImageWithFallback src={photos[currentIndex]} alt={`${title} ${currentIndex + 1}`} className="w-full h-full object-contain" />
              </motion.div>
            </AnimatePresence>
          </div>
          {photos.length > 1 && (
            <>
              <button onClick={handlePrev} className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/50 hover:bg-black/80 text-white border border-white/10 backdrop-blur-md transition-all z-20"><ChevronLeft className="w-6 h-6" /></button>
              <button onClick={handleNext} className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/50 hover:bg-black/80 text-white border border-white/10 backdrop-blur-md transition-all z-20"><ChevronRight className="w-6 h-6" /></button>
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 px-4 py-2 rounded-full bg-black/50 backdrop-blur-md border border-white/10 z-20">
                {photos.map((_, idx) => (
                  <button key={idx} onClick={() => setCurrentIndex(idx)} className={`w-2 h-2 rounded-full transition-all ${idx === currentIndex ? 'bg-blue-400 w-4' : 'bg-white/30 hover:bg-white/50'}`} />
                ))}
              </div>
            </>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

// ── DATA ───────────────────────────────────────────────────────────────────────
const experiences = [
  {
    company: 'Abigail Miller Law Office',
    role: 'AI Automation & Web Developer',
    location: 'millerlawoffice.me',
    period: 'Early 2026',
    type: 'Freelance',
    color: 'purple',
    dotColor: 'bg-purple-500',
    dotGlow: 'shadow-[0_0_16px_4px_rgba(139,92,246,0.6)]',
    accentText: 'text-purple-400',
    accentBorder: 'border-purple-500/30',
    lineColor: 'from-purple-500/60',
    logo: null,
    photos: [],
    website: 'https://millerlawoffice.me/',
    tech: ['Next.js', 'Groq', 'Llama', 'Tailwind CSS', 'Vercel'],
    details: [
      'Designed, built, and deployed a complete marketing website for a law practice — owned the project end to end from UI/UX design through production deployment',
      'Engineered an in-browser AI legal assistant powered by Groq/Llama, designed to answer general questions about the firm and its services',
      'Implemented system-prompt guardrails so the assistant stays within scope and declines to give actual legal advice — addressing a key compliance and liability requirement for a law practice',
      'Handled the full delivery pipeline: UI/UX design, front-end development, domain/DNS setup, and Vercel deployment',
    ],
  },
  {
    company: 'NG KHAI DEVELOPMENT CORPORATION',
    role: 'IT Engineering Intern',
    location: 'Cebu City, Philippines',
    period: '2025',
    type: 'Internship',
    color: 'blue',
    dotColor: 'bg-blue-500',
    dotGlow: 'shadow-[0_0_16px_4px_rgba(59,130,246,0.6)]',
    accentText: 'text-blue-400',
    accentBorder: 'border-blue-500/30',
    lineColor: 'from-blue-500/60',
    logo: null,
    photos: [],
    website: null,
    tech: ['Network Administration', 'CCTV Systems', 'Hardware Troubleshooting', 'Microsoft Visio'],
    details: [
      'Assisted with network setup and office connectivity support across multiple departments',
      'Installed and configured CCTV systems for security monitoring',
      'Troubleshooted and repaired desktop and laptop hardware issues',
      'Prepared process flow diagrams and organizational charts for audit support',
    ],
  },
]

// ── TIMELINE CARD ──────────────────────────────────────────────────────────────
function TimelineCard({ exp, index, onOpenModal }) {
  return (
    <div className="relative flex gap-8 md:gap-14">

      {/* Timeline dot + connector */}
      <div className="relative flex flex-col items-center flex-shrink-0">
        {/* Dot */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2, type: 'spring', bounce: 0.4 }}
          className={`relative z-10 mt-10 w-4 h-4 rounded-full ${exp.dotColor} ${exp.dotGlow} flex-shrink-0`}
        />
      </div>

      {/* Ghost border + Card */}
      <motion.div
        initial={{ opacity: 0, x: 60 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1], delay: 0.1 }}
        className="relative flex-1 mb-16"
      >
        <div className="absolute -inset-2 rounded-[2.2rem] border border-white/[0.06] bg-white/[0.02] pointer-events-none" />
        <div className="relative rounded-[2rem] bg-white/[0.05] backdrop-blur-xl border border-white/[0.12] overflow-hidden shadow-2xl">
          {/* Top accent line */}
          <div className={`h-px w-full bg-gradient-to-r ${exp.lineColor} to-transparent`} />

          <div className="p-8 md:p-12">

            {/* Header row */}
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-8">
              <div>
                {/* Type badge */}
                <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border ${exp.accentBorder} bg-white/[0.03] mb-4`}>
                  <div className={`w-1.5 h-1.5 rounded-full ${exp.dotColor}`} />
                  <span className="text-xs font-bold uppercase tracking-widest text-slate-300">{exp.type}</span>
                </div>

                {/* Company */}
                <p className={`text-xs font-bold uppercase tracking-[0.2em] ${exp.accentText} mb-2`}>
                  {exp.company}
                </p>

                {/* Role */}
                <h3 className="font-['Space_Grotesk'] text-2xl md:text-3xl font-bold text-white leading-tight">
                  {exp.role}
                </h3>
              </div>

              {/* Meta */}
              <div className="flex flex-col gap-2 md:items-end flex-shrink-0">
                <div className="flex items-center gap-2 text-sm text-slate-400">
                  <Calendar className="w-4 h-4 text-slate-500" />
                  <span>{exp.period}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-400">
                  <MapPin className="w-4 h-4 text-slate-500" />
                  <span>{exp.location}</span>
                </div>
              </div>
            </div>

            {/* Divider */}
            <div className="h-px w-full bg-white/[0.06] mb-8" />

            {/* Bullet details */}
            <ul className="space-y-4 mb-8">
              {exp.details.map((detail, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
                  className="flex items-start gap-4 text-[15px] leading-relaxed text-slate-300"
                >
                  <span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${exp.dotColor} opacity-80`} />
                  {detail}
                </motion.li>
              ))}
            </ul>

            {/* Tech stack */}
            {exp.tech && exp.tech.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-6">
                {exp.tech.map((tag, i) => (
                  <span key={i} className="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-300 bg-white/5 border border-white/10">
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {/* Action buttons */}
            <div className="flex flex-wrap gap-3">
              {exp.photos && exp.photos.length > 0 && (
                <button
                  onClick={() => onOpenModal(exp.photos, exp.company)}
                  className="flex items-center gap-2 px-5 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all text-sm font-semibold text-white"
                >
                  <ImageIcon className="w-4 h-4 text-slate-400" />
                  View Gallery
                  <span className="bg-white/10 text-xs px-2 py-0.5 rounded-md text-slate-300">{exp.photos.length}</span>
                </button>
              )}
              {exp.website && (
                <a
                  href={exp.website} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all text-sm font-semibold text-white"
                >
                  <ExternalLink className={`w-4 h-4 ${exp.accentText}`} />
                  Visit Live Site
                </a>
              )}

            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

// ── MAIN COMPONENT ─────────────────────────────────────────────────────────────
export default function Experience() {
  const sectionRef = useRef(null)
  const [modalState, setModalState] = useState({ isOpen: false, photos: [], title: '' })

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.8', 'end 0.5'],
  })

  // Timeline line draws itself from top to bottom
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1])

  const openModal = (photos, title) => setModalState({ isOpen: true, photos, title })
  const closeModal = () => setModalState((s) => ({ ...s, isOpen: false }))

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative bg-[#0a0a0f] px-6 py-32 md:py-40 snap-start scroll-mt-0 overflow-hidden"
      style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.025) 1px, transparent 1px)', backgroundSize: '32px 32px' }}
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-[700px] h-[700px] rounded-full bg-purple-600/[0.06] blur-[150px]" />
        <div className="absolute bottom-1/4 right-1/3 w-[500px] h-[500px] rounded-full bg-blue-600/[0.05] blur-[130px]" />
      </div>
      <div className="absolute inset-0 pointer-events-none">
        <ConstellationBackground density="sparse" showMeteors={false} showLines={true} lineColor="192, 132, 252" opacity={0.25} />
      </div>
      <div className="relative mx-auto max-w-5xl">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <div className="mb-5 flex items-center gap-5">
            <div className="h-[2px] w-14 bg-gradient-to-r from-blue-500/50 to-transparent animate-pulse-accent" />
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-slate-500">Career Timeline</span>
          </div>
          <h2 className="font-['Space_Grotesk'] text-5xl font-bold leading-[0.92] tracking-tight text-white md:text-7xl">
            WORK{' '}
            <span className="bg-gradient-to-r from-white via-slate-300 to-slate-500 bg-clip-text text-transparent">
              EXPERIENCE
            </span>
          </h2>
        </motion.div>

        {/* Timeline container */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-[7px] top-10 bottom-16 w-px bg-white/[0.10] overflow-hidden">
            <motion.div
              style={{ scaleY: lineScaleY, originY: 0 }}
              className="w-full h-full bg-gradient-to-b from-purple-500/80 via-blue-500/60 to-transparent"
            />
          </div>

          {/* Experience cards */}
          {experiences.map((exp, index) => (
            <TimelineCard
              key={index}
              exp={exp}
              index={index}
              onOpenModal={openModal}
            />
          ))}
        </div>
      </div>

      <GalleryModal
        isOpen={modalState.isOpen}
        onClose={closeModal}
        photos={modalState.photos}
        title={modalState.title}
      />
    </section>
  )
}
