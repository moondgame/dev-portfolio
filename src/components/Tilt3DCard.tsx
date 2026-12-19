import type { ReactNode } from 'react'
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion'

interface Tilt3DCardProps {
  children: ReactNode
  className?: string
  maxTilt?: number
  glareOpacity?: number
}

export function Tilt3DCard({
  children,
  className = '',
  maxTilt = 6,
  glareOpacity = 0.14,
}: Tilt3DCardProps) {
  const prefersReducedMotion = useReducedMotion()
  const normX = useMotionValue(0)
  const normY = useMotionValue(0)
  const glareX = useMotionValue(50)
  const glareY = useMotionValue(50)

  const rotateX = useSpring(useTransform(normY, [-0.5, 0.5], [maxTilt, -maxTilt]), {
    stiffness: 240,
    damping: 22,
  })
  const rotateY = useSpring(useTransform(normX, [-0.5, 0.5], [-maxTilt, maxTilt]), {
    stiffness: 240,
    damping: 22,
  })

  const glareBg = useMotionTemplate`radial-gradient(360px circle at ${glareX}% ${glareY}%, rgba(6, 182, 212, ${glareOpacity}), transparent 70%)`

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return
    const rect = event.currentTarget.getBoundingClientRect()
    const rx = (event.clientX - rect.left) / Math.max(rect.width, 1)
    const ry = (event.clientY - rect.top) / Math.max(rect.height, 1)
    normX.set(rx - 0.5)
    normY.set(ry - 0.5)
    glareX.set(rx * 100)
    glareY.set(ry * 100)
  }

  const handleMouseLeave = () => {
    normX.set(0)
    normY.set(0)
  }

  return (
    <div style={{ perspective: 1100 }} className="h-full">
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          prefersReducedMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
        }
        className={`relative h-full ${className}`}
      >
        {/* Specular 3D Sheen */}
        {!prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            style={{ background: glareBg }}
            className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
        )}
        {children}
      </motion.div>
    </div>
  )
}
