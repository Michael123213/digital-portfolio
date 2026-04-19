import { motion } from 'motion/react'
import { Server, Layout, Database, Wrench, ShieldCheck } from 'lucide-react'

const skillCategories = [
  {
    title: 'IT Support & Troubleshooting',
    icon: Server,
    gradient: 'from-blue-500/20 to-cyan-500/20',
    iconColor: 'text-cyan-400',
    borderGlow: 'group-hover:border-cyan-500/50',
    skills: ['Hardware Troubleshooting', 'Desktop/Laptop Diagnostics', 'Technical Support', 'Network Connectivity'],
  },
  {
    title: 'Networking & Infrastructure',
    icon: ShieldCheck,
    gradient: 'from-purple-500/20 to-indigo-500/20',
    iconColor: 'text-purple-400',
    borderGlow: 'group-hover:border-purple-500/50',
    skills: ['Network Setup', 'Cisco Networking', 'Router & Switch Setup', 'CCTV Systems'],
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
    title: 'Web & Programming',
    icon: Layout,
    gradient: 'from-orange-500/20 to-red-500/20',
    iconColor: 'text-orange-400',
    borderGlow: 'group-hover:border-orange-500/50',
    skills: ['HTML / CSS / JS', 'Next.js', 'Tailwind CSS', 'C / C++ / C#', 'Python'],
  },
  {
    title: 'Tools & Productivity',
    icon: Wrench,
    gradient: 'from-pink-500/20 to-rose-500/20',
    iconColor: 'text-pink-400',
    borderGlow: 'group-hover:border-pink-500/50',
    skills: ['Git & GitHub', 'Microsoft 365', 'Google Workspace', 'Figma', 'Canva', 'Desktop Prototyping'],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="relative bg-[#050508] px-6 py-32 md:py-40 snap-start scroll-mt-0">
      {/* Subtle background grid pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(100, 200, 255, 0.15) 1px, transparent 1px)`,
            backgroundSize: '120px 60px',
          }}
        />
      </div>

      <div className="relative mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <div className="mb-5 flex items-center gap-5">
            <div className="h-[2px] w-14 bg-gradient-to-r from-blue-500/50 to-transparent animate-pulse-accent" />
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-slate-500">
              Technical Expertise
            </span>
          </div>
          <h2 className="font-['Space_Grotesk'] text-5xl font-bold leading-[0.92] tracking-tight text-white md:text-7xl">
            CORE{' '}<span className="bg-gradient-to-r from-white via-slate-300 to-slate-500 bg-clip-text text-transparent">SKILLS</span>
          </h2>
        </motion.div>

        {/* 2-2-1 Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {skillCategories.map((category, index) => {
            const Icon = category.icon
            // Make the 5th item (index 4) span 2 columns on large screens
            const isFullWidth = index === 4

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={isFullWidth ? 'lg:col-span-2' : ''}
              >
              <div className="relative h-full">
                <div className="absolute -inset-2 rounded-[2rem] border border-white/[0.04] bg-white/[0.01] pointer-events-none" />
                <div
                  className={`group relative h-full rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-8 md:p-10 transition-all duration-500 hover:bg-white/[0.05] shadow-2xl hover:-translate-y-1 ${category.borderGlow} overflow-hidden`}
                >
                  {/* Subtle colorful background gradient that appears on hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />

                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-8">
                      <Icon className={`w-5 h-5 flex-shrink-0 ${category.iconColor}`} />
                      <h3 className="font-['Space_Grotesk'] text-2xl md:text-3xl font-bold text-white">
                        {category.title}
                      </h3>
                    </div>
                    
                    <div className="flex flex-wrap gap-3">
                      {category.skills.map((skill, i) => (
                        <span 
                          key={i} 
                          className={`px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-300 bg-white/5 border border-white/10 hover:bg-white/10 hover:text-white transition-all cursor-default shadow-sm ${category.borderGlow} hover:scale-105 hover:-translate-y-0.5`}
                        >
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
