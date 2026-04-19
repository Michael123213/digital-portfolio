import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { GraduationCap, Award, Trophy, Users, Medal, CheckCircle2 } from 'lucide-react'

const tabs = [
  { id: 'education', label: 'Education' },
  { id: 'awards', label: 'Awards & Leadership' },
  { id: 'certifications', label: 'Certifications' }
]

const educationData = [
  {
    degree: "Bachelor of Science in Computer Engineering",
    school: "Cebu Institute of Technology – University",
    period: "2022 - 2026",
    honors: "DOST-SEI Scholar",
    description: "Specialized in Network Infrastructure, IoT Systems, and Software Development. Recognized for academic excellence and research contributions in embedded systems and smart technologies."
  }
]

const awardsData = [
  {
    icon: Award,
    title: "DOST-SEI Scholar",
    description: "Awarded full scholarship by the Department of Science and Technology (2022-2026) for academic excellence and STEM dedication",
    year: "2022-2026",
    iconBg: "from-blue-500/20 to-blue-700/10",
    iconColor: "text-blue-400",
    accentLine: "via-blue-500/20",
    borderHover: "hover:border-blue-500/30",
  },
  {
    icon: Trophy,
    title: "Outstanding SK Counselor",
    description: "Recognized for exceptional community service and leadership in youth initiatives, Samboan, Cebu",
    year: "2023-2024",
    iconBg: "from-emerald-500/20 to-teal-700/10",
    iconColor: "text-emerald-400",
    accentLine: "via-emerald-500/20",
    borderHover: "hover:border-emerald-500/30",
  },
  {
    icon: Users,
    title: "Sangguniang Kabataang Counselor",
    description: "Elected SK Counselor representing San Sebastian, Samboan, Cebu in community leadership",
    year: "2022-2024",
    iconBg: "from-purple-500/20 to-indigo-700/10",
    iconColor: "text-purple-400",
    accentLine: "via-purple-500/20",
    borderHover: "hover:border-purple-500/30",
  },
  {
    icon: Medal,
    title: "Academic Achiever",
    description: "Recognized for consistent academic excellence and innovative research projects at Cebu Institute of Technology",
    year: "2022-2026",
    iconBg: "from-amber-500/20 to-orange-700/10",
    iconColor: "text-amber-400",
    accentLine: "via-amber-500/20",
    borderHover: "hover:border-amber-500/30",
  }
]

const certificationsData = [
  { title: "DOST SEI Scholarship", subtitle: "6-Month Training Program in ICT" },
  { title: "Alliance PH Jumpstart Program", subtitle: "Software Development" },
  { title: "AI-Integrated Smart Recycling System", subtitle: "Lead Engineer" },
  { title: "HelmetVault IoT Secure Locker System", subtitle: "System Development" },
  { title: "Manual QA & Testing Professional", subtitle: "Quality Assurance" },
  { title: "Front-End UI/UX Design & Development", subtitle: "Web Development" },
]

