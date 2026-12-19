import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Cpu, Gamepad2, Globe, Terminal } from 'lucide-react'
import { SectionSlide } from './SectionSlide'
import { projects, type ProjectItem } from '../data/projects'
import { skillCategories, techStackMeta, type SkillItem } from '../data/skills'

const categoryIconMap = {
  'game-dev': Gamepad2,
  'web-mobile': Globe,
  'automation-hardware': Cpu,
} as const

interface TechStackSectionProps {
  onInspectProject: (project: ProjectItem) => void
}

export function TechStackSection({ onInspectProject }: TechStackSectionProps) {
  const [selectedSkill, setSelectedSkill] = useState<SkillItem>(
    skillCategories[0].skills[0]
  )

  const linkedProjects = useMemo(() => {
    return projects.filter((project) => selectedSkill.projectIds.includes(project.id))
  }, [selectedSkill])

  return (
    <SectionSlide id="tech-stack" accent="mixed" className="scroll-mt-16 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#27272A] pb-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-widest text-[#06B6D4]">
              {techStackMeta.eyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
              {techStackMeta.title}
            </h2>
          </div>
          <p className="font-mono text-xs text-zinc-300">{techStackMeta.helperText}</p>
        </div>

        {/* 3 Category Columns */}
        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {skillCategories.map((category) => {
            const Icon = categoryIconMap[category.id]
            const isCyan = category.accent === 'cyan'

            return (
              <div
                key={category.id}
                className="flex flex-col rounded-2xl border border-[#27272A] bg-[#121216]/85 p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-base font-semibold text-zinc-100">{category.title}</h3>
                    <p className="mt-1 text-xs text-zinc-300">{category.subtitle}</p>
                  </div>
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
                      isCyan
                        ? 'border-[#06B6D4]/40 bg-[#06B6D4]/10 text-[#06B6D4]'
                        : 'border-[#6366F1]/40 bg-[#6366F1]/10 text-indigo-300'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {category.skills.map((skill) => {
                    const isSelected = selectedSkill.name === skill.name
                    return (
                      <motion.button
                        key={skill.name}
                        type="button"
                        whileTap={{ scale: 0.97 }}
                        onClick={() => setSelectedSkill(skill)}
                        className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors ${
                          isSelected
                            ? 'border-[#06B6D4] bg-[#06B6D4]/15 text-cyan-200'
                            : 'border-[#27272A] bg-[#09090B] text-zinc-200 hover:border-zinc-500 hover:text-white'
                        }`}
                      >
                        {skill.name}
                      </motion.button>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>

        {/* Proof-of-Use Inspector Panel */}
        <div className="mt-6 rounded-2xl border border-[#27272A] bg-[#09090B]/95 p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <Terminal className="h-4 w-4 text-[#06B6D4]" />
                <span className="font-mono text-sm font-semibold text-zinc-50">
                  {selectedSkill.name}
                </span>
                <span className="rounded border border-[#27272A] bg-[#121216] px-2 py-0.5 font-mono text-[10px] tracking-wider text-zinc-300">
                  {selectedSkill.categoryTag}
                </span>
                {selectedSkill.status && (
                  <span
                    className={`rounded border px-2 py-0.5 font-mono text-[10px] ${
                      selectedSkill.status === 'Production'
                        ? 'border-[#06B6D4]/40 bg-[#06B6D4]/10 text-[#06B6D4]'
                        : 'border-[#6366F1]/40 bg-[#6366F1]/10 text-indigo-300'
                    }`}
                  >
                    {selectedSkill.status}
                  </span>
                )}
              </div>
              <p className="text-sm leading-relaxed text-zinc-300">{selectedSkill.detail}</p>
            </div>

            {/* Linked Project Buttons */}
            <div className="flex flex-wrap items-center gap-2 md:justify-end">
              {linkedProjects.length > 0 ? (
                linkedProjects.map((project) => (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => onInspectProject(project)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#06B6D4]/50 bg-[#06B6D4]/10 px-3 py-1.5 font-mono text-xs text-cyan-200 transition-colors hover:bg-[#06B6D4]/20"
                  >
                    <span>{project.title}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                ))
              ) : (
                <span className="font-mono text-xs text-zinc-400">
                  In active prototyping / internal builds
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </SectionSlide>
  )
}
