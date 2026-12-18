export interface NavLinkItem {
  id: string
  label: string
  href: string
}

export const navLinks: NavLinkItem[] = [
  { id: 'top', label: 'Home', href: '#top' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'tech-stack', label: 'Tech Stack', href: '#tech-stack' },
  { id: 'contact', label: 'Contact', href: '#contact' },
]
