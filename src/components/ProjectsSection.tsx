import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, ExternalLink, Layers, Play } from 'lucide-react'
import { GitHubIcon } from './BrandIcons'
import { projectsSectionData } from '../data/profile'
import {
  projectCategories,
  projects,
  type ProjectCategory,
  type ProjectItem,
} from '../data/projects'
import { resolveAssetUrl } from '../utils/assets'
import { ProjectModal } from './ProjectModal'

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All')
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return projects
    return projects.filter((project) => project.category === activeCategory)
  }, [activeCategory])

  return (
    <section id="projects" className="relative border-b border-[#27272A]/70 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header & Category Filter */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="max-w-2xl"
          >
            <p className="font-mono text-xs font-medium tracking-widest text-[#06B6D4]">
              {projectsSectionData.sectionTag}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
              {projectsSectionData.sectionTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
              {projectsSectionData.sectionSubtitle}
            </p>
          </motion.div>

          {/* Animated Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap gap-1.5 rounded-xl border border-[#27272A] bg-[#121216] p-1.5"
          >
            {projectCategories.map((category) => {
              const isActive = activeCategory === category
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`relative rounded-lg px-3.5 py-2 font-mono text-xs font-medium transition-colors ${
                    isActive ? 'text-zinc-950' : 'text-zinc-400 hover:text-zinc-100'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeProjectFilterPill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#06B6D4] to-[#6366F1]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: 10 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -5 }}
                onClick={() => setSelectedProject(project)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault()
                    setSelectedProject(project)
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Inspect ${project.title} details and architecture`}
                className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#27272A] bg-[#121216] transition-colors hover:border-[#06B6D4]/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4]"
              >
                {/* Thumbnail / Video Preview */}
                <div className="relative aspect-[16/10] overflow-hidden border-b border-[#27272A] bg-[#09090B]">
                  {project.videoUrl ? (
                    <video
                      src={resolveAssetUrl(project.videoUrl)}
                      poster={resolveAssetUrl(project.thumbnail)}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <img
                      src={resolveAssetUrl(project.thumbnail)}
                      alt={project.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  )}

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121216]/85 via-transparent to-transparent" />

                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className="rounded-md border border-[#27272A] bg-[#09090B]/90 px-2.5 py-1 font-mono text-[11px] text-[#06B6D4] backdrop-blur">
                      {project.category}
                    </span>
                  </div>

                  {project.videoUrl && (
                    <div className="absolute top-3 right-3 flex items-center gap-1.5 rounded-md border border-[#27272A] bg-[#09090B]/90 px-2 py-1 font-mono text-[10px] text-zinc-300 backdrop-blur">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#06B6D4]" />
                      <span>PREVIEW</span>
                    </div>
                  )}

                  <div className="absolute right-3 bottom-3 flex items-center gap-1 rounded-md border border-[#27272A] bg-[#09090B]/90 px-2.5 py-1 font-mono text-[11px] text-zinc-300 opacity-0 backdrop-blur transition-opacity duration-200 group-hover:opacity-100">
                    <Layers className="h-3 w-3 text-[#6366F1]" />
                    <span>Architecture</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-lg font-semibold text-zinc-100 transition-colors group-hover:text-[#06B6D4]">
                      {project.title}
                    </h3>
                    <span className="font-mono text-xs text-zinc-500">{project.year}</span>
                  </div>

                  <p className="mt-1 font-mono text-[11px] text-zinc-400">{project.tagline}</p>

                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-zinc-400">
                    {project.description}
                  </p>

                  {/* Tech Badges */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-[#27272A] bg-[#09090B] px-2 py-0.5 font-mono text-[11px] text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 4 && (
                      <span className="rounded border border-[#27272A] bg-[#09090B] px-2 py-0.5 font-mono text-[11px] text-zinc-500">
                        +{project.technologies.length - 4}
                      </span>
                    )}
                  </div>

                  {/* Card Footer Buttons */}
                  <div className="mt-auto flex items-center gap-2.5 pt-5">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(event) => event.stopPropagation()}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#06B6D4]/40 bg-[#06B6D4]/10 px-3 py-2 font-mono text-xs font-medium text-[#06B6D4] transition-colors hover:border-[#06B6D4] hover:bg-[#06B6D4]/20"
                    >
                      {project.liveLabel === 'Play Demo' ? (
                        <Play className="h-3.5 w-3.5 fill-current" />
                      ) : (
                        <ExternalLink className="h-3.5 w-3.5" />
                      )}
                      <span>{project.liveLabel}</span>
                    </a>

                    <a
                      href={project.sourceUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(event) => event.stopPropagation()}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#27272A] bg-[#09090B] px-3 py-2 font-mono text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-600 hover:text-white"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      <span>Source Code</span>
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProjects.length === 0 && (
          <p className="mt-10 rounded-xl border border-[#27272A] bg-[#121216] p-8 text-center font-mono text-sm text-zinc-400">
            {projectsSectionData.emptyState}
          </p>
        )}
      </div>

      {/* Interactive Detail & Architecture Modal */}
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  )
}
