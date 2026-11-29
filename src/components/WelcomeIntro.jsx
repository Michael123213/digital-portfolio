import { motion, useAnimate } from 'motion/react'
import { useEffect } from 'react'
import ConstellationBackground from './ConstellationBackground'

export default function WelcomeIntro({ onComplete }) {
  const letters = 'WELCOME'.split('')
  const [scope, animate] = useAnimate()

  useEffect(() => {
    const sequence = async () => {
      // 1.8s total — letters finish ~1.55s, short hold then out
      await new Promise(resolve => setTimeout(resolve, 1800))

      // Quick fade out
      await animate(
        scope.current,
        { opacity: 0, scale: 1.03 },
        { duration: 0.5, ease: [0.19, 1, 0.22, 1] }
      )

      if (onComplete) onComplete()
    }

    sequence()
  }, [animate, onComplete, scope])

  const handleSkip = async () => {
    await animate(
      scope.current,
      { opacity: 0, scale: 1.03 },
      { duration: 0.3, ease: [0.19, 1, 0.22, 1] }
    )
    if (onComplete) onComplete()
  }

  return (
    <motion.div
      ref={scope}
      className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-b from-[#090e24] via-[#070914] to-[#070913] overflow-hidden cursor-pointer"
      initial={{ opacity: 1, scale: 1 }}
      onClick={handleSkip}
    >
      {/* Constellation atmosphere */}
      <ConstellationBackground density="sparse" showMeteors={false} opacity={0.35} />

      {/* Layered radiant ambient glow */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[800px] bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.3)_0%,rgba(147,51,234,0.22)_45%,transparent_70%)] blur-[110px]" />
      <div className="absolute top-1/3 left-1/2 transform -translate-x-1/2 w-[700px] h-[350px] bg-cyan-400/[0.22] rounded-full blur-[110px]" />

      {/* Subtle illuminated bloom */}
      <div className="absolute inset-0" style={{
        background: 'radial-gradient(circle at center, transparent 30%, rgba(7,9,19,0.5) 85%)'
      }} />

      {/* Premium light rays */}
      <motion.div
        className="absolute inset-0 opacity-[0.05]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.05 }}
        transition={{ duration: 2, delay: 0.5 }}
      >
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-px h-full bg-gradient-to-b from-cyan-400 via-white/10 to-transparent shadow-[0_0_15px_rgba(56,189,248,0.8)]" />
        <div className="absolute top-1/2 left-0 transform -translate-y-1/2 w-full h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent shadow-[0_0_15px_rgba(56,189,248,0.8)]" />
      </motion.div>

      {/* Centered text container */}
      <div className="relative z-10">
        {/* Top ornamental detail */}
        <motion.div
          className="flex items-center justify-center gap-3 mb-16"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.19, 1, 0.22, 1] }}
        >
          <div className="w-12 h-px bg-gradient-to-r from-transparent to-slate-600/40" />
          <div className="w-1.5 h-1.5 bg-blue-400/40 rounded-full" />
          <div className="w-12 h-px bg-gradient-to-l from-transparent to-slate-600/40" />
        </motion.div>

        {/* Letter animation container */}
        <div className="flex items-center justify-center gap-2 sm:gap-3 md:gap-4 px-6">
          {letters.map((letter, index) => (
            <motion.div
              key={index}
              className="relative"
              initial={{
                opacity: 0,
                scale: 0.3,
                filter: 'blur(20px)',
                y: 40
              }}
              animate={{
                opacity: 1,
                scale: 1,
                filter: 'blur(0px)',
                y: 0
              }}
              transition={{
                duration: 0.8,
                delay: index * 0.1 + 0.3,
                ease: [0.19, 1, 0.22, 1],
              }}
            >
              {/* Premium letter with layered effects */}
              <div className="relative">
                {/* Main letter */}
                <span
                  className="relative block text-7xl sm:text-8xl md:text-9xl lg:text-[10rem] font-bold text-white tracking-tighter"
                  style={{
                    fontFamily: 'Space Grotesk',
                    textShadow: `
                      0 0 40px rgba(59, 130, 246, 0.15),
                      0 0 60px rgba(59, 130, 246, 0.08)
                    `,
                  }}
                >
                  {letter}
                </span>

                {/* Animated shimmer pass */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  style={{
                    maskImage: 'linear-gradient(to bottom, transparent, black, transparent)',
                    WebkitMaskImage: 'linear-gradient(to bottom, transparent, black, transparent)'
                  }}
                  initial={{ x: '-200%' }}
                  animate={{ x: '200%' }}
                  transition={{
                    duration: 1.0,
                    delay: index * 0.1 + 0.9,
                    ease: 'easeInOut',
                  }}
                />
              </div>

              {/* Elegant pulsing glow */}
              <motion.div
                className="absolute inset-0 -z-10"
                style={{
                  background: 'radial-gradient(circle, rgba(59, 130, 246, 0.2) 0%, transparent 70%)',
                  filter: 'blur(20px)'
                }}
                animate={{
                  opacity: [0, 0.3, 0.2, 0.3, 0],
                  scale: [0.9, 1, 0.95, 1, 0.9]
                }}
                transition={{
                  duration: 1.5,
                  delay: index * 0.1 + 0.8,
                  ease: 'easeInOut',
                }}
              />

              {/* Letter base shadow */}
              <div
                className="absolute -inset-2 -z-20 blur-2xl opacity-40"
                style={{
                  background: 'radial-gradient(ellipse, rgba(59, 130, 246, 0.4) 0%, transparent 60%)'
                }}
              />
            </motion.div>
          ))}
        </div>

        {/* Bottom ornamental detail */}
        <motion.div
          className="flex items-center justify-center gap-3 mt-16"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2, ease: [0.19, 1, 0.22, 1] }}
        >
          <div className="w-12 h-px bg-gradient-to-r from-transparent to-slate-600/40" />
          <div className="w-1.5 h-1.5 bg-blue-400/40 rounded-full" />
          <div className="w-12 h-px bg-gradient-to-l from-transparent to-slate-600/40" />
        </motion.div>

        {/* Subtle tagline underneath */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4, ease: [0.19, 1, 0.22, 1] }}
        >
          <p className="text-slate-500 text-sm tracking-[0.4em] uppercase font-semibold">
            Engineering Excellence
          </p>
        </motion.div>
      </div>

      {/* Luxury corner accents */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.4 }}
      >
        <div className="absolute top-8 left-8 w-20 h-20 border-l border-t border-slate-800/30" />
        <div className="absolute top-8 right-8 w-20 h-20 border-r border-t border-slate-800/30" />
        <div className="absolute bottom-8 left-8 w-20 h-20 border-l border-b border-slate-800/30" />
        <div className="absolute bottom-8 right-8 w-20 h-20 border-r border-b border-slate-800/30" />
      </motion.div>

      {/* Prominent Skip Button — top center, always visible */}
      <motion.button
        onClick={handleSkip}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="absolute top-8 left-1/2 -translate-x-1/2 flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-md text-white text-sm font-semibold hover:bg-white/20 transition-all z-50"
      >
        Skip
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="13 17 18 12 13 7"/><polyline points="6 17 11 12 6 7"/></svg>
      </motion.button>
    </motion.div>
  )
}
