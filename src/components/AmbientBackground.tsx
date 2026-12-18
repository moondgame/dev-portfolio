import { useEffect, useRef } from 'react'
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  isCyan: boolean
}

export function AmbientBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const prefersReducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || prefersReducedMotion) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationFrameId = 0
    let width = window.innerWidth
    let height = window.innerHeight
    const mouse = { x: -9999, y: -9999, active: false }

    const createParticles = (): Particle[] => {
      const count = Math.min(44, Math.max(18, Math.floor((width * height) / 36000)))
      return Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.34,
        vy: (Math.random() - 0.5) * 0.34,
        radius: Math.random() * 1.4 + 0.8,
        isCyan: idx % 2 === 0,
      }))
    }

    let particles = createParticles()

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      particles = createParticles()
    }

    resize()

    const handleMouseMove = (event: MouseEvent) => {
      mouse.x = event.clientX
      mouse.y = event.clientY
      mouse.active = true
    }

    const handleMouseLeave = () => {
      mouse.active = false
    }

    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    window.addEventListener('mouseleave', handleMouseLeave)

    const maxDist = 135
    const maxDistSq = maxDist * maxDist

    const render = () => {
      ctx.clearRect(0, 0, width, height)

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]

        if (mouse.active) {
          const dx = p.x - mouse.x
          const dy = p.y - mouse.y
          const distSq = dx * dx + dy * dy
          if (distSq > 1 && distSq < 18000) {
            const force = (1 - distSq / 18000) * 0.018
            p.vx += (dx / Math.sqrt(distSq)) * force
            p.vy += (dy / Math.sqrt(distSq)) * force
          }
        }

        // Gentle speed clamp & damping
        p.vx *= 0.996
        p.vy *= 0.996
        const speed = Math.hypot(p.vx, p.vy)
        if (speed > 0.65) {
          p.vx = (p.vx / speed) * 0.65
          p.vy = (p.vy / speed) * 0.65
        } else if (speed < 0.14) {
          p.vx += (Math.random() - 0.5) * 0.03
          p.vy += (Math.random() - 0.5) * 0.03
        }

        p.x += p.vx
        p.y += p.vy

        if (p.x < -10) p.x = width + 10
        if (p.x > width + 10) p.x = -10
        if (p.y < -10) p.y = height + 10
        if (p.y > height + 10) p.y = -10

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fillStyle = p.isCyan ? 'rgba(6, 182, 212, 0.5)' : 'rgba(99, 102, 241, 0.45)'
        ctx.fill()

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j]
          const dx = p.x - q.x
          const dy = p.y - q.y
          const d2 = dx * dx + dy * dy
          if (d2 < maxDistSq) {
            const alpha = (1 - d2 / maxDistSq) * 0.14
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(q.x, q.y)
            ctx.strokeStyle = p.isCyan
              ? `rgba(6, 182, 212, ${alpha.toFixed(3)})`
              : `rgba(99, 102, 241, ${alpha.toFixed(3)})`
            ctx.lineWidth = 1
            ctx.stroke()
          }
        }
      }

      animationFrameId = window.requestAnimationFrame(render)
    }

    animationFrameId = window.requestAnimationFrame(render)

    return () => {
      window.cancelAnimationFrame(animationFrameId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [prefersReducedMotion])

  return (
    <>
      {/* Scroll progress indicator */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed top-0 right-0 left-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-[#06B6D4] via-cyan-300 to-[#6366F1]"
      />

      {/* Global ambient canvas + drifting aurora orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-30 overflow-hidden bg-[#09090B]"
      >
        {/* Subtle dot field */}
        <div className="bg-subtle-dots absolute inset-0 opacity-45" />

        {/* Drifting Cyan Aurora */}
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  x: [0, 48, -24, 0],
                  y: [0, -32, 24, 0],
                  scale: [1, 1.08, 0.96, 1],
                }
          }
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-40 -left-32 h-[34rem] w-[34rem] rounded-full bg-[#06B6D4]/[0.08] blur-[120px]"
        />

        {/* Drifting Indigo Aurora */}
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  x: [0, -52, 28, 0],
                  y: [0, 36, -24, 0],
                  scale: [1, 0.94, 1.07, 1],
                }
          }
          transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/3 -right-32 h-[36rem] w-[36rem] rounded-full bg-[#6366F1]/[0.08] blur-[130px]"
        />

        {/* Bottom subtle horizon glow */}
        <div className="absolute -bottom-48 left-1/2 h-96 w-[48rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-[#06B6D4]/[0.06] via-[#6366F1]/[0.07] to-transparent blur-[120px]" />

        {/* Interactive constellation canvas */}
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full opacity-85" />

        {/* Subtle grain overlay for depth */}
        <div className="bg-noise-overlay absolute inset-0 opacity-[0.03]" />
      </div>
    </>
  )
}
