import { useEffect, useRef } from 'react'
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'

interface Vec3 {
  x: number
  y: number
  z: number
}

interface Star3D extends Vec3 {
  size: number
  isCyan: boolean
}

const PHI = (1 + Math.sqrt(5)) / 2

// Unit icosahedron vertices & edges
const ICO_VERTS: Vec3[] = [
  [-1, PHI, 0], [1, PHI, 0], [-1, -PHI, 0], [1, -PHI, 0],
  [0, -1, PHI], [0, 1, PHI], [0, -1, -PHI], [0, 1, -PHI],
  [PHI, 0, -1], [PHI, 0, 1], [-PHI, 0, -1], [-PHI, 0, 1],
].map(([x, y, z]) => {
  const len = Math.hypot(x, y, z)
  return { x: x / len, y: y / len, z: z / len }
})

const ICO_EDGES: [number, number][] = [
  [0, 11], [0, 5], [0, 1], [0, 7], [0, 10],
  [1, 5], [5, 11], [11, 10], [10, 7], [7, 1],
  [3, 9], [3, 4], [3, 2], [3, 6], [3, 8],
  [4, 9], [9, 8], [8, 6], [6, 2], [2, 4],
  [1, 9], [5, 4], [11, 2], [10, 6], [7, 8],
  [9, 5], [4, 11], [2, 10], [6, 7], [8, 1],
]

// Octahedron vertices & edges for inner core
const OCT_VERTS: Vec3[] = [
  { x: 1, y: 0, z: 0 }, { x: -1, y: 0, z: 0 },
  { x: 0, y: 1, z: 0 }, { x: 0, y: -1, z: 0 },
  { x: 0, y: 0, z: 1 }, { x: 0, y: 0, z: -1 },
]

const OCT_EDGES: [number, number][] = [
  [0, 2], [0, 3], [0, 4], [0, 5],
  [1, 2], [1, 3], [1, 4], [1, 5],
  [2, 4], [4, 3], [3, 5], [5, 2],
]

function rotatePoint(p: Vec3, ax: number, ay: number): Vec3 {
  // Rotate around Y
  const cosY = Math.cos(ay)
  const sinY = Math.sin(ay)
  const x1 = p.x * cosY - p.z * sinY
  const z1 = p.x * sinY + p.z * cosY
  // Rotate around X
  const cosX = Math.cos(ax)
  const sinX = Math.sin(ax)
  const y2 = p.y * cosX - z1 * sinX
  const z2 = p.y * sinX + z1 * cosX
  return { x: x1, y: y2, z: z2 }
}

