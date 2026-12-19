import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Download, Menu, X } from 'lucide-react'
import { navLinks } from '../data/navigation'
import { siteConfig } from '../data/profile'
import { resolveAssetUrl } from '../utils/assets'

interface NavbarProps {
  onDownloadCv: () => void
}

export function Navbar({ onDownloadCv }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState<string>('top')

  useEffect(() => {
    const sectionIds = navLinks.map((item) => item.id)
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el))

    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id)
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-50 flex flex-col items-center px-3 sm:px-6">
      {/* Floating Pill Navbar */}
      <div className="pointer-events-auto flex h-14 w-full max-w-4xl items-center justify-between gap-3 rounded-full border border-[#27272A]/90 bg-[#121216]/80 pr-2 pl-2.5 shadow-2xl shadow-black/70 backdrop-blur-xl">
        {/* Brand Logo -> returns to top */}
        <a
          href="#top"
          aria-label="Moond Home"
          className="group inline-flex shrink-0 items-center gap-2 rounded-full py-1 pr-2.5 pl-1 transition-colors hover:bg-white/[0.04]"
        >
          <span className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border border-[#27272A] bg-[#09090B] p-0.5 transition-colors group-hover:border-[#06B6D4]/60">
            <img
              src={resolveAssetUrl(siteConfig.media.logo)}
              alt="Moond logo"
              className="h-full w-full object-contain"
            />
          </span>
          <span className="hidden font-mono text-xs font-semibold tracking-wide text-zinc-100 sm:inline">
            {siteConfig.brandName}
          </span>
        </a>

        {/* Desktop Navigation inside Floating Pill */}
        <nav className="hidden items-center gap-0.5 md:flex" aria-label="Main navigation">
          {navLinks.map((item) => {
            const isActive = activeSection === item.id
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors lg:text-sm ${
                  isActive ? 'text-zinc-950' : 'text-zinc-300 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#06B6D4]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            )
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <a
            href={resolveAssetUrl(siteConfig.cvDownload.url)}
            download={siteConfig.cvDownload.fileName}
            onClick={onDownloadCv}
            className="hidden items-center gap-1.5 rounded-full border border-[#06B6D4]/50 bg-[#06B6D4]/15 px-3.5 py-2 font-mono text-xs font-medium text-cyan-200 transition-colors hover:border-[#06B6D4] hover:bg-[#06B6D4] hover:text-zinc-950 sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" />
            <span>{siteConfig.cvDownload.label}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#27272A] bg-[#09090B]/90 text-zinc-200 transition-colors hover:border-[#06B6D4]/50 hover:text-white md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Floating Dropdown Pill Card */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="pointer-events-auto mt-2.5 w-full max-w-sm overflow-hidden rounded-2xl border border-[#27272A] bg-[#121216]/95 p-3 shadow-2xl shadow-black/80 backdrop-blur-xl md:hidden"
          >
            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              {navLinks.map((item) => {
                const isActive = activeSection === item.id
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#06B6D4] font-semibold text-zinc-950'
                        : 'text-zinc-200 hover:bg-white/[0.05] hover:text-white'
                    }`}
                  >
                    {item.label}
                  </a>
                )
              })}
              <a
                href={resolveAssetUrl(siteConfig.cvDownload.url)}
                download={siteConfig.cvDownload.fileName}
                onClick={() => {
                  setMobileOpen(false)
                  onDownloadCv()
                }}
                className="mt-1.5 inline-flex items-center justify-center gap-2 rounded-xl border border-[#06B6D4]/50 bg-[#06B6D4]/15 px-4 py-2.5 font-mono text-xs font-medium text-cyan-200"
              >
                <Download className="h-3.5 w-3.5" />
                <span>{siteConfig.cvDownload.label}</span>
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
