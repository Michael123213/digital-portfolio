import { motion } from 'motion/react'
import { Server, Layout, Database, Wrench, ShieldCheck, ChevronRight } from 'lucide-react'

const skillCategories = [
  {
    title: 'IT Support & Troubleshooting',
    icon: Server,
    color: 'from-blue-500 to-cyan-500',
    skills: ['Hardware Troubleshooting', 'Desktop/Laptop Diagnostics', 'Technical Support', 'Network Connectivity'],
  },
  {
    title: 'Networking & Infrastructure',
    icon: ShieldCheck,
    color: 'from-purple-500 to-indigo-500',
    skills: ['Network Setup', 'Cisco Networking', 'Router/Switch Setup', 'CCTV Systems'],
  },
  {
    title: 'QA & Documentation',
    icon: Database,
    color: 'from-emerald-500 to-teal-500',
    skills: ['Manual Testing', 'Documentation', 'Process Mapping', 'Quality Assurance'],
  },
  {
    title: 'Web & Programming',
    icon: Layout,
    color: 'from-orange-500 to-red-500',
    skills: ['HTML/CSS/JS', 'Next.js', 'Tailwind CSS', 'C/C++/C#', 'Python'],
  },
  {
    title: 'Tools & Productivity',
    icon: Wrench,
    color: 'from-pink-500 to-rose-500',
    skills: ['Git/GitHub', 'Microsoft 365', 'Google Workspace', 'Figma', 'Canva'],
  },
]

export default function SkillsOptions() {
  return (
    <div className="bg-[#050508] min-h-screen pt-32 pb-40 space-y-40">
      
      {/* ── DESIGN A: Bento Box & Skill Pills ── */}
      <section className="px-6">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">Design Option A: <span className="text-blue-400">Bento Box & Glowing Pills</span></h2>
            <p className="text-slate-400">Perfectly balanced grid. Interactive, highly scannable tags.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories.map((category, index) => {
              const Icon = category.icon
              // Make the first two cards take up more space, or balance it.
              // 5 items: row 1 has 3 items, row 2 has 2 items (spanning wider)
              const isWide = index > 2
              
              return (
                <div 
                  key={index} 
                  className={`relative group rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur-sm p-8 hover:bg-white/[0.04] transition-colors ${isWide ? 'lg:col-span-1.5' : ''}`}
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div className={`p-3 rounded-xl bg-gradient-to-br ${category.color} bg-opacity-10`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-white">{category.title}</h3>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, i) => (
                      <span 
                        key={i} 
                        className="px-4 py-2 rounded-full text-sm font-medium text-slate-300 bg-white/5 border border-white/10 hover:bg-white/10 hover:text-white hover:border-white/20 transition-all cursor-default hover:scale-105"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <div className="w-full h-px bg-white/10 max-w-7xl mx-auto" />

      {/* ── DESIGN B: The Executive List (Minimalist Rows) ── */}
      <section className="px-6">
        <div className="max-w-4xl mx-auto">
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">Design Option B: <span className="text-purple-400">The Executive List</span></h2>
            <p className="text-slate-400">Ultra-minimalist. Sleek horizontal rows. Extremely corporate and premium.</p>
          </div>

          <div className="space-y-4">
            {skillCategories.map((category, index) => {
              const Icon = category.icon
              
              return (
                <div 
                  key={index} 
                  className="group flex flex-col md:flex-row md:items-center gap-6 p-6 rounded-2xl border border-white/5 bg-transparent hover:bg-white/[0.02] transition-colors"
                >
                  <div className="flex items-center gap-6 md:w-1/3 shrink-0">
                    <div className="opacity-50 group-hover:opacity-100 transition-opacity">
                      <Icon className="w-8 h-8 text-slate-400 group-hover:text-purple-400 transition-colors" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-200">{category.title}</h3>
                  </div>
                  
                  <div className="flex-1 flex flex-wrap gap-x-4 gap-y-2">
                    {category.skills.map((skill, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-purple-500/50" />
                        <span className="text-sm text-slate-400 group-hover:text-slate-300 transition-colors">
                          {skill}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

    </div>
  )
}
