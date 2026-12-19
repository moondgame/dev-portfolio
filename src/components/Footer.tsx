import { navLinks } from '../data/navigation'
import { contactData, siteConfig } from '../data/profile'
import { resolveAssetUrl } from '../utils/assets'

export function Footer() {
  return (
    <footer className="bg-gradient-to-b from-transparent to-[#09090B]/95 py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <a href="#top" className="inline-flex items-center gap-2.5 font-mono text-sm font-semibold text-zinc-200">
            <img
              src={resolveAssetUrl(siteConfig.media.logo)}
              alt="Moond logo"
              className="h-7 w-7 rounded-full border border-[#27272A] bg-[#121216] object-contain p-0.5"
            />
            <span>{siteConfig.brandName}</span>
          </a>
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
