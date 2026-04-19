import { motion } from 'motion/react'
import { Users, Heart, BookOpen, Lightbulb } from 'lucide-react'

export default function Leadership() {
  const leadership = [
    {
      icon: Users,
      title: "Sangguniang Kabataang Counselor",
      description: "Elected SK Counselor representing San Sebastian, Samboan, Cebu"
    },
    {
      icon: Heart,
      title: "Outstanding SK Counselor",
      description: "Recognized for exceptional community service and leadership in youth initiatives"
    },
    {
      icon: BookOpen,
      title: "DOST-SEI Scholar",
      description: "Awarded scholarship 2022-2026 for academic excellence and STEM dedication"
    },
    {
      icon: Lightbulb,
      title: "Academic Achiever",
      description: "Recognized for consistent academic excellence and innovative research projects"
    }
  ]

  return (
    <section className="relative py-32 px-6 bg-[#0a0a0f] md:py-40">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-24"
        >
          <h2 className="text-5xl md:text-7xl font-bold mb-6">
            Leadership & <span className="text-blue-400">Community</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {leadership.map((item, index) => {
            const Icon = item.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="border border-white/10 bg-white/[0.05] backdrop-blur-md rounded-lg p-6 hover:border-white/20 hover:bg-white/[0.08] hover:shadow-lg transition-all relative overflow-hidden"
              >
                {/* White gradient top edge */}
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                <div className="flex items-start gap-6">
                  <div className="w-10 h-10 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-7 h-7 text-blue-400" />
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      {item.description}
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
