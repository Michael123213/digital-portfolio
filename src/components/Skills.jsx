import { motion } from 'motion/react'
import { Server, Layout, Database, Wrench, ShieldCheck, Zap } from 'lucide-react'

const skillCategories = [
  {
    title: 'AI Automation & Workflows',
    icon: Zap,
    gradient: 'from-violet-500/20 to-purple-500/20',
    iconColor: 'text-violet-400',
    borderGlow: 'group-hover:border-violet-500/50',
    featured: true, // full-width spotlight card
    badge: 'Core Specialization',
    skills: [
      'n8n', 'Activepieces', 'Generative AI', 'Prompt Engineering',
      'Webhook Automation', 'API Integration', 'Groq / Llama', 'AI Chatbot Building',
      'Workflow Design', 'Data Pipeline Automation', 'AI Agents', 'Make.com',
    ],
  },
  {
    title: 'Web, Programming & Data',
    icon: Layout,
    gradient: 'from-orange-500/20 to-red-500/20',
    iconColor: 'text-orange-400',
    borderGlow: 'group-hover:border-orange-500/50',
    skills: ['JavaScript', 'TypeScript', 'React', 'Next.js', 'Tailwind CSS', 'C# / ASP.NET MVC', 'Python', 'SQL / PostgreSQL', 'HTML5 / CSS3'],
  },
  {
    title: 'IT Support & Troubleshooting',
    icon: Server,
    gradient: 'from-blue-500/20 to-cyan-500/20',
    iconColor: 'text-cyan-400',
    borderGlow: 'group-hover:border-cyan-500/50',
    skills: ['Enterprise POS Systems', 'Hardware Troubleshooting', 'Desktop/Laptop Diagnostics', 'Technical Support', 'Network Connectivity'],
  },
  {
    title: 'Hardware & Infrastructure',
    icon: ShieldCheck,
    gradient: 'from-purple-500/20 to-indigo-500/20',
    iconColor: 'text-purple-400',
    borderGlow: 'group-hover:border-purple-500/50',
    skills: ['Raspberry Pi', 'Sensors & Relays', 'Cisco Networking', 'Router & Switch Setup', 'CCTV Systems', 'Linux Environment'],
  },
  {
    title: 'QA & Documentation',
    icon: Database,
    gradient: 'from-emerald-500/20 to-teal-500/20',
    iconColor: 'text-emerald-400',
    borderGlow: 'group-hover:border-emerald-500/50',
    skills: ['Manual Testing', 'Documentation', 'Process Mapping', 'Quality Assurance'],
  },
  {
    title: 'Tools & Productivity',
    icon: Wrench,
    gradient: 'from-pink-500/20 to-rose-500/20',
    iconColor: 'text-pink-400',
    borderGlow: 'group-hover:border-pink-500/50',
    skills: ['Git & GitHub', 'VS Code', 'Microsoft 365', 'Google Workspace', 'Figma', 'Canva', 'Social Media Analytics'],
  },
]

