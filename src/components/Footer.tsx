import { Terminal } from 'lucide-react'
import { navLinks } from '../data/navigation'
import { contactData, siteConfig } from '../data/profile'

export function Footer() {
  return (
    <footer className="border-t border-[#27272A] bg-[#09090B] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <div className="flex items-center gap-2 font-mono text-sm font-semibold text-zinc-200">
            <Terminal className="h-4 w-4 text-[#06B6D4]" />
            <span>{siteConfig.brandName}</span>
          </div>
          <p className="mt-1.5 text-xs text-zinc-400">{contactData.footer.tagline}</p>
        </div>

        <nav className="flex flex-wrap gap-5" aria-label="Footer navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-medium text-zinc-300 transition-colors hover:text-[#06B6D4]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <p className="font-mono text-xs text-zinc-400">{contactData.footer.copyright}</p>
      </div>
    </footer>
  )
}
