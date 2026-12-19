import { motion } from 'framer-motion'
import { Box, Compass } from 'lucide-react'
import { SectionSlide } from './SectionSlide'
import { Tilt3DCard } from './Tilt3DCard'
import { aboutData, siteConfig } from '../data/profile'
import { resolveAssetUrl } from '../utils/assets'

export function AboutSection() {
  return (
    <SectionSlide id="about" accent="indigo" className="scroll-mt-16 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
          className="mb-10 max-w-2xl"
        >
          <p className="font-mono text-xs font-medium tracking-widest text-[#06B6D4]">
            {aboutData.sectionTag}
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
            {aboutData.sectionTitle}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
            {aboutData.sectionSubtitle}
          </p>
        </motion.div>

        {/* Varied Editorial Layout (Bio + Verifiable Shipped Outcomes) */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Concise Background */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4 }}
            className="group lg:col-span-7"
          >
            <Tilt3DCard
              maxTilt={3.5}
              glareOpacity={0.1}
              className="rounded-2xl border border-[#27272A] bg-[#121216]/90 p-6 transition-colors group-hover:border-[#06B6D4]/50 sm:p-8"
            >
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2 font-mono text-xs tracking-wider text-[#06B6D4]">
                <Compass className="h-4 w-4" />
                <span>{aboutData.bioCard.eyebrow}</span>
              </div>
              <div className="flex items-center gap-2 rounded-full border border-[#27272A] bg-[#09090B] py-1 pr-3 pl-1">
                <img
                  src={resolveAssetUrl(siteConfig.media.avatar)}
                  alt={siteConfig.fullName}
                  className="h-6 w-6 rounded-full object-cover object-top"
                />
                <span className="font-mono text-[11px] text-zinc-200">@moondgame</span>
              </div>
            </div>

            <h3 className="mt-4 text-xl font-semibold leading-snug text-zinc-50 sm:text-2xl">
              {aboutData.bioCard.headline}
            </h3>

            <div className="mt-4 space-y-3 text-sm leading-relaxed text-zinc-300 sm:text-[15px]">
              {aboutData.bioCard.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {aboutData.bioCard.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#27272A] bg-[#09090B] px-3 py-1 font-mono text-xs text-zinc-200"
                >
                  <Box className="h-3 w-3 text-[#6366F1]" />
                  {tag}
                </span>
              ))}
            </div>
            </Tilt3DCard>
          </motion.div>

          {/* Right: Verifiable Project Milestones (Clean Left-Accent List) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: 0.06 }}
            className="flex flex-col justify-between gap-4 lg:col-span-5"
          >
            {aboutData.highlights.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border-l-2 border-[#06B6D4] bg-[#121216]/60 px-5 py-4"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-mono text-[11px] tracking-wider text-zinc-300">
                    {item.label}
                  </span>
                  <span className="font-mono text-base font-semibold text-[#06B6D4]">
                    {item.value}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                  {item.detail}
                </p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Focus Pillars Row (Clean divider style for visual variety) */}
        <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[#27272A] pt-8 md:grid-cols-3">
          {aboutData.pillars.map((pillar) => (
            <div key={pillar.title} className="space-y-2">
              <span className="font-mono text-[11px] tracking-wider text-[#6366F1]">
                {pillar.tag}
              </span>
              <h4 className="text-base font-semibold text-zinc-100">{pillar.title}</h4>
              <p className="text-sm leading-relaxed text-zinc-300">{pillar.description}</p>
            </div>
          ))}
        </div>
      </div>
    </SectionSlide>
  )
}
