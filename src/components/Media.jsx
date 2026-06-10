import { useState } from 'react'

// Shows the image; if the file hasn't been dropped into /public/assets yet,
// it gracefully falls back to a labelled placeholder instead of a broken icon.
export function SmartImage({ src, alt, onClick }) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div className="placeholder">
        <span className="pi">🖼️</span>
        <span>Drop image here</span>
        <code>public{src}</code>
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onClick={onClick}
      onError={() => setFailed(true)}
    />
  )
}

// Embedded player (e.g. a Google Drive /preview URL) for files too large to host.
export function SmartEmbed({ src, title }) {
  return (
    <iframe
      className="embed-frame"
      src={src}
      title={title}
      allow="autoplay; fullscreen; encrypted-media"
      allowFullScreen
      loading="lazy"
    />
  )
}

export function SmartVideo({ src, poster }) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div className="placeholder" style={{ aspectRatio: '16/9', position: 'relative' }}>
        <span className="pi">🎬</span>
        <span>Drop video here</span>
        <code>public{src}</code>
      </div>
    )
  }

  return (
    <video
      controls
      preload="metadata"
      poster={poster}
      playsInline
      onError={() => setFailed(true)}
    >
      <source src={src} />
      Your browser does not support the video tag.
    </video>
  )
}
