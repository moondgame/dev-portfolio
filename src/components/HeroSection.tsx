import { useEffect, useState } from 'react'
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion'
import { ArrowDownRight, ChevronRight, Sparkles } from 'lucide-react'
import { GitHubIcon } from './BrandIcons'
import { siteConfig } from '../data/profile'

export function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [typedText, setTypedText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  // GPU-friendly cursor spotlight via MotionValues (no React re-render per mousemove)
  const mouseX = useMotionValue(500)
  const mouseY = useMotionValue(260)
  const smoothX = useSpring(mouseX, { stiffness: 220, damping: 28, mass: 0.4 })
  const smoothY = useSpring(mouseY, { stiffness: 220, damping: 28, mass: 0.4 })

  const spotlightBackground = useMotionTemplate`radial-gradient(560px circle at ${smoothX}px ${smoothY}px, rgba(6, 182, 212, 0.14), rgba(99, 102, 241, 0.07) 42%, transparent 75%)`

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    mouseX.set(event.clientX - rect.left)
    mouseY.set(event.clientY - rect.top)
  }

  // Smooth typing effect cycling across the 3 core roles
  useEffect(() => {
    const currentRole = siteConfig.roles[roleIndex] ?? ''
    let timeoutId: number

    if (!isDeleting && typedText.length < currentRole.length) {
      timeoutId = window.setTimeout(() => {
        setTypedText(currentRole.slice(0, typedText.length + 1))
      }, 65)
    } else if (!isDeleting && typedText.length === currentRole.length) {
      timeoutId = window.setTimeout(() => {
        setIsDeleting(true)
      }, 1700)
    } else if (isDeleting && typedText.length > 0) {
      timeoutId = window.setTimeout(() => {
        setTypedText(currentRole.slice(0, typedText.length - 1))
      }, 36)
    } else {
      timeoutId = window.setTimeout(() => {
        setIsDeleting(false)
        setRoleIndex((prev) => (prev + 1) % siteConfig.roles.length)
      }, 220)
    }

    return () => window.clearTimeout(timeoutId)
  }, [typedText, isDeleting, roleIndex])

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.09, delayChildren: 0.05 },
    },
  }

  const staggerItem = {
    hidden: { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
    },
  }

  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative isolate overflow-hidden border-b border-[#27272A]/70 pt-20 pb-24 sm:pt-28 sm:pb-32"
    >
      {/* Subtle Grid Backdrop */}
      <div
        aria-hidden="true"
        className="bg-architectural-grid pointer-events-none absolute inset-0 -z-20 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_80%)]"
      />

      {/* Cursor-following Spotlight */}
      <motion.div
        aria-hidden="true"
        style={{ background: spotlightBackground }}
        className="pointer-events-none absolute inset-0 -z-10"
      />

      {/* Ambient top glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 -z-10 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-[#06B6D4]/15 via-[#6366F1]/15 to-transparent blur-3xl"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="max-w-4xl"
        >
          {/* Availability Pill */}
          <motion.div variants={staggerItem} className="mb-6 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#27272A] bg-[#121216]/90 px-3.5 py-1.5 font-mono text-xs text-zinc-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#06B6D4] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#06B6D4]" />
              </span>
              {siteConfig.availabilityBadge}
            </span>
            <span className="hidden font-mono text-xs tracking-wider text-zinc-500 sm:inline">
              {siteConfig.heroEyebrow}
            </span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            variants={staggerItem}
            className="text-4xl font-extrabold tracking-tight text-zinc-50 sm:text-6xl lg:text-7xl lg:leading-[1.08]"
          >
            <span className="block text-zinc-300">{siteConfig.fullName}</span>
            <span className="mt-2 flex min-h-[1.25em] flex-wrap items-center gap-x-3">
              <span className="bg-gradient-to-r from-[#06B6D4] via-cyan-300 to-[#6366F1] bg-clip-text text-transparent">
                {typedText}
              </span>
              <motion.span
                aria-hidden="true"
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 0.9, repeat: Infinity, ease: 'linear' }}
                className="inline-block h-[0.85em] w-[3px] rounded-full bg-[#06B6D4]"
              />
            </span>
          </motion.h1>

          {/* Staggered Role Pills */}
          <motion.div variants={staggerItem} className="mt-6 flex flex-wrap gap-2">
            {siteConfig.roles.map((role, idx) => {
              const active = idx === roleIndex
              return (
                <button
                  key={role}
                  type="button"
                  onClick={() => {
                    setRoleIndex(idx)
                    setTypedText(role)
                    setIsDeleting(false)
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-xs transition-colors ${
                    active
                      ? 'border-[#06B6D4]/50 bg-[#06B6D4]/10 text-[#06B6D4]'
                      : 'border-[#27272A] bg-[#121216] text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
                  }`}
                >
                  <Sparkles className="h-3 w-3" />
                  {role}
                </button>
              )
            })}
          </motion.div>

          {/* Subtitle */}
          <motion.p
            variants={staggerItem}
            className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg"
          >
            {siteConfig.heroSubtitle}
          </motion.p>

          {/* Primary & Secondary CTAs */}
          <motion.div variants={staggerItem} className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href={siteConfig.primaryCta.href}
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#06B6D4] to-[#6366F1] px-6 py-3.5 text-sm font-semibold text-zinc-950 shadow-lg shadow-[#06B6D4]/20 transition-all hover:brightness-110 active:scale-[0.99]"
            >
              <span>{siteConfig.primaryCta.label}</span>
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <a
              href={siteConfig.secondaryCta.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-[#27272A] bg-[#121216] px-6 py-3.5 text-sm font-medium text-zinc-200 transition-all hover:border-zinc-600 hover:bg-zinc-900"
            >
              <GitHubIcon className="h-4 w-4 text-zinc-400" />
              <span>{siteConfig.secondaryCta.label}</span>
              <ChevronRight className="h-4 w-4 text-zinc-500" />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
