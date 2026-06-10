import { profile } from '../content'

export default function Contact() {
  const { email, phone } = profile.contact
  return (
    <section className="section contact" id="contact">
      <div className="container">
        <h2 className="contact-title">Let’s talk.</h2>
        <ul className="contact-list">
          <li>
            <span>Email</span>
            <a href={`mailto:${email}`}>{email}</a>
          </li>
          <li>
            <span>Phone</span>
            <a href={`tel:${phone}`}>{phone}</a>
          </li>
        </ul>
      </div>
    </section>
  )
}
