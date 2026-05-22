import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'

import AnimatedBackground from './components/AnimatedBackground'
import CustomCursor       from './components/CustomCursor'
import Loader             from './components/Loader'
import Navbar             from './components/Navbar'
import ScrollProgress     from './components/ScrollProgress'

import HeroSection     from './sections/HeroSection'
import AboutSection    from './sections/AboutSection'
import SkillsSection   from './sections/SkillsSection'
import ProjectsSection from './sections/ProjectsSection'
import ContactSection  from './sections/ContactSection'
import Footer          from './sections/Footer'

function App() {
  const [loading, setLoading] = useState(true)

  return (
    <>
      {/* ── Loader overlay ────────────────────────────────────────────────── */}
      <AnimatePresence mode="wait">
        {loading && (
          <Loader key="loader" onComplete={() => setLoading(false)} />
        )}
      </AnimatePresence>

      {/* ── Main application ─────────────────────────────────────────────── */}
      {!loading && (
        <>
          <CustomCursor />
          <ScrollProgress />
          <AnimatedBackground />

          <Navbar />

          <main>
            <HeroSection />
            <AboutSection />
            <SkillsSection />
            <ProjectsSection />
            <ContactSection />
          </main>

          <Footer />
        </>
      )}
    </>
  )
}

export default App
