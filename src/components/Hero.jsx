import { motion } from 'framer-motion'
import { profile } from '../content'

const [firstName, ...restName] = profile.name.split(' ')
const lastName = restName.join(' ')

const ease = [0.22, 1, 0.36, 1]

export default function Hero() {
  return (
    <header className="hero" id="top">
      <div className="hero-grain" />
      <span className="hero-watermark" aria-hidden="true">
        {firstName.toUpperCase()}
      </span>

    
      <div className="container hero-inner">
    
  

        <h1 className="hero-name">
          <motion.span
            className="ln solid"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.1 }}
          >
            {firstName}
          </motion.span>
          <motion.span
            className="ln outline"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.22 }}
          >
            {lastName}
          </motion.span>
        </h1>

        <motion.div
          className="hero-foot"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease, delay: 0.4 }}
        >
          <p className="hero-lede">
            <span className="serif">Second-year game designer</span> shaping worlds,
            creatures &amp; levels — studying at {profile.education.line2}. Looking for
            an <em>internship</em> with AAA &amp; indie studios.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#work-3d">
              See the work
            </a>
            <a className="btn btn-ghost" href={`mailto:${profile.contact.email}`}>
              Say hello
            </a>
          </div>
        </motion.div>
      </div>
    </header>
  )
}
