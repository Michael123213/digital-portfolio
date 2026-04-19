import { motion, useAnimate } from 'motion/react'
import { useEffect } from 'react'
import ConstellationBackground from './ConstellationBackground'

export default function WelcomeIntro({ onComplete }) {
  const letters = 'WELCOME'.split('')
  const [scope, animate] = useAnimate()

  useEffect(() => {
    const sequence = async () => {
      // Extended timing: 0.5s initial + (7 letters * 0.15s) + 2.0s hold = 3.55s
      await new Promise(resolve => setTimeout(resolve, 3550))
      
      // Elegant fade out with scale
      await animate(
        scope.current, 
        { opacity: 0, scale: 1.05 }, 
        { duration: 1.2, ease: [0.19, 1, 0.22, 1] }
      )
      
      // Notify parent
      if (onComplete) onComplete()
    }

    sequence()
  }, [animate, onComplete, scope])

  const handleSkip = async () => {
    await animate(
      scope.current, 
      { opacity: 0, scale: 1.05 }, 
      { duration: 0.4, ease: [0.19, 1, 0.22, 1] }
    )
    if (onComplete) onComplete()
  }

  return (
    <motion.div
      ref={scope}
      className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-b from-[#0a0a0f] via-[#0f0f16] to-[#0a0a0f] overflow-hidden cursor-pointer"
      initial={{ opacity: 1, scale: 1 }}
      onClick={handleSkip}
    >
      {/* Constellation atmosphere - very subtle and elegant */}
      <ConstellationBackground density="sparse" showMeteors={false} opacity={0.2} />

      {/* Layered ambient glow - more sophisticated */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-blue-500/[0.06] rounded-full blur-[200px]" />
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-400/[0.04] rounded-full blur-[150px]" />
      
      {/* Subtle radial vignette */}
      <div className="absolute inset-0" style={{
        background: 'radial-gradient(circle at center, transparent 20%, rgba(0,0,0,0.4) 80%)'
      }} />

      {/* Premium light rays */}
      <motion.div 
        className="absolute inset-0 opacity-[0.02]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.02 }}
        transition={{ duration: 2, delay: 0.5 }}
      >
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-px h-full bg-gradient-to-b from-white/20 via-white/5 to-transparent" />
        <div className="absolute top-1/2 left-0 transform -translate-y-1/2 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </motion.div>

      {/* Centered text container with refined spacing */}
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
                duration: 1.2,
                delay: index * 0.15 + 0.5,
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
                    duration: 1.5,
                    delay: index * 0.15 + 1.5,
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
                  duration: 2.5,
                  delay: index * 0.15 + 1.2,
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
          transition={{ duration: 1.2, delay: 2.2, ease: [0.19, 1, 0.22, 1] }}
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
          transition={{ duration: 1, delay: 2.8, ease: [0.19, 1, 0.22, 1] }}
        >
          <p className="text-slate-500 text-sm tracking-[0.4em] uppercase font-semibold">
            Engineering Excellence
          </p>
        </motion.div>
      </div>

      {/* Premium bottom indicator - breath timing */}
      <motion.div 
        className="absolute bottom-24 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-4"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 2.5, ease: [0.19, 1, 0.22, 1] }}
      >
        <div className="w-20 h-px bg-gradient-to-r from-transparent via-blue-400/40 to-transparent" />
        
        {/* Animated breathing dot */}
        <motion.div
          className="w-2 h-2 bg-blue-400/60 rounded-full shadow-lg shadow-blue-500/50"
          animate={{
            opacity: [0.3, 1, 0.3],
            scale: [0.8, 1.2, 0.8]
          }}
          transition={{
            duration: 2,
            repeat: 1,
            ease: 'easeInOut',
            delay: 0.5
          }}
        />
      </motion.div>

      {/* Luxury corner accents */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, delay: 1 }}
      >
        <div className="absolute top-8 left-8 w-20 h-20 border-l border-t border-slate-800/30" />
        <div className="absolute top-8 right-8 w-20 h-20 border-r border-t border-slate-800/30" />
        <div className="absolute bottom-8 left-8 w-20 h-20 border-l border-b border-slate-800/30" />
        <div className="absolute bottom-8 right-8 w-20 h-20 border-r border-b border-slate-800/30" />
      </motion.div>

      {/* Skip Hint */}
      <motion.div 
        className="absolute bottom-8 right-8 text-slate-500 text-xs tracking-widest uppercase"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        transition={{ duration: 1, delay: 1 }}
      >
        Click anywhere to skip
      </motion.div>
    </motion.div>
  )
}
