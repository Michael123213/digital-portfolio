import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { GraduationCap, Award, Trophy, Users, Medal, Calendar, Star, Cpu } from 'lucide-react'

const tabs = [
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'awards', label: 'Awards & Leadership' },
  { id: 'training', label: 'Certifications & Training' },
]

const educationData = [
  {
    degree: "Bachelor of Science in Computer Engineering",
    school: "Cebu Institute of Technology – University",
    period: "2022 – 2026",
    honors: "DOST-SEI Scholar",
    cumLaude: "Cum Laude",
    graduated: true,
    description: "Graduated Cum Laude with specialization in Network Infrastructure, IoT Systems, and Software Development. Recognized for academic excellence, research contributions in embedded systems and smart technologies, and honored at the DOST In Touch with Excellence ceremony.",
    ceremony: "Honored at the DOST In Touch with Excellence Ceremony"
  }
]

const awardsData = [
  {
    icon: Star,
    title: "DOST In Touch with Excellence",
    description: "Honored at the DOST In Touch with Excellence ceremony — a recognition event for outstanding DOST scholars who demonstrated exceptional academic performance and national contribution.",
    year: "2026",
    iconBg: "from-yellow-500/20 to-amber-700/10",
    iconColor: "text-yellow-400",
    accentLine: "via-yellow-500/20",
    borderHover: "hover:border-yellow-500/30",
  },
  {
    icon: Award,
    title: "DOST-SEI Scholar",
    description: "Awarded full scholarship by the Department of Science and Technology (2022–2026) for academic excellence and STEM dedication.",
    year: "2022–2026",
    iconBg: "from-blue-500/20 to-blue-700/10",
    iconColor: "text-blue-400",
    accentLine: "via-blue-500/20",
    borderHover: "hover:border-blue-500/30",
  },
  {
    icon: Trophy,
    title: "Outstanding SK Counselor",
    description: "Recognized for exceptional community service and leadership in youth initiatives, Samboan, Cebu.",
    year: "2023–2024",
    iconBg: "from-emerald-500/20 to-teal-700/10",
    iconColor: "text-emerald-400",
    accentLine: "via-emerald-500/20",
    borderHover: "hover:border-emerald-500/30",
  },
  {
    icon: Users,
    title: "Sangguniang Kabataang Counselor",
    description: "Elected SK Counselor representing San Sebastian, Samboan, Cebu in community leadership.",
    year: "2022–2024",
    iconBg: "from-purple-500/20 to-indigo-700/10",
    iconColor: "text-purple-400",
    accentLine: "via-purple-500/20",
    borderHover: "hover:border-purple-500/30",
  },
  {
    icon: Medal,
    title: "Capstone Incubation — SINERGY TBI",
    description: "PARecycle (AI-integrated smart recycling unit with IoT monitoring) secured incubator support under Silliman University SINERGY Technology Business Incubator after a successful capstone defense.",
    year: "2026",
    iconBg: "from-cyan-500/20 to-teal-700/10",
    iconColor: "text-cyan-400",
    accentLine: "via-cyan-500/20",
    borderHover: "hover:border-cyan-500/30",
  },
]

const trainingData = [
  {
    title: "AI Users Training NCIII — AI Automation & Generative AI",
    issuer: 'TESDA / ADVANCE by StackTrek',
    period: '2026 — 5-day intensive',
    accentText: 'text-violet-400',
    accentBorder: 'border-violet-500/30',
    dotColor: 'bg-violet-500',
    accentLine: 'via-violet-500/20',
    borderHover: 'hover:border-violet-500/30',
    certified: true,
    description:
      'Official TESDA NCIII Certification in AI Automation & Generative AI workflows. Covered practical AI automation, generative AI tools, real-world workflow implementation, and modern AI platforms — earning a nationally recognized NCIII competency certificate.',
    tags: ['AI Automation', 'Generative AI', 'Activepieces', 'Workflow Automation', 'TESDA NCIII', 'Certified'],
  },
  {
    title: 'Hands-On AI: Automate Data Analytics & Reporting with n8n',
    issuer: 'Online Course',
    period: '2026',
    accentText: 'text-orange-400',
    accentBorder: 'border-orange-500/30',
    dotColor: 'bg-orange-500',
    accentLine: 'via-orange-500/20',
    borderHover: 'hover:border-orange-500/30',
    certified: true,
    description:
      'Completed a hands-on course focused on automating data analytics and reporting pipelines using n8n. Covered building multi-step automation workflows, integrating AI analysis into data pipelines, and generating automated reports — directly applicable to remote data operations roles.',
    tags: ['n8n', 'Data Analytics', 'Workflow Automation', 'AI Reporting', 'Business Intelligence'],
  },
  {
    title: "DOST Scholars Technopreneurship Training Program",
    issuer: 'DOST-SEI',
    period: '6 months',
    accentText: 'text-blue-400',
    accentBorder: 'border-blue-500/30',
    dotColor: 'bg-blue-500',
    accentLine: 'via-blue-500/20',
    borderHover: 'hover:border-blue-500/30',
    certified: false,
    description:
      'Completed a six-month innovation and technology-based project development program hosted by DOST-SEI. Participated in networking sessions with industry leaders and investors from TEASK, ADABIOTECH, and LiveANest Philippines.',
    tags: ['Technopreneurship', 'Innovation', 'Project Development', 'Industry Networking'],
  },
]

