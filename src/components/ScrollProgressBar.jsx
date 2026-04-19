import { useScroll, motion, useSpring } from 'motion/react'

export default function ScrollProgressBar() {
  const { scrollYProgress } = useScroll()

  // Spring makes the fill feel smooth and physical rather than mechanical
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <div className="fixed right-0 top-0 bottom-0 z-40 w-[2px] pointer-events-none">
      {/* Background track */}
      <div className="absolute inset-0 bg-white/[0.04]" />

      {/* Progress fill */}
      <motion.div
        style={{ scaleY, originY: 0 }}
        className="absolute inset-0 bg-gradient-to-b from-blue-500 via-purple-500/80 to-blue-400"
      />

      {/* Soft outer glow on the bar */}
      <motion.div
        style={{ scaleY, originY: 0 }}
        className="absolute inset-0 bg-gradient-to-b from-blue-500 via-purple-500/80 to-blue-400 blur-[4px] opacity-60"
      />
    </div>
  )
}
