import { useEffect, useRef } from 'react'

export default function ConstellationBackground({ density = 'sparse', showMeteors = false, showLines = false, lineColor = '147, 197, 253', opacity = 0.7 }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    let animationFrameId
    let stars = []
    let meteors = []

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    // Generate stars
    const starCount = density === 'sparse' ? 100 : density === 'medium' ? 200 : 300
    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 1.5,
        opacity: Math.random(),
        twinkleSpeed: Math.random() * 0.02 + 0.005,
        direction: Math.random() > 0.5 ? 1 : -1,
        vx: (Math.random() - 0.5) * 0.15, // Slow horizontal drift
        vy: (Math.random() - 0.5) * 0.15  // Slow vertical drift
      })
    }

    // Generate meteors
    const createMeteor = () => {
      return {
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height * 0.5,
        length: Math.random() * 80 + 20,
        speed: Math.random() * 3 + 2,
        opacity: 1,
        angle: Math.random() * Math.PI / 6 + Math.PI / 4 // 45-75 degrees
      }
    }

    if (showMeteors) {
      // Start with one meteor
      meteors.push(createMeteor())
    }

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Draw connections between nearby stars
      if (showLines) {
        const threshold = 130
        for (let i = 0; i < stars.length; i++) {
          for (let j = i + 1; j < stars.length; j++) {
            const dx = stars[i].x - stars[j].x
            const dy = stars[i].y - stars[j].y
            const dist = Math.sqrt(dx * dx + dy * dy)
            if (dist < threshold) {
              const lineOpacity = (1 - dist / threshold) * 0.18 * opacity
              ctx.beginPath()
              ctx.strokeStyle = `rgba(${lineColor}, ${lineOpacity})`
              ctx.lineWidth = 0.5
              ctx.moveTo(stars[i].x, stars[i].y)
              ctx.lineTo(stars[j].x, stars[j].y)
              ctx.stroke()
            }
          }
        }
      }

      // Draw and animate stars
      stars.forEach(star => {
        // Twinkle
        star.opacity += star.twinkleSpeed * star.direction
        if (star.opacity <= 0 || star.opacity >= 1) {
          star.direction *= -1
        }

        // Drift
        star.x += star.vx
        star.y += star.vy

        // Wrap around screen
        if (star.x < 0) star.x = canvas.width
        if (star.x > canvas.width) star.x = 0
        if (star.y < 0) star.y = canvas.height
        if (star.y > canvas.height) star.y = 0

        ctx.beginPath()
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity * opacity})`
        ctx.fill()
      })

      // Draw and animate meteors
      if (showMeteors) {
        meteors = meteors.filter(meteor => {
          meteor.x += Math.cos(meteor.angle) * meteor.speed
          meteor.y += Math.sin(meteor.angle) * meteor.speed
          meteor.opacity -= 0.01

          if (meteor.opacity > 0 && meteor.y < canvas.height) {
            const gradient = ctx.createLinearGradient(
              meteor.x, meteor.y,
              meteor.x - Math.cos(meteor.angle) * meteor.length,
              meteor.y - Math.sin(meteor.angle) * meteor.length
            )
            gradient.addColorStop(0, `rgba(255, 255, 255, ${meteor.opacity * opacity})`)
            gradient.addColorStop(1, 'rgba(255, 255, 255, 0)')

            ctx.beginPath()
            ctx.strokeStyle = gradient
            ctx.lineWidth = 2
            ctx.moveTo(meteor.x, meteor.y)
            ctx.lineTo(
              meteor.x - Math.cos(meteor.angle) * meteor.length,
              meteor.y - Math.sin(meteor.angle) * meteor.length
            )
            ctx.stroke()

            return true
          }
          return false
        })

        // Randomly spawn new meteors
        if (Math.random() < 0.005 && meteors.length < 3) {
          meteors.push(createMeteor())
        }
      }

      animationFrameId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener('resize', resizeCanvas)
      cancelAnimationFrame(animationFrameId)
    }
  }, [density, showMeteors, opacity])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ opacity }}
    />
  )
}