export default function About() {
  const [activeTab, setActiveTab] = useState('about')

  return (
    <section id="leadership" data-theme="about" className="section-theme relative min-h-full overflow-hidden bg-gradient-to-b from-[#090f2b] via-[#12183f] to-[#080d24] px-6 py-8 md:py-10">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/70 to-transparent shadow-[0_0_20px_rgba(56,189,248,0.7)]" />
      <div className="absolute top-1/4 right-1/4 h-[750px] w-[750px] rounded-full bg-gradient-to-br from-cyan-500/16 via-blue-600/12 to-transparent blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 h-[700px] w-[700px] rounded-full bg-gradient-to-tr from-indigo-600/20 via-cyan-500/12 to-transparent blur-[140px] pointer-events-none" />
      <div className="max-w-5xl mx-auto relative z-10">

        {/* Section Header */}
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="mb-6">
          <div className="mb-5 flex items-center gap-5">
            <div className="section-accent-line h-[2px] w-14 animate-pulse-accent" />
            <span className="section-accent-text text-xs font-bold uppercase tracking-[0.25em]">Achievements</span>
          </div>
          <h2 className="font-['Space_Grotesk'] text-5xl md:text-7xl font-bold leading-[0.92] tracking-tight">
            ABOUT &amp; <span className="bg-gradient-to-r from-white via-cyan-200 to-sky-400 bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(56,189,248,0.35)]">LEADERSHIP</span>
          </h2>
        </motion.div>

        {/* Tab Navigation */}
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex flex-wrap gap-2 mb-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative px-6 py-3 rounded-2xl text-sm font-semibold transition-all duration-300 ${activeTab === tab.id ? 'text-white' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
            >
              <span className="relative z-10">{tab.label}</span>
              {activeTab === tab.id && (
                <motion.div layoutId="activeTab" className="absolute inset-0 bg-white/10 border border-white/20 rounded-2xl" transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }} />
              )}
            </button>
          ))}
        </motion.div>

        {/* Tab Content */}
        <div className="relative min-h-[400px]">
          <AnimatePresence mode="wait">

            {/* ABOUT TAB */}
            {activeTab === 'about' && (
              <motion.div key="about" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.4 }} className="grid gap-5 lg:grid-cols-2">
                <div className="rounded-2xl border border-cyan-400/30 bg-slate-900/70 p-6 backdrop-blur-xl">
                  <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">Professional profile</p>
                  <p className="text-base leading-relaxed text-slate-200">I am a Computer Engineering graduate, DOST Scholar, AI Automation Specialist, and elected Sangguniang Kabataan Councilor focused on creating efficient, scalable technical and community solutions.</p>
                </div>
                <div className="rounded-2xl border border-sky-400/30 bg-slate-900/70 p-6 backdrop-blur-xl">
                  <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-sky-300">Technical and public leadership</p>
                  <p className="text-base leading-relaxed text-slate-200">My experience bridges hardware-software integration, full-stack development, workflow automation, enterprise IT operations, and public leadership. At NCR Voyix, I provide tier-1 technical support for enterprise accounts; as an SK Councilor for Barangay San Sebastian, I manage youth programs and improve local administration through digital systems.</p>
                </div>
              </motion.div>
            )}

            {/* EDUCATION TAB */}
            {activeTab === 'education' && (
              <motion.div key="education" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.4 }} className="w-full">
                {educationData.map((edu, index) => (
                  <div key={index} className="relative">
                    <div className="absolute -inset-2 rounded-[1.8rem] border border-white/[0.04] bg-white/[0.01] pointer-events-none" />
                    <div className="relative border border-white/20 bg-slate-900/70 backdrop-blur-xl rounded-2xl p-8 md:p-10 overflow-hidden group shadow-[0_12px_40px_rgba(0,0,0,0.45)] hover:border-amber-400/40 transition-all">
                      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />

                      {/* Top row */}
                      <div className="flex items-start justify-between gap-4 mb-6">
                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-white/10 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-500">
                          <GraduationCap className="w-7 h-7 text-blue-400" />
                        </div>
                        <div className="flex flex-wrap gap-2 justify-end">
                          {edu.graduated && (
                            <span className="inline-block text-xs font-bold text-green-300 bg-green-500/10 px-4 py-2 rounded-full border border-green-500/30 whitespace-nowrap tracking-wide uppercase">
                              ✓ Graduated
                            </span>
                          )}
                          {edu.cumLaude && (
                            <span className="inline-block text-xs font-bold text-amber-300 bg-amber-500/10 px-4 py-2 rounded-full border border-amber-500/30 whitespace-nowrap tracking-wide uppercase">
                              {edu.cumLaude}
                            </span>
                          )}
                          {edu.honors && (
                            <span className="inline-block text-xs font-bold text-blue-300 bg-blue-500/10 px-4 py-2 rounded-full border border-blue-500/20 whitespace-nowrap tracking-wide uppercase">
                              {edu.honors}
                            </span>
                          )}
                        </div>
                      </div>

                      <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-400/80 mb-2">{edu.school}</p>
                      <h3 className="font-['Space_Grotesk'] text-xl md:text-2xl font-bold text-white mb-1 leading-tight">{edu.degree}</h3>
                      <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500 mb-6">{edu.period}</p>

                      <div className="h-px w-full bg-white/[0.06] mb-6" />
                      <p className="text-base text-slate-200 leading-relaxed mb-5">{edu.description}</p>

                      {/* DOST ceremony highlight */}
                      {edu.ceremony && (
                        <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-yellow-500/[0.07] border border-yellow-500/20">
                          <Star className="w-4 h-4 text-yellow-400 flex-shrink-0" />
                          <p className="text-sm text-yellow-300 font-semibold">{edu.ceremony}</p>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

            {/* AWARDS TAB */}
            {activeTab === 'awards' && (
              <motion.div key="awards" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.4 }} className="grid grid-cols-1 md:grid-cols-2 gap-5 w-full">
                {awardsData.map((award, index) => {
                  const Icon = award.icon
                  return (
                    <motion.div key={index} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: index * 0.08 }} className="relative">
                      <div className="absolute -inset-2 rounded-[1.6rem] border border-white/[0.04] bg-white/[0.01] pointer-events-none" />
                      <div className={`relative border border-white/20 bg-slate-900/70 backdrop-blur-xl rounded-2xl p-7 ${award.borderHover} transition-all overflow-hidden group shadow-[0_12px_40px_rgba(0,0,0,0.45)] h-full`}>
                        <div className={`absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent ${award.accentLine} to-transparent`} />
                        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${award.iconBg} border border-white/10 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-500`}>
                          <Icon className={`w-6 h-6 ${award.iconColor}`} />
                        </div>
                        <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">{award.year}</p>
                        <h3 className="font-['Space_Grotesk'] text-lg font-bold text-white mb-3 leading-tight">{award.title}</h3>
                        <p className="text-sm text-slate-200 leading-relaxed">{award.description}</p>
                      </div>
                    </motion.div>
                  )
                })}
              </motion.div>
            )}

            {/* TRAINING TAB */}
            {activeTab === 'training' && (
              <motion.div key="training" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.4 }} className="grid grid-cols-1 md:grid-cols-2 gap-5 w-full">
                {trainingData.map((item, index) => (
                  <motion.div key={index} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: index * 0.1 }} className="relative">
                    <div className="absolute -inset-2 rounded-[1.6rem] border border-white/[0.04] bg-white/[0.01] pointer-events-none" />
                    <div className={`relative border border-white/20 bg-slate-900/70 backdrop-blur-xl rounded-2xl p-7 ${item.borderHover} transition-all overflow-hidden group shadow-[0_12px_40px_rgba(0,0,0,0.45)] h-full flex flex-col gap-5`}>
                      <div className={`absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent ${item.accentLine} to-transparent`} />

                      <div className="flex items-center gap-2 flex-wrap">
                        <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border ${item.accentBorder} bg-white/[0.03]`}>
                          <div className={`w-1.5 h-1.5 rounded-full ${item.dotColor}`} />
                          <span className="text-xs font-bold uppercase tracking-widest text-slate-300">{item.issuer}</span>
                        </div>
                        {item.certified && (
                          <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold text-green-300 bg-green-500/10 border border-green-500/30 uppercase tracking-wide">
                            ✓ Certified
                          </span>
                        )}
                      </div>

                      <div>
                        <h3 className="font-['Space_Grotesk'] text-lg font-bold text-white leading-snug mb-3">{item.title}</h3>
                        <div className="flex items-center gap-2 text-sm text-slate-400">
                          <Calendar className="w-4 h-4 text-slate-500" />
                          <span>{item.period}</span>
                        </div>
                      </div>

                      <div className="h-px w-full bg-white/[0.06]" />
                      <p className="text-sm text-slate-200 leading-relaxed flex-1">{item.description}</p>

                      <div className="flex flex-wrap gap-2">
                        {item.tags.map((tag, i) => (
                          <span key={i} className="px-3 py-1 rounded-lg text-xs font-semibold text-slate-300 bg-white/5 border border-white/10">{tag}</span>
                        ))}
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