export default function Skills() {
  const featured = skillCategories[0]
  const rest = skillCategories.slice(1)

  return (
    <section id="skills" data-theme="stack" className="section-theme relative overflow-hidden bg-gradient-to-b from-[#090f2b] via-[#12183f] to-[#080d24] px-6 py-32 md:py-40">
      {/* Top luminous boundary */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/70 to-transparent shadow-[0_0_20px_rgba(56,189,248,0.7)]" />

      {/* Ambient Lighting Cones */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[1100px] h-[650px] bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.22)_0%,rgba(99,102,241,0.18)_45%,transparent_70%)] blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[650px] h-[650px] rounded-full bg-indigo-600/[0.18] blur-[140px]" />
        <div className="absolute top-1/3 left-1/6 w-[550px] h-[550px] rounded-full bg-cyan-500/[0.14] blur-[120px]" />
      </div>

      <div className="absolute inset-0 opacity-[0.06] pointer-events-none">
        <div className="absolute inset-0" style={{ backgroundImage: `linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.25) 1px, transparent 1px)`, backgroundSize: '80px 80px' }} />
      </div>

      <div className="relative mx-auto max-w-6xl">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="mb-20">
          <div className="mb-5 flex items-center gap-5">
            <div className="section-accent-line h-[2px] w-14 animate-pulse-accent" />
            <span className="section-accent-text text-xs font-bold uppercase tracking-[0.25em]">Technical Expertise</span>
          </div>
          <h2 className="font-['Space_Grotesk'] text-5xl font-bold leading-[0.92] tracking-tight text-white md:text-7xl">
            CORE <span className="bg-gradient-to-r from-white via-violet-200 to-purple-400 bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(168,85,247,0.35)]">SKILLS</span>
          </h2>
        </motion.div>

        {/* Featured AI Automation Card — full width, highlighted */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-6"
        >
          {(() => {
            const Icon = featured.icon
            return (
              <div className="relative">
                <div className="absolute -inset-2 rounded-[2rem] border border-violet-400/30 bg-violet-500/[0.04] pointer-events-none" />
                <div className={`group relative rounded-3xl border border-violet-400/40 bg-gradient-to-b from-violet-950/60 via-slate-900/85 to-slate-950/90 backdrop-blur-xl p-8 md:p-10 transition-all duration-500 hover:border-violet-400/70 shadow-[0_12px_45px_rgba(139,92,246,0.22)] hover:shadow-[0_0_55px_rgba(139,92,246,0.35)] hover:-translate-y-1 overflow-hidden`}>
                  {/* Top accent line — luminous purple for AI */}
                  <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-300/80 to-transparent shadow-[0_0_15px_rgba(168,85,247,0.8)]" />
                  {/* Subtle bg glow */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${featured.gradient} opacity-[0.12] group-hover:opacity-[0.2] transition-opacity duration-500`} />

                  <div className="relative z-10">
                    <div className="flex flex-wrap items-center gap-4 mb-8">
                      <div className="w-14 h-14 rounded-2xl bg-violet-500/25 border border-violet-400/50 flex items-center justify-center shadow-[0_0_25px_rgba(168,85,247,0.4)]">
                        <Icon className={`w-7 h-7 text-violet-300`} />
                      </div>
                      <div>
                        <h3 className="font-['Space_Grotesk'] text-2xl md:text-3xl font-bold text-white">{featured.title}</h3>
                      </div>
                      <span className="ml-auto px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-violet-200 bg-violet-500/20 border border-violet-400/50 shadow-[0_0_20px_rgba(168,85,247,0.3)]">
                        {featured.badge}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      {featured.skills.map((skill, i) => (
                        <span key={i} className={`px-4 py-2.5 rounded-xl text-sm font-semibold text-violet-100 bg-violet-500/20 border border-violet-400/35 hover:bg-violet-500/35 hover:text-white transition-all cursor-default shadow-sm hover:scale-105 hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(168,85,247,0.3)]`}>
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )
          })()}
        </motion.div>

        {/* Remaining skill cards — 2-col grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {rest.map((category, index) => {
            const Icon = category.icon
            const isFullWidth = index === rest.length - 1 && rest.length % 2 !== 0
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className={isFullWidth ? 'lg:col-span-2' : ''}
              >
                <div className="relative h-full">
                  <div className="absolute -inset-2 rounded-[2rem] border border-white/[0.08] bg-white/[0.02] pointer-events-none" />
                  <div className={`group relative h-full rounded-3xl border border-white/20 bg-slate-900/70 backdrop-blur-xl p-8 md:p-10 transition-all duration-500 hover:bg-slate-900/90 shadow-[0_10px_35px_rgba(0,0,0,0.4)] hover:border-white/35 hover:shadow-[0_0_30px_rgba(255,255,255,0.15)] hover:-translate-y-1 overflow-hidden`}>
                    <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-0 group-hover:opacity-15 transition-opacity duration-500`} />
                    <div className="relative z-10">
                      <div className="flex items-center gap-3 mb-8">
                        <Icon className={`w-5 h-5 flex-shrink-0 ${category.iconColor}`} />
                        <h3 className="font-['Space_Grotesk'] text-2xl md:text-3xl font-bold text-white">{category.title}</h3>
                      </div>
                      <div className="flex flex-wrap gap-3">
                        {category.skills.map((skill, i) => (
                          <span key={i} className={`px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-100 bg-white/10 border border-white/15 hover:bg-white/20 hover:text-white transition-all cursor-default shadow-sm hover:scale-105 hover:-translate-y-0.5`}>
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
