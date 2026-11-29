import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { X, ExternalLink, Github, Clock, Users, ImageOff } from 'lucide-react'
import { ImageWithFallback } from './ImageWithFallback'
import { projects } from '../data/projects'
import ConstellationBackground from './ConstellationBackground'



function ProjectModal({ project, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-xl p-4 md:p-8"
      onClick={onClose}
    >
      <motion.div
        layoutId={`card-${project.id}`}
        className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto bg-[#0c1024] rounded-[2rem] border border-white/20 shadow-[0_20px_60px_rgba(0,0,0,0.7),0_0_40px_rgba(56,189,248,0.2)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/80 to-transparent shadow-[0_0_20px_rgba(56,189,248,0.9)] z-30" />
        <motion.button
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }}
          onClick={onClose}
          className="absolute top-6 right-6 z-20 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </motion.button>

        {/* Hero Image */}
        <div className="relative w-full h-64 md:h-96 overflow-hidden rounded-t-[2rem] flex-shrink-0">
          {project.image ? (
            <ImageWithFallback src={project.image} alt={project.title} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full bg-white/[0.02] flex items-center justify-center gap-3 text-slate-600">
              <ImageOff className="w-8 h-8" />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c14] via-transparent to-transparent" />
          <div className="absolute bottom-6 left-8">
            <span className="px-4 py-2 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-xs font-bold uppercase tracking-widest text-blue-400">
              {project.category}
            </span>
          </div>
        </div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18 }}
          className="p-8 md:p-12"
        >
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-slate-500 mb-3">{project.role}</p>
          <h2 className="font-['Space_Grotesk'] text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">{project.title}</h2>

          <div className="flex flex-wrap gap-6 mb-8 pb-8 border-b border-white/[0.06]">
            {project.duration && (
              <div className="flex items-center gap-2 text-sm text-slate-400"><Clock className="w-4 h-4 text-slate-500" />{project.duration}</div>
            )}
            {project.team && (
              <div className="flex items-center gap-2 text-sm text-slate-400"><Users className="w-4 h-4 text-slate-500" />{project.team}</div>
            )}
          </div>

          <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-3">Overview</p>
          <p className="text-slate-100 leading-relaxed mb-10">{project.overview}</p>

          {project.highlights && (
            <>
              <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4">Key Highlights</p>
              <ul className="space-y-3 mb-10">
                {project.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-3 text-slate-100 text-sm leading-relaxed">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0" />{h}
                  </li>
                ))}
              </ul>
            </>
          )}

          {project.videos && project.videos.length > 0 && (
            <>
              <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4">Videos</p>
              <div className={`grid gap-4 mb-10 ${project.videos.length > 1 ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'}`}>
                {project.videos.map((src, i) => (
                  <div key={i} className="rounded-xl overflow-hidden border border-white/10 bg-black aspect-video">
                    <iframe
                      src={src}
                      className="w-full h-full"
                      allow="autoplay"
                      allowFullScreen
                      title={`${project.title} video ${i + 1}`}
                    />
                  </div>
                ))}
              </div>
            </>
          )}

          <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4">Tech Stack</p>
          <div className="flex flex-wrap gap-2 mb-10">
            {project.tech?.map((tag, i) => (
              <span key={i} className="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-300 bg-white/5 border border-white/10">{tag}</span>
            ))}
          </div>

          <div className="flex flex-wrap gap-4">
            {project.demo && (
              <a href={project.demo} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 bg-white text-black rounded-xl text-sm font-bold hover:bg-slate-100 transition-colors">
                <ExternalLink className="w-4 h-4" />View Live
              </a>
            )}
            {project.github && (
              <a href={project.github} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 bg-white/5 text-white border border-white/10 rounded-xl text-sm font-bold hover:bg-white/10 transition-colors">
                <Github className="w-4 h-4" />Source Code
              </a>
            )}
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

