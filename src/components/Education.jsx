import { motion } from 'motion/react'
import { GraduationCap } from 'lucide-react'

export default function Education() {
  const education = [
    {
      degree: "Bachelor of Science in Computer Engineering",
      school: "Cebu Institute of Technology – University",
      period: "2022 - 2026",
      honors: "Cum Laude · DOST-SEI Scholar",
      description: "Specialized in Network Infrastructure, IoT Systems, and Software Development. Recognized for academic excellence and research contributions in embedded systems and smart technologies."
    }
  ]

  return (
    <section className="relative py-32 px-6 bg-[#0a0a0f] md:py-40">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-24"
        >
          <h2 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="text-blue-400">Education</span>
          </h2>
        </motion.div>

        {education.map((edu, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="border border-white/10 bg-white/[0.05] backdrop-blur-md rounded-lg p-8 hover:border-white/20 hover:bg-white/[0.08] hover:shadow-lg transition-all relative overflow-hidden"
          >
            {/* White gradient top edge */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent\" />
            <div className="flex items-start gap-6">
              <div className="w-12 h-12 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center flex-shrink-0">
                <GraduationCap className="w-8 h-8 text-blue-400" />
              </div>
              
              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-2xl font-bold text-white">{edu.degree}</h3>
                  {edu.honors && (
                    <span className="text-sm text-blue-400 bg-blue-600/10 px-4 py-2 rounded-full border border-blue-600/20">
                      {edu.honors}
                    </span>
                  )}
                </div>
                <p className="text-base text-slate-300 mb-2">{edu.school}</p>
                <p className="text-base text-slate-500 mb-4">{edu.period}</p>
                <p className="text-base text-slate-300 leading-relaxed">
                  {edu.description}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
