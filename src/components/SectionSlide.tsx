import { useRef, type ReactNode } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { siteConfig } from '../data/profile'
import { resolveAssetUrl } from '../utils/assets'

type AccentVariant = 'cyan' | 'indigo' | 'mixed'

interface SectionSlideProps {
  id: string
  children: ReactNode
  accent?: AccentVariant
  className?: string
  isHero?: boolean
}

export function SectionSlide({
  id,
  children,
  accent = 'cyan',
  className = '',
  isHero = false,
}: SectionSlideProps) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const prefersReducedMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: isHero ? ['start start', 'end start'] : ['start end', 'end start'],
  })

  // Continuous enter & exit transitions as the user scrolls between slides
  const opacity = useTransform(
    scrollYProgress,
    isHero ? [0, 0.72, 1] : [0, 0.16, 0.84, 1],
    isHero ? [1, 0.92, 0.18] : [0.15, 1, 1, 0.18]
  )
  const y = useTransform(
    scrollYProgress,
    isHero ? [0, 1] : [0, 0.16, 0.84, 1],
    isHero ? [0, -36] : [36, 0, 0, -32]
  )
  const scale = useTransform(
    scrollYProgress,
    isHero ? [0, 0.75, 1] : [0, 0.16, 0.84, 1],
    isHero ? [1, 0.99, 0.96] : [0.97, 1, 1, 0.97]
  )

  return (
    <section
      ref={sectionRef}
      id={id}
      className={`relative isolate overflow-hidden ${className}`}
    >
      {/* Shared per-slide atmospheric background (no harsh divider lines) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-20 overflow-hidden">
        {/* Subtle masked spatial backdrop texture */}
        <img
          src={resolveAssetUrl(siteConfig.media.heroBackdrop)}
          alt=""
          className="h-full w-full object-cover opacity-[0.12] [mask-image:radial-gradient(ellipse_at_center,black_15%,transparent_78%)]"
        />

        {/* Architectural grid per slide */}
        <div className="bg-architectural-grid absolute inset-0 opacity-25 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_80%)]" />

        {/* Accent radial glow */}
        {accent === 'cyan' && (
          <div className="absolute top-1/4 -left-32 h-[28rem] w-[28rem] rounded-full bg-[#06B6D4]/[0.08] blur-[120px]" />
        )}
        {accent === 'indigo' && (
          <div className="absolute top-1/3 -right-32 h-[28rem] w-[28rem] rounded-full bg-[#6366F1]/[0.09] blur-[120px]" />
        )}
        {accent === 'mixed' && (
          <>
            <div className="absolute top-1/4 -right-24 h-[26rem] w-[26rem] rounded-full bg-[#06B6D4]/[0.07] blur-[120px]" />
            <div className="absolute bottom-1/4 -left-24 h-[26rem] w-[26rem] rounded-full bg-[#6366F1]/[0.08] blur-[120px]" />
          </>
        )}
      </div>

      {/* Animated Slide Content Container (Enter + Exit) */}
      <motion.div
        style={prefersReducedMotion ? undefined : { opacity, y, scale }}
        className="relative z-10"
      >
        {children}
      </motion.div>
    </section>
  )
}
