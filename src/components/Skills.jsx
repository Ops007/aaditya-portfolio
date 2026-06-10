import { motion } from 'framer-motion'
import { skills } from '../content'

const ease = [0.22, 1, 0.36, 1]

export default function Skills() {
  return (
    <section className="section skills" id="skills">
      <div className="container">
        <motion.div
          className="section-head"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
        >
          <h2>Skills</h2>
          <p>The disciplines &amp; tools I work across.</p>
        </motion.div>

        <div className="skills-list">
          {skills.map((skill, i) => (
            <motion.article
              className="skill-item"
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.45, delay: i * 0.06, ease }}
            >
              <h3>{skill.name}</h3>
              <p>{skill.tools}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
