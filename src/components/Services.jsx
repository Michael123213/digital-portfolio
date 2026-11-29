import { motion } from 'motion/react'
import { Bot, ClipboardCheck, Headphones, Workflow, Mail, BarChart3 } from 'lucide-react'

const services = [
  { icon: Bot, title: 'AI Workflow Automation & Tech VA', description: 'Build zero-touch pipelines, AI-assisted data sanitization, automated e-certificate issuance, email triggers, and back-office task automation with Activepieces, n8n, webhooks, and mail APIs.' },
  { icon: Workflow, title: 'Full-Stack & AI Web Solutions', description: 'Design responsive web applications, client portals, and knowledge-retrieval AI assistants using Next.js, React, Tailwind CSS, Supabase, and AI APIs.' },
  { icon: ClipboardCheck, title: 'Social Media Management & Design', description: 'Create polished publicity materials, AI-assisted campaign copy, content rollouts, and community engagement strategies for organizations and local initiatives.' },
  { icon: Headphones, title: 'Technical Operations & Support', description: 'Diagnose integrated POS systems, resolve network and IP issues, perform live database updates, and manage incident tickets with clear documentation.' },
  { icon: Mail, title: 'Community Leadership & Admin Support', description: 'Coordinate youth programs, optimize administrative processes, organize events, and strengthen public communication as an SK Councilor.' },
  { icon: BarChart3, title: 'Reporting & Data Workflows', description: 'Create structured reporting routines and AI-assisted analytics pipelines that turn operational information into actionable insight.' },
]

export default function Services() {
  return (
    <section data-theme="services" className="section-theme relative min-h-[calc(100vh-76px)] overflow-hidden bg-gradient-to-b from-[#090f2b] via-[#12183f] to-[#080d24] px-6 py-14 md:px-12 md:py-20">
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_80%_10%,rgba(56,189,248,0.18),transparent_35%),radial-gradient(circle_at_10%_90%,rgba(99,102,241,0.16),transparent_32%)]" />
      <div className="relative mx-auto max-w-6xl">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="mb-12 max-w-3xl">
          <p className="section-accent-text mb-4 text-xs font-bold uppercase tracking-[0.25em]">How I can help your team</p>
          <h1 className="font-['Space_Grotesk'] text-5xl font-bold leading-[0.95] text-white md:text-7xl">Technical solutions, <span className="section-accent-text">built for real-world impact.</span></h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">From AI-powered workflows and full-stack platforms to technical support and community administration, I build practical systems that make work more efficient and public programs more connected.</p>
        </motion.div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map(({ icon: Icon, title, description }, index) => (
            <motion.article key={title} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: index * 0.06 }} className="section-accent-border group border border-white/15 bg-slate-900/70 p-6 backdrop-blur-xl transition-colors">
              <Icon className="section-accent-text mb-8 h-7 w-7" />
              <h2 className="font-['Space_Grotesk'] text-xl font-bold text-white">{title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">{description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}