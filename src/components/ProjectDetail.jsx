import { useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowLeft, Clock, Users, CheckCircle2 } from 'lucide-react'
import { projects } from '../data/projects'
import { ImageWithFallback } from './ImageWithFallback'

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay: i * 0.09, ease: [0.19, 1, 0.22, 1] },
  }),
}

export default function ProjectDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const project = projects.find((p) => p.id === id)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [id])

  if (!project) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#070914] text-white">
        <div className="text-center">
          <p className="mb-6 text-slate-400">Project not found.</p>
          <button
            onClick={() => navigate('/', { state: { tab: 'work' } })}
            className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300"
          >
            <ArrowLeft className="h-4 w-4" /> Back to portfolio
          </button>
        </div>
      </div>
    )
  }

  const currentIndex = projects.findIndex((p) => p.id === id)
  const prevProject = projects[currentIndex - 1] ?? null
  const nextProject = projects[currentIndex + 1] ?? null

  return (
    <div className="relative min-h-screen bg-[#070914] text-white overflow-x-hidden">`n      {/* Ambient Overhead Light */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[1400px] h-[550px] bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,rgba(56,189,248,0.25),rgba(147,51,234,0.18),transparent_70%)] pointer-events-none z-0" />
      {/* ── Hero ─────────────────────────────────────────────── */}
      <div className="relative h-[70vh] min-h-[480px] overflow-hidden">
        <ImageWithFallback
          src={project.image}
          alt={project.title}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-black/75 to-black/50" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />

        {/* Back button */}
        <motion.button
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          onClick={() => navigate('/', { state: { tab: 'work' } })}
          className="absolute left-6 top-6 inline-flex items-center gap-2 rounded-full border border-slate-700/60 bg-black/50 px-5 py-2.5 text-sm font-semibold text-slate-300 backdrop-blur-md transition-all hover:border-slate-500 hover:bg-black/70 hover:text-white md:left-10 md:top-8"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Projects
        </motion.button>

        {/* Hero text */}
        <div className="absolute bottom-0 left-0 right-0 px-6 pb-12 md:px-10 lg:px-16">
          <motion.div variants={fadeUp} initial="hidden" animate="show" custom={0}>
            <div className="mb-4 flex items-center gap-4">
              <span className="font-['Space_Grotesk'] text-7xl font-bold leading-none text-white/20 md:text-9xl">
                {project.number}
              </span>
              <div className="flex flex-col gap-1.5">
                <div className="h-[2px] w-10 bg-blue-500/60" />
                <span className="text-xs font-bold uppercase tracking-[0.3em] text-slate-200">
                  {project.category}
                </span>
              </div>
            </div>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={1}
            className="font-['Space_Grotesk'] max-w-4xl text-4xl font-bold leading-tight tracking-tight md:text-6xl lg:text-7xl"
          >
            {project.title}
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={2}
            className="mt-3 text-base font-bold uppercase tracking-wider text-blue-300"
          >
            {project.role}
          </motion.p>
        </div>
      </div>

      {/* ── Body ─────────────────────────────────────────────── */}
      <div className="mx-auto max-w-5xl px-6 py-20 md:px-10 lg:px-0">

        {/* Meta chips */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          custom={0}
          className="mb-16 flex flex-wrap gap-6"
        >
          <div className="flex items-center gap-2.5 rounded-full border border-slate-600 bg-slate-800 px-5 py-2.5">
            <Clock className="h-4 w-4 text-blue-400" />
            <span className="text-sm font-semibold text-white">{project.duration}</span>
          </div>
          <div className="flex items-center gap-2.5 rounded-full border border-slate-600 bg-slate-800 px-5 py-2.5">
            <Users className="h-4 w-4 text-blue-400" />
            <span className="text-sm font-semibold text-white">{project.team}</span>
          </div>
          {project.tech.slice(0, 4).map((t) => (
            <span
              key={t}
              className="rounded-full border border-blue-400/40 bg-blue-500/20 px-4 py-2 text-xs font-bold uppercase tracking-wider text-blue-200"
            >
              {t}
            </span>
          ))}
          {project.tech.length > 4 && (
            <span className="rounded-full border border-slate-600 bg-slate-800 px-4 py-2 text-xs font-semibold text-slate-300">
              +{project.tech.length - 4} more
            </span>
          )}
        </motion.div>

        {/* Overview */}
        <Section title="Overview" index={1}>
          <p className="text-lg leading-relaxed text-slate-100 md:text-xl">{project.overview}</p>
        </Section>

        {/* Problem / Solution */}
        <div className="mb-20 grid gap-8 md:grid-cols-2">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            custom={0}
            className="rounded-2xl border border-red-500/40 bg-red-950/30 backdrop-blur-xl p-8 shadow-[0_10px_35px_rgba(239,68,68,0.15)] rounded-2xl"
          >
            <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-red-300">
              The Problem
            </h3>
            <p className="leading-relaxed text-slate-100">{project.problem}</p>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            custom={1}
            className="rounded-2xl border border-sky-400/40 bg-sky-950/30 backdrop-blur-xl p-8 shadow-[0_10px_35px_rgba(56,189,248,0.15)] rounded-2xl"
          >
            <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-blue-300">
              The Solution
            </h3>
            <p className="leading-relaxed text-slate-100">{project.solution}</p>
          </motion.div>
        </div>

        {/* Key Highlights */}
        <Section title="Key Highlights" index={2}>
          <ul className="space-y-4">
            {project.highlights.map((item, i) => (
              <motion.li
                key={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                custom={i * 0.5}
                className="flex items-start gap-4"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-blue-400" />
                <span className="text-lg leading-relaxed text-slate-100">{item}</span>
              </motion.li>
            ))}
          </ul>
        </Section>

        {/* Tech Stack */}
        <Section title="Tech Stack & Tools" index={3}>
          <div className="flex flex-wrap gap-3">
            {project.tech.map((t, i) => (
              <motion.span
                key={t}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                custom={i * 0.4}
                className="rounded-xl border border-white/20 bg-slate-900/80 backdrop-blur-md px-5 py-2.5 text-sm font-semibold text-slate-100 shadow-sm"
              >
                {t}
              </motion.span>
            ))}
          </div>
        </Section>
      </div>

      {/* ── Project navigation ───────────────────────────────── */}
      <div className="border-t border-slate-800/60">
        <div className="mx-auto grid max-w-5xl grid-cols-2 px-6 py-12 md:px-10 lg:px-0">
          {prevProject ? (
            <motion.button
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              onClick={() => navigate(`/project/${prevProject.id}`)}
              className="group flex flex-col gap-1 text-left"
            >
              <span className="text-xs font-bold uppercase tracking-widest text-slate-400 transition-colors group-hover:text-slate-200">
                ← Previous
              </span>
              <span className="text-base font-semibold text-white transition-colors group-hover:text-blue-300">
                {prevProject.title}
              </span>
            </motion.button>
          ) : (
            <div />
          )}

          {nextProject ? (
            <motion.button
              initial={{ opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              onClick={() => navigate(`/project/${nextProject.id}`)}
              className="group flex flex-col gap-1 text-right ml-auto"
            >
              <span className="text-xs font-bold uppercase tracking-widest text-slate-400 transition-colors group-hover:text-slate-200">
                Next →
              </span>
              <span className="text-base font-semibold text-white transition-colors group-hover:text-blue-300">
                {nextProject.title}
              </span>
            </motion.button>
          ) : (
            <div />
          )}
        </div>
      </div>
    </div>
  )
}

function Section({ title, children, index = 0 }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      custom={index}
      className="mb-20"
    >
      <div className="mb-8 flex items-center gap-5">
        <div className="h-[2px] w-10 bg-gradient-to-r from-blue-500/60 to-transparent" />
        <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-slate-300">{title}</h2>
      </div>
      {children}
    </motion.div>
  )
}
