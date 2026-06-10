import { useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Skills from './components/Skills'
import Project from './components/Project'
import Lightbox from './components/Lightbox'
import Contact from './components/Contact'
import { sections } from './content'

export default function App() {
  // lightbox = { images: [...], index } | null
  const [lightbox, setLightbox] = useState(null)

  const openLightbox = useCallback((images, index) => {
    setLightbox({ images, index })
  }, [])

  const navLightbox = useCallback((dir) => {
    setLightbox((s) => {
      if (!s) return s
      const len = s.images.length
      return { ...s, index: (s.index + dir + len) % len }
    })
  }, [])

  return (
    <>
      <Navbar />
      <Hero />
      <Skills />

      <main>
        {sections.map((section) => (
          <section className="section" id={`work-${section.id}`} key={section.id}>
            <div className="container">
              <motion.div
                className="section-head"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.6 }}
              >
                <h2>{section.title}</h2>
                <p>{section.subtitle}</p>
              </motion.div>

              <div className="projects">
                {section.projects.map((project, i) => (
                  <Project
                    key={project.id}
                    project={project}
                    index={i}
                    onOpenLightbox={openLightbox}
                  />
                ))}
              </div>
            </div>
          </section>
        ))}
      </main>

      <Contact />

      <Lightbox state={lightbox} onClose={() => setLightbox(null)} onNav={navLightbox} />
    </>
  )
}
