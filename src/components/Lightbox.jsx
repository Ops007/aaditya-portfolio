import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Lightbox({ state, onClose, onNav }) {
  const open = state && state.images

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onNav(1)
      if (e.key === 'ArrowLeft') onNav(-1)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose, onNav])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="lightbox"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button className="lightbox-close" onClick={onClose} aria-label="Close">
            ✕
          </button>
          {state.images.length > 1 && (
            <>
              <button
                className="lightbox-nav prev"
                onClick={(e) => { e.stopPropagation(); onNav(-1) }}
                aria-label="Previous"
              >
                ‹
              </button>
              <button
                className="lightbox-nav next"
                onClick={(e) => { e.stopPropagation(); onNav(1) }}
                aria-label="Next"
              >
                ›
              </button>
            </>
          )}
          <motion.img
            key={state.index}
            src={state.images[state.index]}
            alt=""
            onClick={(e) => e.stopPropagation()}
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.25 }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
