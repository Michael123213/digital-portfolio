import { motion } from 'motion/react'
import { ArrowRight, Bot, Globe, Zap } from 'lucide-react'
import ConstellationBackground from './ConstellationBackground'
import { ImageWithFallback } from './ImageWithFallback'

export default function Hero() {
  const profileImage = '/profile.jfif'

  const selectTab = (tab) => {
    window.dispatchEvent(new CustomEvent('portfolio-tab', { detail: tab }))
  }

  const professionalTitle = 'COMPUTER ENGINEER • AI AUTOMATION SPECIALIST • SK COUNCILOR'
  const summary = 'B.S. Computer Engineering graduate, Cum Laude and DOST Scholar, L1 Support Specialist at NCR Voyix, and active Sangguniang Kabataan Councilor. I build responsive web applications, zero-touch AI automation workflows, and reliable technical systems while leading youth initiatives in the community.'

  const renderLetterSeriesLight = (word, startIndex, baseDelay, options = {}) => {
    const {
      peakOpacity = 0.55,
      duration = 0.36,
      blurClass = 'blur-[0.8px]',
      extraClass = '',
      stepDelay = 0.08,
    } = options

    return word.split('').map((char, index) => {
      const glowDelay = baseDelay + index * stepDelay
      return (
        <span key={`${word}-${index}`} className="relative inline-block">
          <span>{char}</span>
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, peakOpacity, 0] }}
            transition={{ duration, delay: glowDelay, ease: 'easeInOut', repeat: 0 }}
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
      const times = [0, Math.max(0, binaryAt - 0.05), binaryAt, binaryAt + binaryPulse, binaryAt + binaryPulse * 1.8, Math.max(binaryAt + binaryPulse * 1.8, rtlAt - 0.04), rtlAt, rtlAt + sweepPulse, Math.max(rtlAt + sweepPulse, ltrAt - 0.04), ltrAt, ltrAt + sweepPulse, cycleDuration].map((v) => v / cycleDuration)
      return (
        <span key={`${word}-binary-${index}`} className="relative inline-block">
          <span>{char}</span>
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0, 0.82, 0.15, 0.55, 0.15, 0.9, 0.2, 0.15, 0.92, 0.22, 0] }}
            transition={{ duration: cycleDuration, delay: baseDelay, times, ease: 'linear', repeat: 0 }}
            className="absolute inset-0 text-white pointer-events-none blur-[1.2px] drop-shadow-[0_0_10px_rgba(255,255,255,0.28)]"
            aria-hidden="true"
          >
            {char}
          </motion.span>
        </span>
      )
    })
  }

  // What I offer — shown as quick-scan service cards for employers
  const services = [
    { icon: Bot, label: 'AI Automation', desc: 'n8n · Activepieces · Webhooks · LLMs', color: 'text-violet-300', glow: 'from-violet-500/30 via-purple-600/20', border: 'border-violet-400/40', shadow: 'shadow-[0_0_30px_rgba(168,85,247,0.25)]' },
    { icon: Globe, label: 'Full-Stack Web', desc: 'React · Next.js · Tailwind · Supabase', color: 'text-sky-300', glow: 'from-sky-500/30 via-blue-600/20', border: 'border-sky-400/40', shadow: 'shadow-[0_0_30px_rgba(56,189,248,0.25)]' },
    { icon: Zap, label: 'Community Leadership', desc: 'SK Programs · Digital Campaigns · Admin', color: 'text-emerald-300', glow: 'from-emerald-500/30 via-teal-600/20', border: 'border-emerald-400/40', shadow: 'shadow-[0_0_30px_rgba(52,211,153,0.25)]' },
  ]

  return (
    <section id="hero" data-theme="overview" className="section-theme relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#090f2b] via-[#12183f] to-[#080d24] px-6 py-10 sm:py-12 lg:py-14">
      {/* Radiant Top Light Beam / Overhead Spotlight */}
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[1100px] h-[550px] bg-[radial-gradient(ellipse_at_top,rgba(56,189,248,0.18)_0%,rgba(99,102,241,0.14)_40%,transparent_75%)] blur-[50px] pointer-events-none z-0" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[250px] bg-cyan-300/[0.12] blur-[80px] rounded-full pointer-events-none z-0" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/80 to-transparent shadow-[0_0_25px_rgba(56,189,248,1)] z-10" />

      {/* Constellation background */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 2, ease: 'easeOut' }} className="absolute inset-0 z-0">
        <ConstellationBackground density="medium" showMeteors={true} opacity={0.9} />
      </motion.div>

      {/* Radiant Floating Light Orbs - rich illumination */}
      <motion.div
        animate={{
          x: [0, 80, -80, 0],
          y: [0, -60, 60, 0],
          scale: [1, 1.15, 0.95, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/6 left-1/5 w-[750px] h-[750px] bg-gradient-to-br from-cyan-400/16 via-blue-500/14 to-indigo-600/12 rounded-full blur-[120px] pointer-events-none z-0"
      />
      <motion.div
        animate={{
          x: [0, -80, 80, 0],
          y: [0, 70, -70, 0],
          scale: [1, 0.95, 1.15, 1],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-1/5 right-1/5 w-[700px] h-[700px] bg-gradient-to-tr from-violet-500/16 via-purple-500/14 to-fuchsia-500/10 rounded-full blur-[120px] pointer-events-none z-0"
      />

      {/* Center Spotlight behind Name */}
      <motion.div
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.8, delay: 1.2, ease: 'easeOut' }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.14)_0%,rgba(139,92,246,0.11)_45%,transparent_70%)] blur-[75px] pointer-events-none z-0"
      />

      {/* Illuminated Cyber Grid Pattern */}
      <div
        className="absolute inset-0 opacity-[0.08] pointer-events-none z-0"
        style={{
          backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.3) 1px, transparent 1px)`,
          backgroundSize: '70px 70px',
          maskImage: 'radial-gradient(ellipse 75% 65% at 50% 45%, black 45%, transparent 85%)',
          WebkitMaskImage: 'radial-gradient(ellipse 75% 65% at 50% 45%, black 45%, transparent 85%)'
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl -translate-y-10 items-start gap-8 px-1 text-center sm:-translate-y-12 lg:-translate-y-20 lg:grid-cols-[minmax(0,1fr)_minmax(280px,400px)] lg:text-left">
        <div className="min-w-0">

        {/* Name */}
        <div className="relative mb-10">
          <h1 className="font-['Space_Grotesk'] text-[clamp(3.5rem,15vw,6rem)] font-bold leading-[0.85] tracking-tighter text-white select-none sm:text-[6rem] md:text-[7rem] lg:text-[10rem] xl:text-[11rem]">
            <motion.span initial={{ opacity: 0, y: 48, scale: 0.96, filter: 'blur(24px)' }} animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }} transition={{ duration: 1.34, delay: 1.96, ease: [0.19, 1, 0.22, 1] }} className="block relative">
              <span className="relative inline-block z-10">{renderLetterSeriesLight('MICHAEL', 0, 2.35, { stepDelay: 0.12 })}</span>
              <motion.span initial={{ backgroundPosition: '-200% center' }} animate={{ backgroundPosition: '200% center' }} transition={{ duration: 2.15, delay: 2.62, ease: 'easeInOut' }} style={{ backgroundImage: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4) 50%, transparent)', backgroundSize: '200% 100%', backgroundClip: 'text', WebkitBackgroundClip: 'text', color: 'transparent' }} className="absolute inset-0 z-20 pointer-events-none select-none" aria-hidden="true">MICHAEL</motion.span>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: [0, 0.4, 0] }} transition={{ duration: 2.15, delay: 2.36 }} className="absolute inset-0 blur-3xl bg-white/20 -z-10" />
            </motion.span>
            <motion.span initial={{ opacity: 0, y: 48, scale: 0.96, filter: 'blur(24px)' }} animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }} transition={{ duration: 1.34, delay: 2.31, ease: [0.19, 1, 0.22, 1] }} className="block relative">
              <span className="relative inline-block z-10 bg-gradient-to-r from-slate-200 via-slate-300 to-slate-400 bg-clip-text text-transparent">{renderAngeloBinaryFlow('ANGELO', 2.35)}</span>
              <motion.span initial={{ backgroundPosition: '-200% center' }} animate={{ backgroundPosition: '200% center' }} transition={{ duration: 2.15, delay: 2.92, ease: 'easeInOut' }} style={{ backgroundImage: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.5) 50%, transparent)', backgroundSize: '200% 100%', backgroundClip: 'text', WebkitBackgroundClip: 'text', color: 'transparent' }} className="absolute inset-0 z-20 pointer-events-none select-none" aria-hidden="true">ANGELO</motion.span>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: [0, 0.3, 0] }} transition={{ duration: 2.15, delay: 2.64 }} className="absolute inset-0 blur-3xl bg-slate-400/20 -z-10" />
            </motion.span>
            <motion.span initial={{ opacity: 0, y: 48, scale: 0.96, filter: 'blur(24px)' }} animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }} transition={{ duration: 1.34, delay: 2.66, ease: [0.19, 1, 0.22, 1] }} className="block font-light text-slate-400 relative">
              <span className="relative inline-block z-10 text-slate-300">{renderLetterSeriesLight('RUSIANA', 13, 2.35, { stepDelay: 0.12 })}</span>
              <motion.span initial={{ backgroundPosition: '-200% center' }} animate={{ backgroundPosition: '200% center' }} transition={{ duration: 2.15, delay: 3.22, ease: 'easeInOut' }} style={{ backgroundImage: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3) 50%, transparent)', backgroundSize: '200% 100%', backgroundClip: 'text', WebkitBackgroundClip: 'text', color: 'transparent' }} className="absolute inset-0 z-20 pointer-events-none select-none" aria-hidden="true">RUSIANA</motion.span>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: [0, 0.25, 0] }} transition={{ duration: 2.15, delay: 2.92 }} className="absolute inset-0 blur-3xl bg-slate-500/15 -z-10" />
            </motion.span>
          </h1>
          <motion.div initial={{ scaleX: 0, opacity: 0 }} animate={{ scaleX: 1, opacity: 1 }} transition={{ duration: 1.2, delay: 3.34, ease: [0.19, 1, 0.22, 1] }} className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 w-48 h-px bg-gradient-to-r from-transparent via-cyan-400/80 to-transparent shadow-[0_0_15px_rgba(56,189,248,0.8)]" />
        </div>

        {/* Role + summary */}
        <div className="mx-auto mb-8 max-w-3xl space-y-5 lg:mx-0">
          <motion.p className="text-base font-semibold uppercase tracking-[0.15em] text-[#72c6f4] drop-shadow-[0_0_12px_rgba(114,198,244,0.3)]" initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ duration: 1, delay: 3.2, ease: [0.19, 1, 0.22, 1] }}>
            {professionalTitle}
          </motion.p>
          <motion.p className="text-lg leading-relaxed font-light text-[#cbd0ee] md:text-xl" initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ duration: 1, delay: 3.7, ease: [0.19, 1, 0.22, 1] }}>
            {summary}
          </motion.p>
        </div>

        {/* Service Cards — employer-facing "what I offer" strip */}
        <motion.div
          className="mb-7 flex flex-wrap justify-center gap-3 lg:flex-nowrap lg:justify-start"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 4.0, ease: [0.19, 1, 0.22, 1] }}
        >
          {services.map((s, i) => {
            const Icon = s.icon
            return (
              <div key={i} className={`flex min-w-0 flex-1 items-center gap-3 rounded-2xl border px-4 py-3 backdrop-blur-xl transition-all hover:-translate-y-1 hover:scale-105 ${s.glow} to-slate-900/80 ${s.border} ${s.shadow}`}>
                <div className="rounded-xl border border-white/15 bg-white/10 p-2">
                  <Icon className={`h-5 w-5 flex-shrink-0 ${s.color}`} />
                </div>
                <div className="text-left">
                  <p className={`text-sm font-bold leading-tight ${s.color}`}>{s.label}</p>
                  <p className="mt-1 text-xs text-slate-300">{s.desc}</p>
                </div>
              </div>
            )
          })}
        </motion.div>

        {/* CTAs */}
        <motion.div
          className="flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start"
          initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1, delay: 4.4, ease: [0.19, 1, 0.22, 1] }}
        >
          <motion.button
            onClick={() => selectTab('work')}
            whileHover={{ scale: 1.05, y: -4 }}
            whileTap={{ scale: 0.97 }}
            className="group flex items-center gap-3 rounded-xl border border-white bg-white px-10 py-3 text-base font-bold text-slate-950 shadow-[0_0_35px_rgba(255,255,255,0.35)] transition-all duration-300 hover:bg-slate-100 hover:shadow-[0_0_50px_rgba(255,255,255,0.55)]"
          >
            View My Work
            <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
          </motion.button>
          <motion.button
            onClick={() => selectTab('services')}
            whileHover={{ scale: 1.05, y: -4 }}
            whileTap={{ scale: 0.97 }}
            className="rounded-xl border border-sky-400/60 bg-sky-500/15 px-10 py-3 text-base font-bold text-white shadow-[0_0_25px_rgba(56,189,248,0.25)] backdrop-blur-md transition-all duration-300 hover:border-sky-400 hover:bg-sky-500/25 hover:shadow-[0_0_40px_rgba(56,189,248,0.45)]"
          >
            Hire Me
          </motion.button>
        </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, x: 24 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 1.95, ease: [0.19, 1, 0.22, 1] }}
          className="order-first flex -translate-y-2 justify-center lg:order-last lg:translate-y-0"
        >
          <div className="relative h-[clamp(18rem,65vw,20rem)] w-[clamp(14rem,52vw,16rem)] overflow-hidden rounded-[2rem] border border-cyan-300/40 bg-slate-900/70 shadow-[0_0_45px_rgba(114,198,244,0.28)] lg:h-[min(520px,68vh)] lg:w-[min(360px,28vw)]">
            <ImageWithFallback
              src={profileImage}
              alt="Michael Angelo Rusiana"
              className="h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090f2b]/45 via-transparent to-white/5" />
          </div>
        </motion.div>
      </div>

    </section>
  )
}
