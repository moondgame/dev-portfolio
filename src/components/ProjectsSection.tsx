import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, ExternalLink, Images, Play } from 'lucide-react'
import { GitHubIcon } from './BrandIcons'
import { SectionSlide } from './SectionSlide'
import { Tilt3DCard } from './Tilt3DCard'
import { projectsSectionData } from '../data/profile'
import {
  projectCategories,
  projects,
  type ProjectCategory,
  type ProjectItem,
} from '../data/projects'
import { resolveAssetUrl } from '../utils/assets'

type FilterTab = 'Featured' | ProjectCategory

const filterTabs: FilterTab[] = ['Featured', ...projectCategories]

interface ProjectsSectionProps {
  selectedProject: ProjectItem | null
  onSelectProject: (project: ProjectItem | null) => void
}

export function ProjectsSection({
  selectedProject: _selectedProject,
  onSelectProject,
}: ProjectsSectionProps) {
  const [activeTab, setActiveTab] = useState<FilterTab>('Featured')

  const filteredProjects = useMemo(() => {
    if (activeTab === 'Featured') {
      return projects.filter((project) => project.featured)
    }
    if (activeTab === 'All') {
      return projects
    }
    return projects.filter((project) => project.category === activeTab)
  }, [activeTab])

  return (
    <SectionSlide id="projects" accent="cyan" className="scroll-mt-16 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header & Category Filter */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
            className="max-w-2xl"
          >
            <p className="font-mono text-xs font-medium tracking-widest text-[#06B6D4]">
              {projectsSectionData.sectionTag}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
              {projectsSectionData.sectionTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
              {projectsSectionData.sectionSubtitle}
            </p>
          </motion.div>

          {/* Category Filter Tabs (Cyan active state) */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap gap-1.5 rounded-xl border border-[#27272A] bg-[#121216] p-1.5"
          >
            {filterTabs.map((tab) => {
              const isActive = activeTab === tab
              return (
                <button
                  key={tab}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`relative rounded-lg px-3.5 py-2 font-mono text-xs font-medium transition-colors ${
                    isActive ? 'text-zinc-950' : 'text-zinc-300 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeProjectFilterPill"
                      transition={{ duration: 0.25, ease: 'easeOut' }}
                      className="absolute inset-0 rounded-lg bg-[#06B6D4]"
                    />
                  )}
                  <span className="relative z-10">{tab}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Spacious Projects Grid with Uniform 16:9 Real Screenshots */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.28, ease: 'easeOut' }}
                onClick={() => onSelectProject(project)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault()
                    onSelectProject(project)
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Inspect ${project.title} screenshots and architecture`}
                className="group h-full cursor-pointer rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4]"
              >
                <Tilt3DCard
                  maxTilt={4.5}
                  glareOpacity={0.12}
                  className="flex flex-col overflow-hidden rounded-2xl border border-[#27272A] bg-[#121216] transition-colors duration-200 group-hover:border-[#06B6D4]/70"
                >
                {/* Uniform 16:9 Screenshot Showcase */}
                <div className="relative aspect-video overflow-hidden border-b border-[#27272A] bg-[#09090B]">
                  <img
                    src={resolveAssetUrl(project.thumbnail)}
                    alt={`${project.title} screenshot`}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                  />

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/70 via-transparent to-transparent opacity-80" />

                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className="rounded-md border border-[#27272A] bg-[#09090B]/90 px-2.5 py-1 font-mono text-[11px] text-[#06B6D4] backdrop-blur">
                      {project.category}
                    </span>
                    {project.status === 'Prototype' && (
                      <span className="rounded-md border border-[#6366F1]/50 bg-[#09090B]/90 px-2 py-1 font-mono text-[11px] text-indigo-300 backdrop-blur">
                        Prototype
                      </span>
                    )}
                  </div>

                  {project.screenshots.length > 1 && (
                    <div className="absolute right-3 bottom-3 flex items-center gap-1.5 rounded-md border border-[#27272A] bg-[#09090B]/90 px-2.5 py-1 font-mono text-[11px] text-zinc-200 backdrop-blur">
                      <Images className="h-3.5 w-3.5 text-[#06B6D4]" />
                      <span>{project.screenshots.length} shots</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </div>
                  )}
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-lg font-semibold text-zinc-50 transition-colors group-hover:text-[#06B6D4]">
                      {project.title}
                    </h3>
                    <span className="font-mono text-xs text-zinc-400">{project.year}</span>
                  </div>

                  <p className="mt-1 font-mono text-xs text-zinc-300">{project.tagline}</p>

                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-zinc-300/90">
                    {project.description}
                  </p>

                  {/* Tech Badges */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-[#27272A] bg-[#09090B] px-2.5 py-0.5 font-mono text-[11px] text-zinc-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Card Footer Buttons */}
                  <div className="mt-auto flex items-center gap-2.5 pt-5">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(event) => event.stopPropagation()}
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#06B6D4] px-3 py-2 font-mono text-xs font-semibold text-zinc-950 transition-colors hover:bg-cyan-300"
                      >
                        {project.liveLabel === 'Play Game' ? (
                          <Play className="h-3.5 w-3.5 fill-current" />
                        ) : (
                          <ExternalLink className="h-3.5 w-3.5" />
                        )}
                        <span>{project.liveLabel ?? 'Live Demo'}</span>
                      </a>
                    )}

                    <a
                      href={project.sourceUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(event) => event.stopPropagation()}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#27272A] bg-[#09090B] px-3 py-2 font-mono text-xs font-medium text-zinc-200 transition-colors hover:border-[#06B6D4]/60 hover:text-white"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      <span>Source Code</span>
                    </a>
                  </div>
                </div>
                </Tilt3DCard>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {activeTab === 'Featured' && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setActiveTab('All')}
              className="inline-flex items-center gap-2 rounded-xl border border-[#27272A] bg-[#121216] px-5 py-2.5 font-mono text-xs font-medium text-zinc-200 transition-colors hover:border-[#06B6D4]/60 hover:text-[#06B6D4]"
            >
              <span>View all {projects.length} projects</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        )}

        {filteredProjects.length === 0 && (
          <p className="mt-10 rounded-xl border border-[#27272A] bg-[#121216] p-8 text-center font-mono text-sm text-zinc-300">
            {projectsSectionData.emptyState}
          </p>
        )}
      </div>
    </SectionSlide>
  )
}
