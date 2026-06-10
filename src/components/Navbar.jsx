import { useEffect, useState } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`nav ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-inner">
        <a href="#top" className="nav-logo">
          Game Desinger Portfolio<span className="grad-text">.</span>
        </a>
        <div className="nav-links">
          <a href="#work-3d">3D Art</a>
          <a href="#work-2d">2D &amp; Motion</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
    </nav>
  )
}
