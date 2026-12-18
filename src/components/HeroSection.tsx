import { useEffect, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion'
import { ArrowDownRight, ChevronRight, Code2, Cpu, Gamepad2, Sparkles, Terminal } from 'lucide-react'
import { GitHubIcon } from './BrandIcons'
import { siteConfig } from '../data/profile'
import { resolveAssetUrl } from '../utils/assets'

export function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [typedText, setTypedText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [telemetryIdx, setTelemetryIdx] = useState(0)
  const prefersReducedMotion = useReducedMotion()

  // GPU-friendly cursor spotlight via MotionValues (no React re-render per mousemove)
  const mouseX = useMotionValue(500)
  const mouseY = useMotionValue(260)
  const smoothX = useSpring(mouseX, { stiffness: 220, damping: 28, mass: 0.4 })
  const smoothY = useSpring(mouseY, { stiffness: 220, damping: 28, mass: 0.4 })

  // 3D tilt MotionValues for showcase card
  const cardNormX = useMotionValue(0)
  const cardNormY = useMotionValue(0)
  const rotateX = useSpring(useTransform(cardNormY, [-0.5, 0.5], [8, -8]), {
    stiffness: 220,
    damping: 22,
  })
  const rotateY = useSpring(useTransform(cardNormX, [-0.5, 0.5], [-8, 8]), {
    stiffness: 220,
    damping: 22,
  })

  const spotlightBackground = useMotionTemplate`radial-gradient(620px circle at ${smoothX}px ${smoothY}px, rgba(6, 182, 212, 0.16), rgba(99, 102, 241, 0.08) 42%, transparent 75%)`

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const relX = event.clientX - rect.left
    const relY = event.clientY - rect.top
    mouseX.set(relX)
    mouseY.set(relY)
    cardNormX.set(relX / Math.max(rect.width, 1) - 0.5)
    cardNormY.set(relY / Math.max(rect.height, 1) - 0.5)
  }

  const handleMouseLeave = () => {
    cardNormX.set(0)
    cardNormY.set(0)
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

  // Cycle miniature telemetry stream line inside showcase card
  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setTelemetryIdx((prev) => (prev + 1) % siteConfig.telemetryStream.length)
    }, 2400)
    return () => window.clearInterval(intervalId)
  }, [])

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.05 },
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
      onMouseLeave={handleMouseLeave}
      className="relative isolate overflow-hidden border-b border-[#27272A]/70 pt-16 pb-20 sm:pt-24 sm:pb-28"
    >
      {/* Layered Ambient Video / Backdrop Artwork */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 overflow-hidden [mask-image:radial-gradient(ellipse_at_60%_45%,black_25%,transparent_82%)]"
      >
        {prefersReducedMotion ? (
          <img
            src={resolveAssetUrl(siteConfig.media.heroBackdrop)}
            alt=""
            className="h-full w-full object-cover opacity-35"
          />
        ) : (
          <video
            autoPlay
            loop
            muted
            playsInline
            poster={resolveAssetUrl(siteConfig.media.heroBackdrop)}
            className="h-full w-full object-cover opacity-40"
          >
            <source src={resolveAssetUrl(siteConfig.media.heroVideo)} type="video/webm" />
          </video>
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-[#09090B]/60 via-[#09090B]/40 to-[#09090B]" />
      </div>

      {/* Subtle Architectural Grid Overlay */}
      <div
        aria-hidden="true"
        className="bg-architectural-grid pointer-events-none absolute inset-0 -z-10 opacity-45 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_82%)]"
      />

      {/* Cursor-following Spotlight */}
      <motion.div
        aria-hidden="true"
        style={{ background: spotlightBackground }}
        className="pointer-events-none absolute inset-0 -z-10"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Main Typography & CTAs */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7"
          >
            {/* Availability Pill */}
            <motion.div variants={staggerItem} className="mb-6 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#27272A] bg-[#121216]/90 px-3.5 py-1.5 font-mono text-xs text-zinc-300 backdrop-blur">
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
              className="text-4xl font-extrabold tracking-tight text-zinc-50 sm:text-6xl lg:text-7xl lg:leading-[1.06]"
            >
              <span className="block text-zinc-200">{siteConfig.fullName}</span>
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
                        ? 'border-[#06B6D4]/50 bg-[#06B6D4]/15 text-[#06B6D4]'
                        : 'border-[#27272A] bg-[#121216]/90 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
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
              className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-300/90 sm:text-lg"
            >
              {siteConfig.heroSubtitle}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div variants={staggerItem} className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href={siteConfig.primaryCta.href}
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#06B6D4] to-[#6366F1] px-6 py-3.5 text-sm font-semibold text-zinc-950 shadow-lg shadow-[#06B6D4]/25 transition-all hover:brightness-110 active:scale-[0.99]"
              >
                <span>{siteConfig.primaryCta.label}</span>
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href={siteConfig.secondaryCta.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[#27272A] bg-[#121216]/90 px-6 py-3.5 text-sm font-medium text-zinc-200 backdrop-blur transition-all hover:border-zinc-600 hover:bg-zinc-900"
              >
                <GitHubIcon className="h-4 w-4 text-zinc-400" />
                <span>{siteConfig.secondaryCta.label}</span>
                <ChevronRight className="h-4 w-4 text-zinc-500" />
              </a>
            </motion.div>
          </motion.div>

          {/* Right Column: Interactive 3D-Tilt Developer Identity Card */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
            style={{ perspective: 1000 }}
          >
            <motion.div
              style={prefersReducedMotion ? undefined : { rotateX, rotateY }}
              className="relative overflow-hidden rounded-2xl border border-[#27272A] bg-[#121216]/85 p-6 shadow-2xl shadow-black/70 backdrop-blur-xl"
            >
              {/* Card inner top gradient accent */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#06B6D4]/70 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-20 h-44 w-44 rounded-full bg-[#06B6D4]/15 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-20 -left-20 h-44 w-44 rounded-full bg-[#6366F1]/15 blur-3xl"
              />

              {/* Top Card Status Row */}
              <div className="flex items-center justify-between border-b border-[#27272A] pb-4">
                <div className="flex items-center gap-2 font-mono text-xs text-zinc-300">
                  <span className="h-2 w-2 rounded-full bg-[#06B6D4]" />
                  <span>MOOND // WORKSPACE</span>
                </div>
                <span className="rounded border border-[#27272A] bg-[#09090B] px-2 py-0.5 font-mono text-[10px] text-zinc-400">
                  {siteConfig.location}
                </span>
              </div>

              {/* Avatar + Orbital Ring */}
              <div className="relative my-6 flex items-center gap-5">
                <div className="relative flex h-24 w-24 shrink-0 items-center justify-center sm:h-28 sm:w-28">
                  <motion.div
                    aria-hidden="true"
                    animate={prefersReducedMotion ? undefined : { rotate: 360 }}
                    transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
                    className="absolute inset-0 rounded-full border border-dashed border-[#06B6D4]/50"
                  />
                  <motion.div
                    aria-hidden="true"
                    animate={prefersReducedMotion ? undefined : { rotate: -360 }}
                    transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
                    className="absolute inset-1.5 rounded-full border border-[#6366F1]/40"
                  />
                  <div className="relative h-20 w-20 overflow-hidden rounded-full border border-[#27272A] bg-gradient-to-b from-[#18181F] to-[#09090B] sm:h-24 sm:w-24">
                    <img
                      src={resolveAssetUrl(siteConfig.media.avatar)}
                      alt={`${siteConfig.fullName} avatar`}
                      className="h-full w-full object-cover object-top scale-105"
                    />
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[11px] tracking-wider text-[#06B6D4]">
                    MULTIDISCIPLINARY BUILDER
                  </p>
                  <h2 className="mt-1 text-xl font-bold text-zinc-50">{siteConfig.fullName}</h2>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                    3D Worlds, Interactive Web Apps &amp; Vision Pipelines.
                  </p>
                </div>
              </div>

              {/* Mini Discipline Tiles */}
              <div className="grid grid-cols-3 gap-2.5">
                <div className="rounded-xl border border-[#27272A] bg-[#09090B]/90 p-3 text-center">
                  <Gamepad2 className="mx-auto h-4 w-4 text-[#06B6D4]" />
                  <p className="mt-1.5 font-mono text-[11px] text-zinc-200">Game Dev</p>
                </div>
                <div className="rounded-xl border border-[#27272A] bg-[#09090B]/90 p-3 text-center">
                  <Code2 className="mx-auto h-4 w-4 text-[#6366F1]" />
                  <p className="mt-1.5 font-mono text-[11px] text-zinc-200">Full-Stack</p>
                </div>
                <div className="rounded-xl border border-[#27272A] bg-[#09090B]/90 p-3 text-center">
                  <Cpu className="mx-auto h-4 w-4 text-[#06B6D4]" />
                  <p className="mt-1.5 font-mono text-[11px] text-zinc-200">Vision / IoT</p>
                </div>
              </div>

              {/* Live Telemetry Feed */}
              <div className="mt-4 rounded-xl border border-[#27272A] bg-[#09090B] px-3.5 py-2.5">
                <div className="flex items-center gap-2 font-mono text-[11px] text-zinc-500">
                  <Terminal className="h-3.5 w-3.5 text-[#06B6D4]" />
                  <span>LIVE TELEMETRY</span>
                </div>
                <div className="mt-1 h-5 overflow-hidden font-mono text-xs text-cyan-300">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={telemetryIdx}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.24 }}
                    >
                      $ {siteConfig.telemetryStream[telemetryIdx]}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
