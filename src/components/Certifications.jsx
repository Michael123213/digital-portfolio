import { motion } from 'motion/react'
import { Calendar, Lightbulb, Bot } from 'lucide-react'
import ConstellationBackground from './ConstellationBackground'

const trainings = [
  {
    title: "DOST's Scholars Technopreneurship Training Program",
    issuer: 'DOST-SEI',
    period: '6 months',
    color: 'blue',
    accentText: 'text-blue-400',
    accentBorder: 'border-blue-500/30',
    dotColor: 'bg-blue-500',
    lineColor: 'from-blue-500/60',
    Icon: Lightbulb,
    description:
      'Completed a six-month innovation and technology-based project development program hosted by DOST-SEI. Participated in networking and learning sessions with industry leaders and investors from TEASK, ADABIOTECH, and LiveANest Philippines.',
    tags: ['Technopreneurship', 'Innovation', 'Project Development', 'Industry Networking'],
  },
  {
    title: 'AI Users Training NCIII',
    issuer: 'TESDA / ADVANCE by StackTrek',
    period: '2026 — 5-day intensive',
    color: 'purple',
    accentText: 'text-purple-400',
    accentBorder: 'border-purple-500/30',
    dotColor: 'bg-purple-500',
    lineColor: 'from-purple-500/60',
    Icon: Bot,
    description:
      'Completed a TESDA Advanced training program focused on AI automation, generative AI tools, and the implementation of practical AI workflows — covering real-world use cases with modern AI platforms.',
    tags: ['AI Automation', 'Generative AI', 'Activepieces', 'Workflow Automation', 'TESDA NCIII'],
  },
]

export default function Certifications() {
  return (
    <section
      id="training"
      className="relative bg-[#0a0a0f] px-6 py-32 md:py-40 snap-start scroll-mt-0 overflow-hidden"
      style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.025) 1px, transparent 1px)', backgroundSize: '32px 32px' }}
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-1/3 w-[600px] h-[600px] rounded-full bg-purple-600/[0.07] blur-[140px]" />
        <div className="absolute bottom-1/3 left-1/4 w-[500px] h-[500px] rounded-full bg-blue-600/[0.05] blur-[120px]" />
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
            <div className="h-[2px] w-14 bg-gradient-to-r from-blue-500/50 to-transparent" />
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-slate-500">
              Programs & Certifications
            </span>
          </div>
          <h2 className="font-['Space_Grotesk'] text-5xl font-bold leading-[0.92] tracking-tight text-white md:text-7xl">
            TRAINING &{' '}
            <span className="bg-gradient-to-r from-white via-slate-300 to-slate-500 bg-clip-text text-transparent">
              DEVELOPMENT
            </span>
          </h2>
        </motion.div>

        {/* Cards */}
        <div className="grid gap-8 md:grid-cols-2">
          {trainings.map((item, index) => {
            const Icon = item.Icon
            return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1], delay: index * 0.12 }}
              className="relative"
            >
              <div className="absolute -inset-2 rounded-[2.2rem] border border-white/[0.06] bg-white/[0.02] pointer-events-none" />
              <div className="relative rounded-[2rem] bg-white/[0.05] backdrop-blur-xl border border-white/[0.12] overflow-hidden shadow-2xl h-full">
                {/* Top accent line */}
                <div className={`h-px w-full bg-gradient-to-r ${item.lineColor} to-transparent`} />
                {/* Decorative icon watermark */}
                <div className="absolute top-6 right-6 pointer-events-none">
                  <Icon className={`w-28 h-28 ${item.accentText} opacity-[0.07]`} />
                </div>

                <div className="p-8 flex flex-col gap-6 h-full">

                  {/* Badge */}
                  <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border ${item.accentBorder} bg-white/[0.03] self-start`}>
                    <div className={`w-1.5 h-1.5 rounded-full ${item.dotColor}`} />
                    <span className="text-xs font-bold uppercase tracking-widest text-slate-300">
                      {item.issuer}
                    </span>
                  </div>

                  {/* Title */}
                  <div>
                    <h3 className="font-['Space_Grotesk'] text-xl md:text-2xl font-bold text-white leading-snug mb-3">
                      {item.title}
                    </h3>

                    <div className="flex items-center gap-2 text-sm text-slate-400">
                      <Calendar className="w-4 h-4 text-slate-500" />
                      <span>{item.period}</span>
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="h-px w-full bg-white/[0.06]" />

                  {/* Description */}
                  <p className="text-[15px] leading-relaxed text-slate-300 flex-1">
                    {item.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {item.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-300 bg-white/5 border border-white/10"
                      >
                        {tag}
                      </span>
                    ))}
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