export default function Projects() {
  const [selected, setSelected] = useState(null)

  return (
    <section id="projects" data-theme="work" className="section-theme relative overflow-hidden bg-gradient-to-b from-[#090f2b] via-[#12183f] to-[#080d24] px-6 py-32 md:py-40"
      style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.05) 1px, transparent 1px)', backgroundSize: '32px 32px' }}>
      
      {/* Top luminous boundary */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent shadow-[0_0_20px_rgba(56,189,248,0.6)]" />

      {/* Ambient Lights Canopy */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[1100px] h-[650px] bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.22)_0%,rgba(99,102,241,0.18)_45%,transparent_70%)] blur-[110px]" />
        <div className="absolute top-1/4 right-1/4 w-[750px] h-[750px] rounded-full bg-cyan-500/[0.16] blur-[150px]" />
        <div className="absolute bottom-1/3 left-1/5 w-[650px] h-[650px] rounded-full bg-violet-600/[0.16] blur-[130px]" />
      </div>

      <div className="absolute inset-0 pointer-events-none">
        <ConstellationBackground density="sparse" showMeteors={false} showLines={true} lineColor="147, 197, 253" opacity={0.35} />
      </div>

      <div className="relative mx-auto max-w-6xl">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.8 }}
          className="mb-28 text-center md:text-left"
        >
          <div className="mb-6 flex items-center justify-center md:justify-start gap-4">
            <div className="section-accent-line h-[2px] w-12 animate-pulse-accent" />
            <span className="section-accent-text text-xs font-bold uppercase tracking-[0.25em]">Featured Work</span>
          </div>
          <h2 className="font-['Space_Grotesk'] text-5xl font-bold leading-[0.92] tracking-tight text-white md:text-7xl">
            SELECTED{' '}
            <span className="bg-gradient-to-r from-white via-cyan-200 to-sky-400 bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(56,189,248,0.3)]">PROJECTS</span>
          </h2>
          <p className="mt-6 text-xl text-slate-300 max-w-xl mx-auto md:mx-0">
            Click any card to explore the full project details, architecture, and live links.
          </p>
        </motion.div>

        {/* Scattered Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
              className="relative"
            >
              {/* Giant Watermark Number with soft blue glow */}
              <div
                className="absolute -top-10 -left-4 font-['Space_Grotesk'] font-black leading-none select-none pointer-events-none z-0"
                style={{ fontSize: 'clamp(6rem, 12vw, 10rem)', color: 'rgba(56,189,248,0.08)' }}
              >
                {project.number}
              </div>

              {/* Ghost border */}
              <div className="absolute -inset-2 rounded-[2rem] border border-cyan-500/20 bg-cyan-500/[0.02] pointer-events-none z-0" />

              {/* Card */}
              <motion.div
                layoutId={`card-${project.id}`}
                onClick={() => setSelected(project)}
                whileHover={{ scale: 1.03, y: -8, transition: { duration: 0.35, ease: [0.19, 1, 0.22, 1] } }}
                className="relative z-10 rounded-[1.75rem] bg-slate-900/70 backdrop-blur-xl border border-white/20 overflow-hidden shadow-[0_12px_40px_rgba(0,0,0,0.5)] cursor-pointer hover:border-cyan-400/60 hover:shadow-[0_0_40px_rgba(56,189,248,0.25)] transition-all"
              >
                {/* Luminous Top Edge */}
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent z-20" />

                {/* Image */}
                <div className="relative h-52 overflow-hidden">
                  {project.image ? (
                    <ImageWithFallback src={project.image} alt={project.title} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full bg-white/[0.04] flex items-center justify-center text-slate-500">
                      <ImageOff className="w-8 h-8 opacity-60" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                </div>

                {/* Info */}
                <div className="p-7">
                  <span className="text-xs font-bold uppercase tracking-widest text-cyan-400 mb-2 block">{project.category}</span>
                  <h3 className="font-['Space_Grotesk'] text-2xl font-bold text-white mb-2 leading-tight">{project.title}</h3>
                  <p className="text-sm text-slate-300 mb-5">{project.role}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech?.slice(0, 3).map((tag, i) => (
                      <span key={i} className="px-3 py-1 rounded-lg text-xs font-semibold text-slate-200 bg-white/10 border border-white/15">{tag}</span>
                    ))}
                    {project.tech?.length > 3 && (
                      <span className="px-3 py-1 rounded-lg text-xs font-semibold text-slate-300 bg-white/5 border border-white/10">
                        +{project.tech.length - 3}
                      </span>
                    )}
                  </div>
                  <p className="mt-5 text-xs text-cyan-300 font-semibold uppercase tracking-widest flex items-center gap-1 group-hover:gap-2 transition-all">
                    Click to explore →
                  </p>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  )
}