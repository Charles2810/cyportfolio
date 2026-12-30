import { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Projects from './components/Projects'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Modal from './components/Modal'
import { projectsData } from './data/projectsData'

function App() {
  const [selectedProjectId, setSelectedProjectId] = useState(null)

  const selectedIndex = projectsData.findIndex((p) => p.id === selectedProjectId)
  const selectedProject = selectedIndex >= 0 ? projectsData[selectedIndex] : null

  const handlePrev = () => {
    if (selectedIndex < 0) return
    const prevIdx = (selectedIndex - 1 + projectsData.length) % projectsData.length
    setSelectedProjectId(projectsData[prevIdx].id)
  }

  const handleNext = () => {
    if (selectedIndex < 0) return
    const nextIdx = (selectedIndex + 1) % projectsData.length
    setSelectedProjectId(projectsData[nextIdx].id)
  }

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Projects onProjectClick={(project) => setSelectedProjectId(project.id)} />
        <Certifications />
        <Contact />
      </main>
      <Footer />

      {selectedProject && (
        <Modal
          project={selectedProject}
          onClose={() => setSelectedProjectId(null)}
          onPrev={handlePrev}
          onNext={handleNext}
          positionLabel={`${selectedIndex + 1}/${projectsData.length}`}
        />
      )}
    </div>
  )
}

export default App
