import { motion } from 'framer-motion'
import { SmartImage, SmartVideo, SmartEmbed } from './Media'

const reveal = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

function renderHighlightedText(text) {
  const parts = []
  const regex = /\[\[(.+?)\]\]/g
  let lastIndex = 0
  let match = regex.exec(text)

  while (match) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index))
    }

    parts.push(
      <strong className="blurb-mark" key={`${match[1]}-${match.index}`}>
        {match[1]}
      </strong>,
    )

    lastIndex = regex.lastIndex
    match = regex.exec(text)
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex))
  }

  return parts
}

function renderBlurb(blurb) {
  return blurb.split('\n\n').map((paragraph, index) => (
    <p key={index}>{renderHighlightedText(paragraph)}</p>
  ))
}

export default function Project({ project, index, onOpenLightbox }) {
  const reverse = index % 2 === 1
  const num = String(index + 1).padStart(2, '0')

  return (
    <motion.article
      className={`project ${reverse ? 'reverse' : ''}`}
      variants={reveal}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
    >
      <div className="project-media">
        {project.type === 'embed' ? (
          <div className="frame">
            <SmartEmbed src={project.embedUrl} title={project.title} />
          </div>
        ) : project.type === 'video' ? (
          <div className="frame">
            <SmartVideo src={project.src} poster={project.poster} />
          </div>
        ) : (
          <div className={`gallery cols-${project.images.length}`}>
            {project.images.map((img, i) => (
              <div className="g-item" key={img}>
                <SmartImage
                  src={img}
                  alt={`${project.title} — ${i + 1}`}
                  onClick={() => onOpenLightbox(project.images, i)}
                />
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="project-info">
        <span className="num">PROJECT {num}</span>
        <h3>{project.title}</h3>
        <div className="blurb">{renderBlurb(project.blurb)}</div>
      </div>
    </motion.article>
  )
}
