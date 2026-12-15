import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, ExternalLink, Layers, Play, X } from 'lucide-react'
import { GitHubIcon } from './BrandIcons'
import type { ProjectItem } from '../data/projects'
import { resolveAssetUrl } from '../utils/assets'

interface ProjectModalProps {
  project: ProjectItem | null
  onClose: () => void
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#27272A] bg-[#121216] shadow-2xl shadow-black/80"
          >
            {/* Header Preview Banner */}
            <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#27272A] bg-[#09090B]">
              {project.videoUrl ? (
                <video
                  src={resolveAssetUrl(project.videoUrl)}
                  poster={resolveAssetUrl(project.thumbnail)}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="h-full w-full object-cover"
                />
              ) : (
                <img
                  src={resolveAssetUrl(project.thumbnail)}
                  alt={project.title}
                  className="h-full w-full object-cover"
                />
              )}

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121216] via-transparent to-black/30" />

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-lg border border-[#27272A] bg-[#09090B]/90 text-zinc-300 backdrop-blur transition-colors hover:border-zinc-500 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="absolute bottom-4 left-6 flex flex-wrap items-center gap-2">
                <span className="rounded-md border border-[#06B6D4]/40 bg-[#09090B]/90 px-2.5 py-1 font-mono text-xs text-[#06B6D4]">
                  {project.category}
                </span>
                <span className="rounded-md border border-[#27272A] bg-[#09090B]/90 px-2.5 py-1 font-mono text-xs text-zinc-400">
                  {project.year}
                </span>
              </div>
            </div>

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

              {/* Metrics Strip */}
              <div className="grid grid-cols-3 gap-3">
                {project.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-[#27272A] bg-[#09090B] p-3.5"
                  >
                    <p className="font-mono text-[10px] tracking-wider text-zinc-500 uppercase">
                      {metric.label}
                    </p>
                    <p className="mt-1 font-mono text-base font-semibold text-zinc-100 sm:text-lg">
                      {metric.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* Key Features */}
              <div>
                <h4 className="flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-zinc-300 uppercase">
                  <CheckCircle2 className="h-4 w-4 text-[#06B6D4]" />
                  <span>Key Features & Capabilities</span>
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-400"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#06B6D4]" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* System Architecture */}
              <div className="rounded-xl border border-[#27272A] bg-[#09090B]/90 p-5">
                <h4 className="flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-zinc-200 uppercase">
                  <Layers className="h-4 w-4 text-[#6366F1]" />
                  <span>System Architecture</span>
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-zinc-400 sm:text-sm">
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
                        <span className="rounded border border-[#6366F1]/30 bg-[#6366F1]/10 px-2 py-0.5 font-mono text-[11px] text-indigo-300">
                          {layer.stack}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                        {layer.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Badges */}
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[#27272A] bg-[#09090B] px-2.5 py-1 font-mono text-xs text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 border-t border-[#27272A] pt-5">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#06B6D4] to-[#6366F1] px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-all hover:brightness-110"
                >
                  {project.liveLabel === 'Play Demo' ? (
                    <Play className="h-4 w-4 fill-current" />
                  ) : (
                    <ExternalLink className="h-4 w-4" />
                  )}
                  <span>{project.liveLabel}</span>
                </a>
                <a
                  href={project.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#27272A] bg-[#09090B] px-5 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-600 hover:text-white"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>Source Code</span>
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
