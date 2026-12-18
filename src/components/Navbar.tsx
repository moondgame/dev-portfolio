import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Download, Menu, Terminal, X } from 'lucide-react'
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
    <header className="sticky top-0 z-50 border-b border-[#27272A]/80 bg-[#09090B]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo -> returns to top */}
        <a
          href="#top"
          className="group inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-zinc-100"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#27272A] bg-[#121216] text-[#06B6D4] transition-colors group-hover:border-[#06B6D4]/60">
            <Terminal className="h-4 w-4" />
          </span>
          <span className="font-mono text-sm tracking-wide">
            {siteConfig.brandName}
            <span className="text-[#06B6D4]">_</span>
          </span>
        </a>

        {/* Desktop Navigation with Active Scroll-Spy */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {navLinks.map((item) => {
            const isActive = activeSection === item.id
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-[#06B6D4]'
                    : 'text-zinc-300 hover:bg-[#121216] hover:text-zinc-50'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="activeNavUnderline"
                    transition={{ duration: 0.25, ease: 'easeOut' }}
                    className="absolute right-3 bottom-1 left-3 h-0.5 rounded-full bg-[#06B6D4]"
                  />
                )}
              </a>
            )
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <a
            href={resolveAssetUrl(siteConfig.cvDownload.url)}
            download={siteConfig.cvDownload.fileName}
            onClick={onDownloadCv}
            className="hidden items-center gap-2 rounded-lg border border-[#06B6D4]/50 bg-[#06B6D4]/10 px-4 py-2 font-mono text-xs font-medium text-[#06B6D4] transition-colors hover:border-[#06B6D4] hover:bg-[#06B6D4]/20 sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" />
            <span>{siteConfig.cvDownload.label}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#27272A] bg-[#121216] text-zinc-200 transition-colors hover:text-white md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: 'easeInOut' }}
            className="overflow-hidden border-t border-[#27272A] bg-[#09090B]/95 md:hidden"
          >
            <nav className="flex flex-col gap-1 px-4 py-4" aria-label="Mobile navigation">
              {navLinks.map((item) => {
                const isActive = activeSection === item.id
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#06B6D4]/10 text-[#06B6D4]'
                        : 'text-zinc-300 hover:bg-[#121216] hover:text-white'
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
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg border border-[#06B6D4]/50 bg-[#06B6D4]/10 px-4 py-2.5 font-mono text-xs font-medium text-[#06B6D4]"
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