function project3D(p: Vec3, cx: number, cy: number, fov: number, camDist: number) {
  const z = p.z + camDist
  const scale = fov / Math.max(120, z)
  return {
    x: cx + p.x * scale,
    y: cy + p.y * scale,
    scale,
    z,
  }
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
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationFrameId = 0
    let width = window.innerWidth
    let height = window.innerHeight
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 }
    let scrollFactor = 0

    const createStars = (): Star3D[] => {
      const count = Math.min(85, Math.max(36, Math.floor((width * height) / 22000)))
      return Array.from({ length: count }, (_, idx) => ({
        x: (Math.random() - 0.5) * 1800,
        y: (Math.random() - 0.5) * 1200,
        z: Math.random() * 900 - 250,
        size: Math.random() * 1.6 + 0.7,
        isCyan: idx % 3 !== 0,
      }))
    }

    let stars = createStars()

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      stars = createStars()
    }

    resize()

    const handleMouseMove = (event: MouseEvent) => {
      pointer.targetX = (event.clientX / Math.max(width, 1) - 0.5) * 2
      pointer.targetY = (event.clientY / Math.max(height, 1) - 0.5) * 2
    }

    const handleScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      scrollFactor = window.scrollY / maxScroll
    }

    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    window.addEventListener('scroll', handleScroll, { passive: true })

    let time = 0

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height)

      pointer.x += (pointer.targetX - pointer.x) * 0.045
      pointer.y += (pointer.targetY - pointer.y) * 0.045

      const fov = 560
      const camDist = 520
      const cx = width * 0.5 - pointer.x * 48

      // 1. 3D Depth Starfield
      for (const s of stars) {
        if (!prefersReducedMotion) {
          s.z -= 0.45
          if (s.z < -360) s.z = 640
        }
        const shifted: Vec3 = {
          x: s.x - pointer.x * 95,
          y: s.y - pointer.y * 70 - scrollFactor * 160,
          z: s.z,
        }
        const proj = project3D(shifted, width * 0.5, height * 0.5, fov, camDist)
        if (proj.x < -20 || proj.x > width + 20 || proj.y < -20 || proj.y > height + 20) {
          continue
        }
        const depthAlpha = Math.min(0.65, Math.max(0.08, 1 - (proj.z - 120) / 900))
        ctx.beginPath()
        ctx.arc(proj.x, proj.y, Math.max(0.6, s.size * proj.scale * 0.9), 0, Math.PI * 2)
        ctx.fillStyle = s.isCyan
          ? `rgba(6, 182, 212, ${depthAlpha.toFixed(3)})`
          : `rgba(99, 102, 241, ${(depthAlpha * 0.9).toFixed(3)})`
        ctx.fill()
      }

      // 2. Primary 3D Wireframe Icosahedron (Right-of-center ambient 3D polyhedron)
      const polyCx = width >= 1024 ? width * 0.74 - pointer.x * 40 : cx
      const polyCy = height * 0.42 - pointer.y * 28 - scrollFactor * 90
      const outerRadius = width >= 768 ? 195 : 135
      const ay = time * 0.28 + pointer.x * 0.85 + scrollFactor * 2.2
      const ax = time * 0.18 + pointer.y * 0.65

      const projectedOuter = ICO_VERTS.map((v) => {
        const scaled = { x: v.x * outerRadius, y: v.y * outerRadius, z: v.z * outerRadius }
        const rot = rotatePoint(scaled, ax, ay)
        return project3D(rot, polyCx, polyCy, fov, camDist)
      })

      for (const [a, b] of ICO_EDGES) {
        const pa = projectedOuter[a]
        const pb = projectedOuter[b]
        const avgZ = (pa.z + pb.z) * 0.5
        const alpha = Math.min(0.28, Math.max(0.05, 0.34 - (avgZ - 320) / 1400))
        ctx.beginPath()
        ctx.moveTo(pa.x, pa.y)
        ctx.lineTo(pb.x, pb.y)
        ctx.strokeStyle = `rgba(6, 182, 212, ${alpha.toFixed(3)})`
        ctx.lineWidth = 1.1
        ctx.stroke()
      }

      // Vertex nodes
      for (const p of projectedOuter) {
        const alpha = Math.min(0.5, Math.max(0.1, 0.55 - (p.z - 320) / 1200))
        ctx.beginPath()
        ctx.arc(p.x, p.y, 2.1, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(34, 211, 238, ${alpha.toFixed(3)})`
        ctx.fill()
      }

      // 3. Inner Counter-Rotating 3D Octahedron
      const innerRadius = outerRadius * 0.52
      const projectedInner = OCT_VERTS.map((v) => {
        const scaled = { x: v.x * innerRadius, y: v.y * innerRadius, z: v.z * innerRadius }
        const rot = rotatePoint(scaled, -ax * 1.2, -ay * 1.35)
        return project3D(rot, polyCx, polyCy, fov, camDist)
      })

      for (const [a, b] of OCT_EDGES) {
        const pa = projectedInner[a]
        const pb = projectedInner[b]
        ctx.beginPath()
        ctx.moveTo(pa.x, pa.y)
        ctx.lineTo(pb.x, pb.y)
        ctx.strokeStyle = 'rgba(99, 102, 241, 0.22)'
        ctx.lineWidth = 1
        ctx.stroke()
      }

      // 4. Tilted 3D Orbital Ring
      const ringRadius = outerRadius * 1.38
      const ringSegments = 56
      ctx.beginPath()
      for (let i = 0; i <= ringSegments; i++) {
        const theta = (i / ringSegments) * Math.PI * 2
        const raw: Vec3 = {
          x: Math.cos(theta) * ringRadius,
          y: Math.sin(theta) * ringRadius * 0.22,
          z: Math.sin(theta) * ringRadius,
        }
        const rot = rotatePoint(raw, 0.45 + pointer.y * 0.25, time * 0.14 + pointer.x * 0.35)
        const p = project3D(rot, polyCx, polyCy, fov, camDist)
        if (i === 0) ctx.moveTo(p.x, p.y)
        else ctx.lineTo(p.x, p.y)
      }
      ctx.strokeStyle = 'rgba(6, 182, 212, 0.13)'
      ctx.lineWidth = 1
      ctx.stroke()

      if (!prefersReducedMotion) {
        time += 0.012
        animationFrameId = window.requestAnimationFrame(drawFrame)
      }
    }

    drawFrame()

    return () => {
      window.cancelAnimationFrame(animationFrameId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('scroll', handleScroll)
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

      {/* Global 3D Interactive Canvas + Atmospheric Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-30 overflow-hidden bg-[#09090B]"
      >
        <div className="bg-subtle-dots absolute inset-0 opacity-40" />

        {/* Subtle Cyan & Indigo depth glows */}
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  x: [0, 36, -18, 0],
                  y: [0, -24, 18, 0],
                }
          }
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-40 -left-32 h-[32rem] w-[32rem] rounded-full bg-[#06B6D4]/[0.07] blur-[130px]"
        />

        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  x: [0, -36, 20, 0],
                  y: [0, 28, -18, 0],
                }
          }
          transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/3 -right-32 h-[34rem] w-[34rem] rounded-full bg-[#6366F1]/[0.07] blur-[140px]"
        />

        {/* Real-time 3D Perspective Wireframe & Starfield Canvas */}
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

        {/* Subtle noise texture */}
        <div className="bg-noise-overlay absolute inset-0 opacity-[0.025]" />
      </div>
    </>
  )
}
