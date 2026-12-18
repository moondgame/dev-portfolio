import { useState } from 'react'
import { motion } from 'framer-motion'
import { Box, Compass, Cpu, Gamepad2, Globe, Layers, Terminal } from 'lucide-react'
import { aboutData, siteConfig } from '../data/profile'
import { skillCategories, techStackMeta, type SkillItem } from '../data/skills'
import { resolveAssetUrl } from '../utils/assets'

const categoryIconMap = {
  'game-dev': Gamepad2,
  'web-mobile': Globe,
  'automation-hardware': Cpu,
} as const

export function BentoSection() {
  const [selectedSkill, setSelectedSkill] = useState<SkillItem>(
    skillCategories[0].skills[0]
  )

  return (
    <section id="about" className="relative border-b border-[#27272A]/70 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mb-10 max-w-2xl"
        >
          <p className="font-mono text-xs font-medium tracking-widest text-[#06B6D4]">
            {aboutData.sectionTag}
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
            {aboutData.sectionTitle}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            {aboutData.sectionSubtitle}
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-6 lg:grid-cols-12">
          {/* Card 1: Multidisciplinary Profile Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45 }}
            className="group relative overflow-hidden rounded-2xl border border-[#27272A] bg-[#121216] p-6 transition-colors hover:border-zinc-700 md:col-span-6 lg:col-span-7 sm:p-8"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-[#06B6D4]/10 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
            />
            <img
              src={resolveAssetUrl(siteConfig.media.heroBackdrop)}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.07] transition-opacity duration-500 group-hover:opacity-[0.14]"
            />
            <div className="relative z-10 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2 font-mono text-xs tracking-wider text-[#06B6D4]">
                <Compass className="h-4 w-4" />
                <span>{aboutData.bioCard.eyebrow}</span>
              </div>
              <div className="flex items-center gap-2 rounded-full border border-[#27272A] bg-[#09090B]/90 py-1 pr-3 pl-1">
                <img
                  src={resolveAssetUrl(siteConfig.media.avatar)}
                  alt={siteConfig.fullName}
                  className="h-6 w-6 rounded-full object-cover object-top"
                />
                <span className="font-mono text-[11px] text-zinc-300">@moondgame</span>
              </div>
            </div>

            <h3 className="relative z-10 mt-4 text-xl font-semibold leading-snug text-zinc-100 sm:text-2xl">
              {aboutData.bioCard.headline}
            </h3>

            <div className="relative z-10 mt-4 space-y-3 text-sm leading-relaxed text-zinc-400 sm:text-[15px]">
              {aboutData.bioCard.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="relative z-10 mt-6 flex flex-wrap gap-2">
              {aboutData.bioCard.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#27272A] bg-[#09090B]/80 px-3 py-1 font-mono text-xs text-zinc-300"
                >
                  <Box className="h-3 w-3 text-[#6366F1]" />
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Card 2: Runtime & Engineering Metrics */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="flex flex-col justify-between gap-3 rounded-2xl border border-[#27272A] bg-[#121216] p-6 md:col-span-6 lg:col-span-5"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs tracking-wider text-zinc-400">
                RUNTIME BENCHMARKS
              </span>
              <Layers className="h-4 w-4 text-[#6366F1]" />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-1">
              {aboutData.highlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-[#27272A] bg-[#09090B]/90 p-4 transition-colors hover:border-[#06B6D4]/40"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-mono text-[11px] tracking-wider text-zinc-500">
                      {item.label}
                    </span>
                    <span className="font-mono text-lg font-semibold text-[#06B6D4]">
                      {item.value}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-zinc-400">{item.detail}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Card 3: Three Multidisciplinary Pillars */}
          {aboutData.pillars.map((pillar, index) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              className="rounded-2xl border border-[#27272A] bg-[#121216] p-5 transition-colors hover:border-zinc-700 md:col-span-2 lg:col-span-4"
            >
              <span className="font-mono text-[11px] tracking-wider text-[#6366F1]">
                {pillar.tag}
              </span>
              <h4 className="mt-2 text-base font-semibold text-zinc-100">{pillar.title}</h4>
              <p className="mt-2 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                {pillar.description}
              </p>
            </motion.div>
          ))}

          {/* Card 4: Tech Stack Matrix (#tech-stack) */}
          <motion.div
            id="tech-stack"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5 }}
            className="scroll-mt-24 rounded-2xl border border-[#27272A] bg-[#121216] p-6 md:col-span-6 lg:col-span-12 sm:p-8"
          >
            <div className="flex flex-col justify-between gap-3 border-b border-[#27272A] pb-5 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-xs tracking-wider text-[#06B6D4]">
                  {techStackMeta.eyebrow}
                </p>
                <h3 className="mt-1 text-xl font-bold text-zinc-100 sm:text-2xl">
                  {techStackMeta.title}
                </h3>
              </div>
              <p className="font-mono text-xs text-zinc-500">{techStackMeta.helperText}</p>
            </div>

            {/* 3 Tech Stack Category Sub-Cards */}
            <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
              {skillCategories.map((category) => {
                const Icon = categoryIconMap[category.id]
                const isCyan = category.accent === 'cyan'

                return (
                  <div
                    key={category.id}
                    className="flex flex-col rounded-xl border border-[#27272A] bg-[#09090B]/80 p-5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h4 className="text-base font-semibold text-zinc-100">
                          {category.title}
                        </h4>
                        <p className="mt-1 text-xs text-zinc-400">{category.subtitle}</p>
                      </div>
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
                          isCyan
                            ? 'border-[#06B6D4]/30 bg-[#06B6D4]/10 text-[#06B6D4]'
                            : 'border-[#6366F1]/30 bg-[#6366F1]/10 text-[#6366F1]'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {category.skills.map((skill) => {
                        const isSelected = selectedSkill.name === skill.name
                        return (
                          <motion.button
                            key={skill.name}
                            type="button"
                            whileHover={{ y: -2 }}
                            whileTap={{ scale: 0.97 }}
                            onClick={() => setSelectedSkill(skill)}
                            onMouseEnter={() => setSelectedSkill(skill)}
                            className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition-all ${
                              isSelected
                                ? isCyan
                                  ? 'border-[#06B6D4] bg-[#06B6D4]/15 text-cyan-200 shadow-sm shadow-[#06B6D4]/20'
                                  : 'border-[#6366F1] bg-[#6366F1]/15 text-indigo-200 shadow-sm shadow-[#6366F1]/20'
                                : 'border-[#27272A] bg-[#121216] text-zinc-300 hover:border-zinc-600 hover:text-white'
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

            {/* Interactive Skill Inspector Bar */}
            <div className="mt-5 flex flex-col gap-2 rounded-xl border border-[#27272A] bg-[#09090B] px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2.5">
                <Terminal className="h-4 w-4 shrink-0 text-[#06B6D4]" />
                <span className="font-mono text-xs font-semibold text-zinc-100">
                  {selectedSkill.name}
                </span>
                <span className="rounded border border-[#27272A] bg-[#121216] px-2 py-0.5 font-mono text-[10px] tracking-wider text-[#6366F1]">
                  {selectedSkill.categoryTag}
                </span>
              </div>
              <p className="text-xs leading-relaxed text-zinc-400 sm:text-right">
                {selectedSkill.detail}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
