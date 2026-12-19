import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Layers,
  Play,
  X,
} from 'lucide-react'
import { GitHubIcon } from './BrandIcons'
import type { ProjectItem } from '../data/projects'
import { resolveAssetUrl } from '../utils/assets'

interface ProjectModalProps {
  project: ProjectItem | null
  onClose: () => void
}

const slideVariants = {
  enter: (dir: number) => ({
    opacity: 0,
    x: dir > 0 ? 48 : -48,
    scale: 0.99,
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
  },
  exit: (dir: number) => ({
    opacity: 0,
    x: dir > 0 ? -48 : 48,
    scale: 0.99,
  }),
}

function ProjectModalBody({
  project,
  onClose,
}: {
  project: ProjectItem
  onClose: () => void
}) {
  const [[slideIndex, direction], setSlideState] = useState<[number, number]>([0, 1])
  const screenshots = project.screenshots
  const currentSlide = screenshots[slideIndex] ?? screenshots[0]

  useEffect(() => {
    const totalSlides = screenshots.length
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      } else if (event.key === 'ArrowRight' && totalSlides > 1) {
        setSlideState(([prev]) => [(prev + 1) % totalSlides, 1])
      } else if (event.key === 'ArrowLeft' && totalSlides > 1) {
        setSlideState(([prev]) => [(prev - 1 + totalSlides) % totalSlides, -1])
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [screenshots.length, onClose])

  const goPrev = () => {
    if (screenshots.length <= 1) return
    setSlideState(([prev]) => [(prev - 1 + screenshots.length) % screenshots.length, -1])
  }

  const goNext = () => {
    if (screenshots.length <= 1) return
    setSlideState(([prev]) => [(prev + 1) % screenshots.length, 1])
  }

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
      className="fixed inset-0 z-[90] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 10 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        onClick={(event) => event.stopPropagation()}
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#27272A] bg-[#121216] shadow-2xl shadow-black/85"
      >
        {/* Manual 16:9 Screenshot Carousel */}
        {currentSlide && (
          <div className="relative aspect-video w-full overflow-hidden border-b border-[#27272A] bg-[#09090B]">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.img
                key={currentSlide.src}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                src={resolveAssetUrl(currentSlide.src)}
                alt={`${project.title} — ${currentSlide.caption}`}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full object-cover object-top"
              />
            </AnimatePresence>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-lg border border-[#27272A] bg-[#09090B]/90 text-zinc-200 backdrop-blur transition-colors hover:border-[#06B6D4] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="absolute top-4 left-4 z-10 flex flex-wrap items-center gap-2">
              <span className="rounded-md border border-[#06B6D4]/50 bg-[#09090B]/90 px-2.5 py-1 font-mono text-xs text-[#06B6D4] backdrop-blur">
                {project.category}
              </span>
              <span className="rounded-md border border-[#27272A] bg-[#09090B]/90 px-2.5 py-1 font-mono text-xs text-zinc-200 backdrop-blur">
                {project.status} · {project.year}
              </span>
            </div>

            {screenshots.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous screenshot"
                  className="absolute top-1/2 left-3 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#27272A] bg-[#09090B]/85 text-zinc-100 backdrop-blur transition-colors hover:border-[#06B6D4] hover:text-[#06B6D4]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next screenshot"
                  className="absolute top-1/2 right-3 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#27272A] bg-[#09090B]/85 text-zinc-100 backdrop-blur transition-colors hover:border-[#06B6D4] hover:text-[#06B6D4]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
          </div>
        )}

        {/* Carousel Caption & Manual Indicators */}
        {currentSlide && (
          <div className="flex flex-col justify-between gap-3 border-b border-[#27272A] bg-[#09090B]/80 px-6 py-3 sm:flex-row sm:items-center">
            <p className="text-xs text-zinc-300">
              <span className="mr-2 font-mono text-[#06B6D4]">
                {slideIndex + 1}/{screenshots.length}
              </span>
              {currentSlide.caption}
            </p>

            {screenshots.length > 1 && (
              <div className="flex items-center gap-2" role="tablist" aria-label="Screenshot slides">
                {screenshots.map((shot, idx) => {
                  const active = idx === slideIndex
                  return (
                    <button
                      key={shot.src}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-label={`View screenshot ${idx + 1}`}
                      onClick={() => setSlideState([idx, idx >= slideIndex ? 1 : -1])}
                      className={`h-2 rounded-full transition-all ${
                        active ? 'w-6 bg-[#06B6D4]' : 'w-2 bg-zinc-600 hover:bg-zinc-400'
                      }`}
                    />
                  )
                })}
              </div>
            )}
          </div>
        )}

        {/* Modal Body */}
        <div className="space-y-6 p-6 sm:p-8">
          <div>
            <h3
              id="project-modal-title"
              className="text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl"
            >
              {project.title}
            </h3>
            <p className="mt-1 font-mono text-xs text-[#06B6D4]">{project.tagline}</p>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
              {project.description}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {project.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-xl border border-[#27272A] bg-[#09090B] p-3.5"
              >
                <p className="font-mono text-[11px] tracking-wider text-zinc-400 uppercase">
                  {metric.label}
                </p>
                <p className="mt-1 font-mono text-sm font-semibold text-zinc-100 sm:text-base">
                  {metric.value}
                </p>
              </div>
            ))}
          </div>

          <div>
            <h4 className="flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-zinc-200 uppercase">
              <CheckCircle2 className="h-4 w-4 text-[#06B6D4]" />
              <span>Key Features</span>
            </h4>
            <ul className="mt-3 space-y-2.5">
              {project.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-300"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#06B6D4]" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-[#27272A] bg-[#09090B]/90 p-5">
            <h4 className="flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-zinc-200 uppercase">
              <Layers className="h-4 w-4 text-[#6366F1]" />
              <span>Architecture</span>
            </h4>
            <p className="mt-2 text-xs leading-relaxed text-zinc-300 sm:text-sm">
              {project.architecture.summary}
            </p>

            <div className="mt-4 space-y-2.5">
              {project.architecture.layers.map((layer, index) => (
                <div
                  key={layer.name}
                  className="rounded-lg border border-[#27272A] bg-[#121216] p-3.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-zinc-100">
                      0{index + 1}. {layer.name}
                    </span>
                    <span className="rounded border border-[#6366F1]/35 bg-[#6366F1]/10 px-2 py-0.5 font-mono text-[11px] text-indigo-300">
                      {layer.stack}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-300">
                    {layer.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-[#27272A] bg-[#09090B] px-2.5 py-1 font-mono text-xs text-zinc-200"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 border-t border-[#27272A] pt-5">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#06B6D4] px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-cyan-300"
              >
                {project.liveLabel === 'Play Game' ? (
                  <Play className="h-4 w-4 fill-current" />
                ) : (
                  <ExternalLink className="h-4 w-4" />
                )}
                <span>{project.liveLabel ?? 'Live Demo'}</span>
              </a>
            )}
            <a
              href={project.sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-[#27272A] bg-[#09090B] px-5 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-[#06B6D4]/50 hover:text-white"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>Source Code</span>
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  return (
    <AnimatePresence>
      {project && (
        <ProjectModalBody key={project.id} project={project} onClose={onClose} />
      )}
    </AnimatePresence>
  )
}
