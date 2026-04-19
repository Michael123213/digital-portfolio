import { motion } from 'motion/react'

export function BrandEmblem() {
  return (
    <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 z-20 pointer-events-none">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, delay: 1.5, ease: [0.19, 1, 0.22, 1] }}
        className="relative"
      >
        <div className="absolute inset-0 bg-blue-500/[0.06] rounded-full blur-3xl scale-[2]" />

        <div className="relative w-40 h-40 flex items-center justify-center">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900/90 to-slate-950/95 rounded-full border border-slate-700/40 backdrop-blur-2xl shadow-2xl" />

          <div className="absolute inset-2 rounded-full bg-gradient-to-br from-blue-500/[0.02] to-transparent" />

          <div className="relative w-20 h-20">
            <svg
              viewBox="0 0 100 100"
              className="w-full h-full text-slate-500/30"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              strokeLinecap="round"
            >
              <path
                d="M 50 15 L 80 32.5 L 80 67.5 L 50 85 L 20 67.5 L 20 32.5 Z"
                className="stroke-current opacity-60"
              />

              <path d="M 30 60 L 30 40 L 40 50 L 50 40 L 50 60" className="stroke-current opacity-40" strokeWidth="1.5" />

              <circle cx="50" cy="50" r="2" fill="currentColor" className="text-blue-400/40" />

              <circle cx="50" cy="20" r="1.5" fill="currentColor" className="text-slate-600/30" />
              <circle cx="75" cy="35" r="1.5" fill="currentColor" className="text-slate-600/30" />
              <circle cx="25" cy="65" r="1.5" fill="currentColor" className="text-slate-600/30" />
            </svg>
          </div>

          <motion.div
            className="absolute inset-6 border border-slate-600/10 rounded-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 80, repeat: Infinity, ease: 'linear' }}
          />
        </div>
      </motion.div>

      <motion.div
        initial={{ scaleY: 0, opacity: 0 }}
        animate={{ scaleY: 1, opacity: 1 }}
        transition={{ duration: 1.5, delay: 2.5, ease: 'easeOut' }}
        className="absolute top-full left-1/2 transform -translate-x-1/2 w-[1px] h-40 bg-gradient-to-b from-slate-600/30 via-slate-700/20 to-transparent origin-top"
      />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 3 }}
        className="absolute top-full left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-blue-500/[0.03] rounded-full blur-2xl"
      />
    </div>
  )
}
