import { motion } from 'motion/react'
import { CheckCircle2 } from 'lucide-react'

export default function Certifications() {
  const certifications = [
    "DOST SEI Scholarship 6-Month Training Program in ICT",
    "ALLIANCE PH JUMPSTART PROGRAM - Software Development",
    "AI-Integrated Smart Recycling System - Lead Engineer",
    "HelmetVault IoT Secure Locker System Development",
    "Manual QA & Testing Professional",
    "Front-End UI/UX Design & Development"
  ]

  return (
    <section className="relative py-32 px-6 bg-gradient-to-b from-[#0a0a0f] via-[#0f0f16]/30 to-[#0a0a0f] md:py-40">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-24"
        >
          <h2 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="text-blue-400">Training & Development</span>
          </h2>
          <p className="text-xl text-slate-400">
            Professional programs and specialized training in technology and software development
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="border border-white/10 bg-white/[0.05] backdrop-blur-md rounded-lg p-6 text-center hover:border-white/20 hover:bg-white/[0.08] hover:shadow-lg transition-all group relative overflow-hidden"
            >
              {/* White gradient top edge */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
              <div className="flex flex-col items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center group-hover:bg-white/15 transition-all">
                  <CheckCircle2 className="w-6 h-6 text-blue-400" />
                </div>
                <p className="text-lg font-semibold text-slate-200 group-hover:text-white transition-colors">
                  {cert}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
