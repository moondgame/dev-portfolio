import { useState } from 'react'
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

  return (
    <header className="sticky top-0 z-50 border-b border-[#27272A]/80 bg-[#09090B]/75 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <a
          href="#"
          className="group inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-zinc-100"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#27272A] bg-[#121216] text-[#06B6D4] transition-colors group-hover:border-[#06B6D4]/50">
            <Terminal className="h-4 w-4" />
          </span>
          <span className="font-mono text-sm tracking-wide">
            {siteConfig.brandName}
            <span className="text-[#06B6D4]">_</span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3.5 py-2 text-sm font-medium text-zinc-400 transition-colors hover:bg-[#121216] hover:text-zinc-100"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <a
            href={resolveAssetUrl(siteConfig.cvDownload.url)}
            download={siteConfig.cvDownload.fileName}
            onClick={onDownloadCv}
            className="hidden items-center gap-2 rounded-lg border border-[#06B6D4]/40 bg-[#06B6D4]/10 px-4 py-2 font-mono text-xs font-medium text-[#06B6D4] transition-all hover:border-[#06B6D4] hover:bg-[#06B6D4]/20 sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" />
            <span>{siteConfig.cvDownload.label}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#27272A] bg-[#121216] text-zinc-300 transition-colors hover:text-white md:hidden"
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
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-300 transition-colors hover:bg-[#121216] hover:text-white"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={resolveAssetUrl(siteConfig.cvDownload.url)}
                download={siteConfig.cvDownload.fileName}
                onClick={() => {
                  setMobileOpen(false)
                  onDownloadCv()
                }}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg border border-[#06B6D4]/40 bg-[#06B6D4]/10 px-4 py-2.5 font-mono text-xs font-medium text-[#06B6D4]"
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
