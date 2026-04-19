import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import ConstellationBackground from './ConstellationBackground'
import { BrandEmblem } from './BrandEmblem'

export default function Hero() {
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const professionalTitle = 'IT SUPPORT & NETWORKING • UI/UX DESIGNER • FRONTEND DEVELOPER'
  const summary = 'Computer Engineering student and DOST Scholar passionate about crafting premium digital experiences. I bridge the gap between elegant UI/UX design, robust frontend development, and rigorous QA testing to build accessible, user-centered applications.'

  const renderLetterSeriesLight = (word, startIndex, baseDelay, options = {}) => {
    const {
      peakOpacity = 0.55,
      duration = 0.36,
      blurClass = 'blur-[0.8px]',
      extraClass = '',
      stepDelay = 0.08,
      cycleDelay = 2.2
    } = options

    return word.split('').map((char, index) => {
      const glowDelay = baseDelay + index * stepDelay

      return (
        <span key={`${word}-${index}`} className="relative inline-block">
          <span>{char}</span>
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, peakOpacity, 0] }}
            transition={{
              duration,
              delay: glowDelay,
              ease: 'easeInOut',
              repeat: 0
            }}
            className={`absolute inset-0 text-white pointer-events-none ${blurClass} ${extraClass}`}
            aria-hidden="true"
          >
            {char}
          </motion.span>
        </span>
      )
    })
  }

  const renderAngeloBinaryFlow = (word = 'ANGELO', baseDelay = 2.35) => {
    const letters = word.split('')
    const totalLetters = letters.length

    const binaryStart = 0.4
    const binaryStep = 1
    const binaryPulse = 0.24

    const phaseOneEnd = binaryStart + (totalLetters - 1) * binaryStep + 0.8

    const sweepGap = 0.7
    const sweepStep = 0.23
    const sweepPulse = 0.18

    const sweepRightToLeftStart = phaseOneEnd + sweepGap
    const sweepLeftToRightStart = sweepRightToLeftStart + (totalLetters - 1) * sweepStep + 0.8

    const cycleDuration = sweepLeftToRightStart + (totalLetters - 1) * sweepStep + 0.9

    return letters.map((char, index) => {
      const binaryAt = binaryStart + index * binaryStep
      const rtlAt = sweepRightToLeftStart + (totalLetters - 1 - index) * sweepStep
      const ltrAt = sweepLeftToRightStart + index * sweepStep

      const times = [
        0,
        Math.max(0, binaryAt - 0.05),
        binaryAt,
        binaryAt + binaryPulse,
        binaryAt + binaryPulse * 1.8,
        Math.max(binaryAt + binaryPulse * 1.8, rtlAt - 0.04),
        rtlAt,
        rtlAt + sweepPulse,
        Math.max(rtlAt + sweepPulse, ltrAt - 0.04),
        ltrAt,
        ltrAt + sweepPulse,
        cycleDuration
      ].map((value) => value / cycleDuration)

      return (
        <span key={`${word}-binary-${index}`} className="relative inline-block">
          <span>{char}</span>
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0, 0.82, 0.15, 0.55, 0.15, 0.9, 0.2, 0.15, 0.92, 0.22, 0] }}
            transition={{
              duration: cycleDuration,
              delay: baseDelay,
              times,
              ease: 'linear',
              repeat: 0
            }}
            className="absolute inset-0 text-white pointer-events-none blur-[1.2px] drop-shadow-[0_0_10px_rgba(255,255,255,0.28)]"
            aria-hidden="true"
          >
            {char}
          </motion.span>
        </span>
      )
    })
  }

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#050508] px-6 py-24 snap-start scroll-mt-0">
      {/* Constellation background - brighter and denser */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2, delay: 0, ease: 'easeOut' }}
        className="absolute inset-0"
      >
        <ConstellationBackground density="medium" showMeteors={true} opacity={0.9} />
      </motion.div>

      {/* Floating animated orbs for dynamic feel */}
      <motion.div 
        animate={{ 
          x: [0, 100, -100, 0],
          y: [0, -100, 100, 0],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        className="absolute top-1/4 left-1/3 w-[800px] h-[800px] bg-blue-600/[0.15] rounded-full blur-[150px]"
      />
      <motion.div 
        animate={{ 
          x: [0, -150, 150, 0],
          y: [0, 150, -150, 0],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
        className="absolute bottom-1/4 right-1/3 w-[600px] h-[600px] bg-purple-600/[0.12] rounded-full blur-[120px]"
      />

      {/* Dot pattern (0.5s) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2.5, delay: 0.5, ease: 'easeOut' }}
        className="absolute inset-0"
        style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)',
          backgroundSize: '80px 80px',
          opacity: 0.02
        }}
      />

      {/* Purple glow (0.6s) */}
      <motion.div 
        className="absolute top-2/3 right-1/4 w-[700px] h-[700px] bg-purple-600/[0.06] rounded-full blur-[140px]"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2, delay: 0.6, ease: 'easeOut' }}
      />

      {/* Lighter vignette - fade in smoothly */}
      <motion.div 
        className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2, delay: 0.8, ease: 'easeOut' }}
      />

      {/* Cyan glow (0.9s) */}
      <motion.div 
        className="absolute bottom-1/4 left-1/4 w-[500px] h-[500px] bg-cyan-600/[0.04] rounded-full blur-[100px]"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2, delay: 0.9, ease: 'easeOut' }}
      />

      {/* Side vignette (1s) - much lighter */}
      <motion.div 
        className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/30"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2, delay: 1, ease: 'easeOut' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto text-center">
        {/* Progressive content reveal */}
        
        {/* Badge appears first - subtle and soft */}
        <motion.div
          initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1, delay: 1.5, ease: [0.19, 1, 0.22, 1] }}
          className="mb-16"
        >
          <span className="inline-block px-6 py-3 border border-slate-700/80 rounded-full text-sm font-medium text-slate-400 tracking-[0.2em] uppercase backdrop-blur-sm bg-slate-950/40">
            Available for Opportunities
          </span>
        </motion.div>

        {/* Main name - THE premium entrance moment */}
        <div className="relative mb-10">
          {/* Spotlight effect behind name */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 2, delay: 2, ease: 'easeOut' }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-blue-500/[0.08] rounded-full blur-[120px] -z-10"
          />

          <h1 className="font-['Space_Grotesk'] text-[5rem] sm:text-[7rem] md:text-[9rem] lg:text-[12rem] xl:text-[14rem] font-bold text-white tracking-tighter leading-[0.85] select-none">
            
            {/* MICHAEL - First part of the name */}
            <motion.span
              initial={{ opacity: 0, y: 48, scale: 0.96, filter: 'blur(24px)' }}
              animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
              transition={{ duration: 1.34, delay: 1.96, ease: [0.19, 1, 0.22, 1] }}
              className="block relative"
            >
              {/* Base static text with the glowing letter effect */}
              <span className="relative inline-block z-10">
                {renderLetterSeriesLight('MICHAEL', 0, 2.35, {
                  stepDelay: 0.12,
                  cycleDelay: 2.6
                })}
              </span>

              {/* Shimmer overlay - absolutely positioned on top */}
              <motion.span
                initial={{ backgroundPosition: '-200% center' }}
                animate={{ backgroundPosition: '200% center' }}
                transition={{ duration: 2.15, delay: 2.62, ease: 'easeInOut' }}
                style={{
                  backgroundImage: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4) 50%, transparent)',
                  backgroundSize: '200% 100%',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  color: 'transparent'
                }}
                className="absolute inset-0 z-20 pointer-events-none select-none"
                aria-hidden="true"
              >
                MICHAEL
              </motion.span>
              
              {/* Glow pulse behind MICHAEL */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.4, 0] }}
                transition={{ duration: 2.15, delay: 2.36, ease: 'easeInOut' }}
                className="absolute inset-0 blur-3xl bg-white/20 -z-10"
              />
            </motion.span>

            {/* ANGELO - Middle part with gradient */}
            <motion.span
              initial={{ opacity: 0, y: 48, scale: 0.96, filter: 'blur(24px)' }}
              animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
              transition={{ duration: 1.34, delay: 2.31, ease: [0.19, 1, 0.22, 1] }}
              className="block relative"
            >
              {/* Base text with gradient and binary glitch effect */}
              <span className="relative inline-block z-10 bg-gradient-to-r from-slate-200 via-slate-400 to-slate-600 bg-clip-text text-transparent">
                {renderAngeloBinaryFlow('ANGELO', 2.35)}
              </span>

              {/* Shimmer overlay */}
              <motion.span
                initial={{ backgroundPosition: '-200% center' }}
                animate={{ backgroundPosition: '200% center' }}
                transition={{ duration: 2.15, delay: 2.92, ease: 'easeInOut' }}
                style={{
                  backgroundImage: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.5) 50%, transparent)',
                  backgroundSize: '200% 100%',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  color: 'transparent'
                }}
                className="absolute inset-0 z-20 pointer-events-none select-none"
                aria-hidden="true"
              >
                ANGELO
              </motion.span>

              {/* Glow pulse behind ANGELO */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.3, 0] }}
                transition={{ duration: 2.15, delay: 2.64, ease: 'easeInOut' }}
                className="absolute inset-0 blur-3xl bg-slate-400/20 -z-10"
              />
            </motion.span>

            {/* RUSIANA - Last part with lighter weight */}
            <motion.span
              initial={{ opacity: 0, y: 48, scale: 0.96, filter: 'blur(24px)' }}
              animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
              transition={{ duration: 1.34, delay: 2.66, ease: [0.19, 1, 0.22, 1] }}
              className="block font-light text-slate-500 relative"
            >
              {/* Base text with glowing effect */}
              <span className="relative inline-block z-10 text-slate-500">
                {renderLetterSeriesLight('RUSIANA', 13, 2.35, {
                  stepDelay: 0.12,
                  cycleDelay: 2.6
                })}
              </span>

              {/* Shimmer overlay */}
              <motion.span
                initial={{ backgroundPosition: '-200% center' }}
                animate={{ backgroundPosition: '200% center' }}
                transition={{ duration: 2.15, delay: 3.22, ease: 'easeInOut' }}
                style={{
                  backgroundImage: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3) 50%, transparent)',
                  backgroundSize: '200% 100%',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  color: 'transparent'
                }}
                className="absolute inset-0 z-20 pointer-events-none select-none"
                aria-hidden="true"
              >
                RUSIANA
              </motion.span>

              {/* Glow pulse behind RUSIANA */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.25, 0] }}
                transition={{ duration: 2.15, delay: 2.92, ease: 'easeInOut' }}
                className="absolute inset-0 blur-3xl bg-slate-500/15 -z-10"
              />
            </motion.span>
          </h1>

          {/* Elegant frame lines that appear with the name */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 1.2, delay: 3.34, ease: [0.19, 1, 0.22, 1] }}
            className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 w-32 h-px bg-gradient-to-r from-transparent via-slate-600/60 to-transparent"
          />
        </div>

        {/* Role line appears after name */}
        <div className="max-w-3xl mx-auto mb-20 space-y-8">
          <motion.p 
          className="text-lg font-semibold text-slate-400 tracking-[0.15em] uppercase mb-8"
          initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 1, delay: 4.45, ease: [0.19, 1, 0.22, 1] }}
        >
          {professionalTitle}
        </motion.p>

          {/* Supporting sentence appears after role */}
          <motion.p 
            className="text-xl md:text-2xl text-white leading-relaxed font-light"
            initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 1, delay: 5.0, ease: [0.19, 1, 0.22, 1] }}
          >
            {summary}
            <br className="hidden md:block" />
          </motion.p>
        </div>

        {/* CTA buttons appear last */}
        <motion.div 
          className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1, delay: 5.55, ease: [0.19, 1, 0.22, 1] }}
        >
          <motion.button
            onClick={() => scrollToSection('projects')}
            whileHover={{ scale: 1.05, y: -4 }}
            whileTap={{ scale: 0.97 }}
            className="group px-16 py-4 bg-white text-black rounded-lg text-base font-semibold hover:bg-white/90 transition-all duration-300 flex items-center gap-3 shadow-lg hover:shadow-xl border border-white/20"
          >
            View Projects
            <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
          </motion.button>

          <motion.button
            onClick={() => scrollToSection('contact')}
            whileHover={{ scale: 1.05, y: -4 }}
            whileTap={{ scale: 0.97 }}
            className="px-16 py-4 border border-white/30 bg-white/10 backdrop-blur-md text-white rounded-lg text-base font-semibold hover:border-white/50 hover:bg-white/20 transition-all duration-300"
          >
            Contact Me
          </motion.button>
        </motion.div>
      </div>

      {/* Scroll Indicator (6.2s) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 6.55, duration: 1 }}
        className="absolute bottom-16 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-[2px] h-20 bg-gradient-to-b from-transparent via-slate-600 to-transparent"
        />
      </motion.div>
    </section>
  )
}
