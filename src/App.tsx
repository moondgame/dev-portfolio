import { useCallback, useState } from 'react'
import { AboutSection } from './components/AboutSection'
import { AmbientBackground } from './components/AmbientBackground'
import { ContactSection } from './components/ContactSection'
import { Footer } from './components/Footer'
import { HeroSection } from './components/HeroSection'
import { Navbar } from './components/Navbar'
import { ProjectModal } from './components/ProjectModal'
import { ProjectsSection } from './components/ProjectsSection'
import { TechStackSection } from './components/TechStackSection'
import { ToastContainer, type ToastMessage } from './components/ToastContainer'
import { siteConfig } from './data/profile'
import type { ProjectItem } from './data/projects'

export function App() {
  const [toasts, setToasts] = useState<ToastMessage[]>([])
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id))
  }, [])

  const pushToast = useCallback(
    (toast: Omit<ToastMessage, 'id'>) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
      setToasts((prev) => [...prev, { ...toast, id }])
      window.setTimeout(() => {
        dismissToast(id)
      }, 4200)
    },
    [dismissToast]
  )

  const handleDownloadCv = useCallback(() => {
    pushToast({
      title: 'Downloading CV',
      description: `${siteConfig.cvDownload.fileName} download started.`,
      variant: 'info',
    })
  }, [pushToast])

  return (
    <div className="relative min-h-screen text-zinc-100">
      <AmbientBackground />
      <Navbar onDownloadCv={handleDownloadCv} />
      <main>
        <HeroSection />
        <ProjectsSection
          selectedProject={selectedProject}
          onSelectProject={setSelectedProject}
        />
        <AboutSection />
        <TechStackSection onInspectProject={setSelectedProject} />
        <ContactSection onNotify={pushToast} />
      </main>
      <Footer />
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  )
}

export default App
