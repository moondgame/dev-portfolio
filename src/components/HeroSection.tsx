import { useEffect, useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { ArrowDownRight, ChevronRight, Code2, Cpu, Gamepad2, MapPin } from 'lucide-react'
import { GitHubIcon } from './BrandIcons'
import { Tilt3DCard } from './Tilt3DCard'
import { siteConfig } from '../data/profile'
import { resolveAssetUrl } from '../utils/assets'

export function HeroSection() {
  const heroRef = useRef<HTMLElement | null>(null)
  const [highlightIdx, setHighlightIdx] = useState(0)
  const prefersReducedMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const exitOpacity = useTransform(scrollYProgress, [0, 0.72, 1], [1, 0.92, 0.18])
  const exitY = useTransform(scrollYProgress, [0, 1], [0, -36])
  const exitScale = useTransform(scrollYProgress, [0, 0.75, 1], [1, 0.99, 0.96])

  // GPU-friendly cursor spotlight via MotionValues
  const mouseX = useMotionValue(500)
  const mouseY = useMotionValue(240)
  const smoothX = useSpring(mouseX, { stiffness: 200, damping: 28, mass: 0.4 })
  const smoothY = useSpring(mouseY, { stiffness: 200, damping: 28, mass: 0.4 })

  const spotlightBackground = useMotionTemplate`radial-gradient(580px circle at ${smoothX}px ${smoothY}px, rgba(6, 182, 212, 0.14), rgba(99, 102, 241, 0.06) 44%, transparent 75%)`

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    mouseX.set(event.clientX - rect.left)
    mouseY.set(event.clientY - rect.top)
  }

  // Gentle 300ms fade cycle for secondary focus highlight while keeping primary title static & readable
  useEffect(() => {
    if (prefersReducedMotion) return
    const timer = window.setInterval(() => {
      setHighlightIdx((prev) => (prev + 1) % siteConfig.roleHighlights.length)
    }, 3200)
    return () => window.clearInterval(timer)
  }, [prefersReducedMotion])

  return (
    <section
      ref={heroRef}
      id="top"
      onMouseMove={handleMouseMove}
      className="relative isolate overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28"
    >
      {/* Subtle Background Image / Ambient Video */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 overflow-hidden [mask-image:radial-gradient(ellipse_at_60%_45%,black_20%,transparent_82%)]"
      >
        {prefersReducedMotion ? (
          <img
            src={resolveAssetUrl(siteConfig.media.heroBackdrop)}
            alt=""
            className="h-full w-full object-cover opacity-25"
          />
        ) : (
          <video
            autoPlay
            loop
            muted
            playsInline
            poster={resolveAssetUrl(siteConfig.media.heroBackdrop)}
            className="h-full w-full object-cover opacity-25"
          >
            <source src={resolveAssetUrl(siteConfig.media.heroVideo)} type="video/webm" />
          </video>
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-[#09090B]/60 via-[#09090B]/45 to-[#09090B]" />
      </div>

      {/* Subtle Architectural Grid Overlay */}
      <div
        aria-hidden="true"
        className="bg-architectural-grid pointer-events-none absolute inset-0 -z-10 opacity-35 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]"
      />

      {/* Cursor-following Spotlight */}
      <motion.div
        aria-hidden="true"
        style={{ background: spotlightBackground }}
        className="pointer-events-none absolute inset-0 -z-10"
      />

      <motion.div
        style={prefersReducedMotion ? undefined : { opacity: exitOpacity, y: exitY, scale: exitScale }}
        className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Static Readable Identity & Profession */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#27272A] bg-[#121216]/90 px-3.5 py-1.5 font-mono text-xs text-zinc-200">
                <span className="h-2 w-2 rounded-full bg-[#06B6D4]" />
                {siteConfig.availabilityBadge}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-300">
                <MapPin className="h-3.5 w-3.5 text-[#06B6D4]" />
                {siteConfig.heroEyebrow}
              </span>
            </div>

            {/* Static Readable Main Headline */}
            <h1 className="text-4xl font-extrabold tracking-tight text-zinc-50 sm:text-6xl lg:leading-[1.08]">
              {siteConfig.fullName}
            </h1>

            <p className="mt-3 text-xl font-semibold tracking-tight text-cyan-300 sm:text-2xl">
              {siteConfig.primaryRole}
            </p>

            {/* Subtle short focus fade (300ms) */}
            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-xs text-zinc-400">FOCUS //</span>
              <div className="relative h-6 min-w-[210px] overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={highlightIdx}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                    className="inline-block rounded-md border border-[#06B6D4]/35 bg-[#06B6D4]/10 px-2.5 py-0.5 font-mono text-xs text-cyan-200"
                  >
                    {siteConfig.roleHighlights[highlightIdx]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            {/* Subtitle with crisp contrast */}
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              {siteConfig.heroSubtitle}
            </p>

            {/* Primary (Cyan) & Secondary (Neutral) CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={siteConfig.primaryCta.href}
                className="group inline-flex items-center gap-2 rounded-xl bg-[#06B6D4] px-6 py-3.5 text-sm font-semibold text-zinc-950 shadow-lg shadow-[#06B6D4]/20 transition-all hover:bg-cyan-300 active:scale-[0.99]"
              >
                <span>{siteConfig.primaryCta.label}</span>
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href={siteConfig.secondaryCta.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[#27272A] bg-[#121216] px-6 py-3.5 text-sm font-medium text-zinc-200 transition-colors hover:border-[#06B6D4]/50 hover:text-white"
              >
                <GitHubIcon className="h-4 w-4 text-zinc-300" />
                <span>{siteConfig.secondaryCta.label}</span>
                <ChevronRight className="h-4 w-4 text-zinc-400" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Interactive 3D-Tilt Profile Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="group lg:col-span-5"
          >
            <Tilt3DCard
              maxTilt={8}
              glareOpacity={0.16}
              className="overflow-hidden rounded-2xl border border-[#27272A] bg-[#121216]/90 p-6 shadow-2xl shadow-black/70 backdrop-blur-xl transition-colors group-hover:border-[#06B6D4]/50"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#06B6D4]/70 to-transparent"
              />

              {/* Avatar + Moond Logo Emblem */}
              <div
                style={{ transform: 'translateZ(26px)' }}
                className="flex items-center gap-4 border-b border-[#27272A] pb-5"
              >
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-[#06B6D4]/45 bg-[#09090B]">
                  <img
                    src={resolveAssetUrl(siteConfig.media.avatar)}
                    alt={`${siteConfig.fullName} avatar`}
                    className="h-full w-full object-cover object-top"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <h2 className="text-lg font-bold text-zinc-50">{siteConfig.fullName}</h2>
                    <span className="rounded border border-[#06B6D4]/40 bg-[#06B6D4]/10 px-2 py-0.5 font-mono text-[10px] text-cyan-300">
                      @moondgame
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-300">
                    Web Apps, Browser Games &amp; Computer Vision Prototypes.
                  </p>
                </div>

                <img
                  src={resolveAssetUrl(siteConfig.media.logo)}
                  alt="Moond emblem"
                  className="hidden h-10 w-10 shrink-0 rounded-full border border-[#27272A] bg-[#09090B] object-contain p-1 sm:block"
                />
              </div>

              {/* Discipline Summary Row with 3D depth */}
              <div
                style={{ transform: 'translateZ(18px)' }}
                className="mt-4 grid grid-cols-3 gap-2.5"
              >
                <div className="rounded-xl border border-[#27272A] bg-[#09090B]/90 p-3 text-center">
                  <Gamepad2 className="mx-auto h-4 w-4 text-[#06B6D4]" />
                  <p className="mt-1.5 font-mono text-[11px] text-zinc-200">Game Dev</p>
                </div>
                <div className="rounded-xl border border-[#27272A] bg-[#09090B]/90 p-3 text-center">
                  <Code2 className="mx-auto h-4 w-4 text-[#6366F1]" />
                  <p className="mt-1.5 font-mono text-[11px] text-zinc-200">Web &amp; App</p>
                </div>
                <div className="rounded-xl border border-[#27272A] bg-[#09090B]/90 p-3 text-center">
                  <Cpu className="mx-auto h-4 w-4 text-[#06B6D4]" />
                  <p className="mt-1.5 font-mono text-[11px] text-zinc-200">Vision / IoT</p>
                </div>
              </div>

              {/* Real Verifiable Profile Facts */}
              <dl
                style={{ transform: 'translateZ(14px)' }}
                className="mt-4 space-y-2.5 rounded-xl border border-[#27272A] bg-[#09090B] p-4"
              >
                {siteConfig.profileCardFacts.map((fact) => (
                  <div
                    key={fact.label}
                    className="flex items-center justify-between gap-3 text-xs"
                  >
                    <dt className="font-mono text-zinc-400">{fact.label}</dt>
                    <dd className="text-right font-medium text-zinc-200">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </Tilt3DCard>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
