import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { MapPin, Calendar, ExternalLink, ImageIcon, X, ChevronLeft, ChevronRight, ImageOff, Route, Minus, Star } from 'lucide-react'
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
          className="relative w-full max-w-5xl aspect-[16/9] bg-[#0c1024] rounded-2xl border border-white/20 overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.7),0_0_35px_rgba(99,102,241,0.25)] flex flex-col"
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

// ── ROADMAP DATA ───────────────────────────────────────────────────────────────
const experiences = [
  {
    stage: 'Community leadership',
    company: 'Barangay San Sebastian',
    role: 'Sangguniang Kabataan Councilor',
    location: 'Samboan, Cebu, Philippines',
    period: '2022 – Present',
    type: 'Elected public service',
    color: 'emerald',
    dotColor: 'bg-emerald-500',
    dotGlow: 'shadow-[0_0_16px_4px_rgba(16,185,129,0.6)]',
    accentText: 'text-emerald-400',
    accentBorder: 'border-emerald-500/30',
    lineColor: 'from-emerald-500/60',
    logo: null,
    photos: [],
    website: null,
    tech: ['Youth Program Management', 'Public Communication', 'Canva', 'AI Copywriting', 'Event Coordination'],
    details: [
      'Serve as an elected youth councilor managing community programs, sports festivals, environmental tree planting drives, and coastal cleanups',
      'Oversee public communications, design publicity materials, and write AI-assisted campaign copy for community engagement',
      'Develop technical automation workflows to streamline administrative tasks and credential distribution for council seminars',
    ],
  },
  {
    stage: 'Current chapter',
    company: 'NCR Voyix',
    role: 'L1 Support Specialist',
    location: 'Philippines',
    period: 'Nov 2026 – Present',
    type: 'Full-time',
    color: 'green',
    dotColor: 'bg-green-500',
    dotGlow: 'shadow-[0_0_16px_4px_rgba(34,197,94,0.6)]',
    accentText: 'text-green-400',
    accentBorder: 'border-green-500/30',
    lineColor: 'from-green-500/60',
    logo: null,
    photos: [],
    website: null,
    tech: ['Enterprise POS Systems', 'NCR Voyix Platform', 'Network Troubleshooting', 'Technical Support', 'Hardware Diagnostics'],
    details: [
      'Providing Level 1 technical support for enterprise Point of Sale (POS) systems deployed across NCR Voyix clients in live retail and hospitality environments',
      'Troubleshooting network connectivity issues, hardware failures, and software errors on POS terminals under strict SLA response windows',
      'Logging, escalating, and tracking incidents through the NCR Voyix support pipeline — ensuring accurate documentation for L2/L3 handoff',
      'Applying networking fundamentals (LAN/WAN, TCP/IP, DNS) to diagnose and resolve POS communication failures remotely and on-site',
    ],
  },
  {
    stage: 'Applied experience',
    company: 'Abigail Miller Law Office',
    role: 'AI Automation & Web Developer',
    location: 'millerlawoffice.me',
    period: 'Jan 2026 � Mar 2026',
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
    stage: 'Technical foundation',
    company: 'NG KHAI DEVELOPMENT CORPORATION',
    role: 'IT Engineering Intern',
    location: 'Cebu City, Philippines',
    period: 'Jun 2025 � Aug 2025',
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

// ── ROADMAP MILESTONE ──────────────────────────────────────────────────────────
function RoadmapMilestone({ exp, index, onOpenModal }) {
  return (
    <div className="relative flex gap-8 md:gap-14">

      {/* Roadmap marker */}
      <div className="relative flex flex-col items-center flex-shrink-0">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2, type: 'spring', bounce: 0.4 }}
          className={`relative z-10 mt-8 flex h-10 w-10 items-center justify-center rounded-full border-4 border-[#070914] ${exp.dotColor} ${exp.dotGlow} flex-shrink-0`}
        >
          <span className="text-xs font-bold text-slate-950">0{index + 1}</span>
        </motion.div>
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
        <div className="relative rounded-[2rem] bg-slate-900/70 backdrop-blur-xl border border-white/20 overflow-hidden shadow-[0_12px_40px_rgba(0,0,0,0.45)] hover:border-white/35 transition-all">
          {/* Top accent line */}
          <div className={`h-px w-full bg-gradient-to-r ${exp.lineColor} to-transparent`} />

          <div className="p-8 md:p-12">

            {/* Header row */}
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-8">
              <div>
                {/* Stage badge */}
                <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border ${exp.accentBorder} bg-white/[0.03] mb-4`}>
                  <div className={`w-1.5 h-1.5 rounded-full ${exp.dotColor}`} />
                  <span className={`text-xs font-bold uppercase tracking-widest ${exp.accentText}`}>{exp.stage}</span>
                </div>

                {/* Company */}
                <p className={`text-xs font-bold uppercase tracking-[0.2em] ${exp.accentText} mb-2`}>
                  {exp.company}
                </p>

                {/* Role */}
                <h3 className="font-['Space_Grotesk'] text-2xl md:text-3xl font-bold text-white leading-tight">
                  {exp.role}
                </h3>
                <p className="mt-2 text-sm text-slate-400">{exp.type} · What this adds to an employer&apos;s team</p>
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
  const [modalState, setModalState] = useState({ isOpen: false, photos: [], title: '' })
  const [showRoadmap, setShowRoadmap] = useState(false)
  const [focusIndex, setFocusIndex] = useState(null)

  const exploreRoadmap = () => {
    if (!showRoadmap) {
      setShowRoadmap(true)
      setFocusIndex(0)
      return
    }
    setFocusIndex((current) => current === null ? 0 : (current + 1) % experiences.length)
  }

  const openModal = (photos, title) => setModalState({ isOpen: true, photos, title })
  const closeModal = () => setModalState((s) => ({ ...s, isOpen: false }))

  return (
    <section
      id="experience"
      data-theme="experience"
      className="section-theme relative overflow-hidden bg-gradient-to-b from-[#090f2b] via-[#12183f] to-[#080d24] px-6 py-32 md:py-40"
      style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.025) 1px, transparent 1px)', backgroundSize: '32px 32px' }}
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/70 to-transparent shadow-[0_0_20px_rgba(56,189,248,0.7)]" />
        <div className="absolute top-1/3 left-1/4 w-[850px] h-[850px] rounded-full bg-gradient-to-tr from-indigo-600/22 via-blue-600/18 to-transparent blur-[150px]" />
        <div className="absolute bottom-1/4 right-1/3 w-[700px] h-[700px] rounded-full bg-gradient-to-br from-blue-600/22 via-cyan-500/18 to-transparent blur-[140px]" />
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
            <div className="section-accent-line h-[2px] w-14 animate-pulse-accent" />
            <span className="section-accent-text text-xs font-bold uppercase tracking-[0.25em]">Career Roadmap</span>
          </div>
          <h2 className="font-['Space_Grotesk'] text-5xl font-bold leading-[0.92] tracking-tight text-white md:text-7xl">
            THE ROAD{' '}
            <span className="bg-gradient-to-r from-white via-indigo-200 to-sky-400 bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(99,102,241,0.35)]">
              SO FAR
            </span>
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
            A progression from hands-on infrastructure support to AI-enabled operations, full-stack delivery, and community leadership.
          </p>
        </motion.div>

        {/* Compact constellation overview */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="relative mx-auto h-[430px] max-w-4xl overflow-hidden border border-white/10 bg-slate-950/45 backdrop-blur-xl md:h-[470px]"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(99,102,241,0.12),transparent_58%)]" />
          <div className="absolute left-[13%] right-[13%] top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-blue-400/30 via-purple-400/80 to-green-400/70" />
          <div className="relative flex h-full items-center justify-between gap-5 px-7 md:px-16">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: focusIndex === index ? 1.12 : 1 }}
                transition={{ duration: 0.45, delay: index * 0.12 }}
                className={`relative z-10 w-1/3 text-center transition-opacity ${focusIndex !== null && focusIndex !== index ? 'opacity-55' : 'opacity-100'}`}
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-[#0b1024] shadow-[0_0_25px_rgba(99,102,241,0.3)] md:h-20 md:w-20">
                  <Star className={`h-7 w-7 fill-current md:h-10 md:w-10 ${exp.accentText}`} />
                </div>
                <div className="mt-5">
                  <p className={`truncate text-[10px] font-bold uppercase tracking-[0.16em] ${exp.accentText}`}>{exp.stage}</p>
                  <h3 className="mt-1 truncate font-['Space_Grotesk'] text-sm font-bold text-white md:text-base">{exp.company}</h3>
                  <p className="mt-1 truncate text-xs text-slate-400">{exp.role}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="absolute bottom-7 left-1/2 -translate-x-1/2 text-center">
            <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.25em] text-slate-500">Career constellation</p>
            <p className="text-xs text-slate-400">Four milestones. One growing toolkit.</p>
          </div>
        </motion.div>

        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={exploreRoadmap}
            className="inline-flex items-center gap-3 border border-white/20 bg-white/[0.06] px-5 py-3 text-sm font-bold text-white transition-colors hover:border-cyan-300/60 hover:bg-cyan-300/10"
          >
            {showRoadmap ? <Star className="h-4 w-4 fill-current text-cyan-300" /> : <Route className="h-4 w-4 text-cyan-300" />}
            {!showRoadmap ? 'Explore first work' : `Explore next work (${(focusIndex + 1) % experiences.length + 1}/3)`}
          </button>
        </div>

        {showRoadmap && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="relative mt-12"
          >
            <div className="absolute left-[7px] top-10 bottom-16 w-px bg-gradient-to-b from-green-500/80 via-purple-500/70 to-blue-500/60" />
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                animate={{ scale: focusIndex === index ? 1.02 : 1, opacity: focusIndex !== null && focusIndex !== index ? 0.62 : 1 }}
                transition={{ duration: 0.45 }}
                className="origin-top"
              >
                <RoadmapMilestone exp={exp} index={index} onOpenModal={openModal} />
              </motion.div>
            ))}
          </motion.div>
        )}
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