export default function About() {
  const [activeTab, setActiveTab] = useState('education')

  return (
    <section id="leadership" className="relative bg-[#050508] px-6 py-32 md:py-40 snap-start scroll-mt-0">
      <div className="max-w-5xl mx-auto relative z-10">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <div className="mb-5 flex items-center gap-5">
            <div className="h-[2px] w-14 bg-gradient-to-r from-blue-500/50 to-transparent animate-pulse-accent" />
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-slate-500">
              Achievements
            </span>
          </div>
          <h2 className="font-['Space_Grotesk'] text-5xl md:text-7xl font-bold leading-[0.92] tracking-tight">
            LEADERSHIP & <span className="bg-gradient-to-r from-white via-slate-300 to-slate-500 bg-clip-text text-transparent">AWARDS</span>
          </h2>
        </motion.div>

        {/* Horizontal Tab Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap gap-2 mb-12"
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative px-6 py-3 rounded-2xl text-sm font-semibold transition-all duration-300 ${
                activeTab === tab.id
                  ? 'text-white'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <span className="relative z-10">{tab.label}</span>
              {activeTab === tab.id && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-white/10 border border-white/20 rounded-2xl"
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                />
              )}
            </button>
          ))}
        </motion.div>

        {/* Full-width Tab Content Area */}
        <div className="relative min-h-[400px]">
            <AnimatePresence mode="wait">

              {/* EDUCATION TAB */}
              {activeTab === 'education' && (
                <motion.div
                  key="education"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                  className="w-full"
                >
                  {educationData.map((edu, index) => (
                    <div key={index} className="relative">
                      <div className="absolute -inset-2 rounded-[1.8rem] border border-white/[0.04] bg-white/[0.01] pointer-events-none" />
                      <div className="relative border border-white/10 bg-white/[0.03] backdrop-blur-xl rounded-2xl p-8 md:p-10 overflow-hidden group shadow-2xl">
                        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />

                        {/* Top row: icon + honors badge */}
                        <div className="flex items-start justify-between gap-4 mb-6">
                          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-white/10 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-500">
                            <GraduationCap className="w-7 h-7 text-blue-400" />
                          </div>
                          {edu.honors && (
                            <span className="inline-block text-xs font-bold text-blue-300 bg-blue-500/10 px-4 py-2 rounded-full border border-blue-500/20 whitespace-nowrap tracking-wide uppercase">
                              {edu.honors}
                            </span>
                          )}
                        </div>

                        {/* School first (more scannable) */}
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-400/80 mb-2">{edu.school}</p>
                        <h3 className="font-['Space_Grotesk'] text-xl md:text-2xl font-bold text-white mb-1 leading-tight">{edu.degree}</h3>
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500 mb-6">{edu.period}</p>

                        <div className="h-px w-full bg-white/[0.06] mb-6" />

                        <p className="text-base text-slate-400 leading-relaxed">{edu.description}</p>
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}

              {/* AWARDS & LEADERSHIP TAB */}
              {activeTab === 'awards' && (
                <motion.div
                  key="awards"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-5 w-full"
                >
                  {awardsData.map((award, index) => {
                    const Icon = award.icon
                    return (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: index * 0.08 }}
                        className="relative"
                      >
                        <div className="absolute -inset-2 rounded-[1.6rem] border border-white/[0.04] bg-white/[0.01] pointer-events-none" />
                        <div className={`relative border border-white/10 bg-white/[0.03] backdrop-blur-xl rounded-2xl p-7 ${award.borderHover} transition-all overflow-hidden group shadow-2xl h-full`}>
                          <div className={`absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent ${award.accentLine} to-transparent`} />

                          <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${award.iconBg} border border-white/10 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-500`}>
                            <Icon className={`w-6 h-6 ${award.iconColor}`} />
                          </div>

                          <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">{award.year}</p>
                          <h3 className="font-['Space_Grotesk'] text-lg font-bold text-white mb-3 leading-tight">{award.title}</h3>
                          <p className="text-sm text-slate-400 leading-relaxed">{award.description}</p>
                        </div>
                      </motion.div>
                    )
                  })}
                </motion.div>
              )}

              {/* CERTIFICATIONS TAB */}
              {activeTab === 'certifications' && (
                <motion.div
                  key="certifications"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-5 w-full"
                >
                  {certificationsData.map((cert, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.07 }}
                      className="relative"
                    >
                      <div className="absolute -inset-2 rounded-[1.6rem] border border-white/[0.04] bg-white/[0.01] pointer-events-none" />
                      <div className="relative border border-white/10 bg-white/[0.03] backdrop-blur-xl rounded-2xl p-6 hover:border-white/20 transition-all group shadow-xl overflow-hidden">
                        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/15 to-transparent" />

                        {/* Index number watermark */}
                        <span className="absolute top-4 right-5 font-['Space_Grotesk'] font-black text-4xl text-white/[0.04] select-none leading-none">
                          {String(index + 1).padStart(2, '0')}
                        </span>

                        <div className="flex items-start gap-4">
                          <CheckCircle2 className="w-5 h-5 text-blue-400 opacity-60 group-hover:opacity-100 transition-opacity flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="text-sm font-bold text-white group-hover:text-white transition-colors leading-snug mb-1">{cert.title}</p>
                            <p className="text-xs text-slate-500 font-medium">{cert.subtitle}</p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              )}

            </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
