import { motion } from 'motion/react'
import { Award, Trophy, Star, Medal } from 'lucide-react'

export default function Achievements() {
  const achievements = [
    {
      icon: Award,
      title: "DOST-SEI Scholar",
      description: "Awarded full scholarship by the Department of Science and Technology (2022-2026) for academic excellence and STEM dedication",
      year: "2022-2026"
    },
    {
      icon: Trophy,
      title: "Outstanding SK Counselor",
      description: "Recognized for exceptional community service and leadership in youth initiatives, Samboan, Cebu",
      year: "2023-2024"
    },
    {
      icon: Star,
      title: "Sangguniang Kabataang Counselor",
      description: "Elected SK Counselor representing San Sebastian, Samboan, Cebu in community leadership",
      year: "2022-2024"
    },
    {
      icon: Medal,
      title: "Academic Achiever",
      description: "Recognized for consistent academic excellence and innovative research projects at Cebu Institute of Technology",
      year: "2022-2026"
    }
  ]

  return (
    <section className="relative py-32 px-6 bg-gradient-to-b from-[#0a0a0f] via-[#0f0f16]/30 to-[#0a0a0f] md:py-40">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-24"
        >
          <h2 className="text-5xl md:text-7xl font-bold mb-6">
            Achievements & <span className="text-blue-400">Recognition</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group border border-white/10 bg-white/[0.05] backdrop-blur-md rounded-lg p-6 hover:border-white/20 hover:bg-white/[0.08] hover:shadow-lg transition-all relative overflow-hidden"
              >
                {/* White gradient top edge */}
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                <div className="flex items-start gap-6">
                  <div className="w-10 h-10 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center group-hover:bg-white/15 transition-all flex-shrink-0">
                    <Icon className="w-8 h-8 text-blue-400" />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-xl font-bold text-white">{achievement.title}</h3>
                      <span className="text-xs text-slate-400 bg-slate-800/40 px-3 py-1 rounded-full whitespace-nowrap ml-4">
                        {achievement.year}
                      </span>
                    </div>
                    <p className="text-base text-slate-400 leading-relaxed">
                      {achievement.description}
                    </p>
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
