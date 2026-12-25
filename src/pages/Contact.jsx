import { useState } from 'react'
import { Link } from 'react-router-dom'
import restaurantImage from '../assets/restaurantimage.jpg'
import './Contact.css'

function Contact() {
  const [sent, setSent] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    setSent(true)
  }

  return (
    <main className="contact-page">
      <section className="contact-hero" style={{ backgroundImage: `linear-gradient(90deg, rgba(28, 15, 11, .88), rgba(28, 15, 11, .2)), url(${restaurantImage})` }}>
        <div className="container"><div className="contact-hero-copy"><span className="contact-kicker">Come say hello</span><h1>Let’s make<br /><em>something delicious.</em></h1><p>Questions about the menu, a special celebration, or just craving a chat? We are here for you.</p></div></div>
      </section>

      <section className="contact-main">
        <div className="container">
          <div className="contact-actions row g-3">
            <div className="col-md-4"><a href="tel:+917039215872" className="contact-action"><i className="bi bi-telephone" /><span><small>CALL US</small><strong>+91 70392 15872</strong></span><i className="bi bi-arrow-up-right" /></a></div>
            <div className="col-md-4"><a href="mailto:koreanrasoi@gmail.com" className="contact-action"><i className="bi bi-envelope" /><span><small>EMAIL US</small><strong>koreanrasoi@gmail.com</strong></span><i className="bi bi-arrow-up-right" /></a></div>
            <div className="col-md-4"><a href="https://maps.google.com/?q=Vashi,Navi+Mumbai" target="_blank" rel="noreferrer" className="contact-action"><i className="bi bi-geo-alt" /><span><small>FIND US</small><strong>Vashi, Navi Mumbai</strong></span><i className="bi bi-arrow-up-right" /></a></div>
          </div>

          <div className="row g-5 contact-content">
            <div className="col-lg-7"><div className="contact-form-card">{sent ? <div className="contact-success"><div className="contact-success-icon"><i className="bi bi-check2" /></div><span className="contact-label">Message received</span><h2>We’ll get back to you soon.</h2><p>Thanks for reaching out to Korean Rasoi. Our team will respond as soon as possible.</p><button type="button" className="btn btn-outline-dark rounded-pill px-4" onClick={() => setSent(false)}>Send another message</button></div> : <form onSubmit={handleSubmit}><span className="contact-label">Drop us a line</span><h2>How can we help?</h2><p className="contact-muted">We usually reply within one business day.</p><div className="row g-3"><div className="col-md-6"><label htmlFor="contact-name">Your name <span>*</span></label><input id="contact-name" type="text" placeholder="Name" required /></div><div className="col-md-6"><label htmlFor="contact-email">Email address <span>*</span></label><input id="contact-email" type="email" placeholder="you@example.com" required /></div><div className="col-12"><label htmlFor="contact-subject">What can we help with?</label><select id="contact-subject" defaultValue="General enquiry"><option>General enquiry</option><option>Menu question</option><option>Private event</option><option>Feedback</option><option>Partnership</option></select></div><div className="col-12"><label htmlFor="contact-message">Your message <span>*</span></label><textarea id="contact-message" rows="5" placeholder="Tell us a little more..." required /></div><div className="col-12"><button className="btn btn-danger contact-submit">Send message <i className="bi bi-arrow-right ms-2" /></button></div></div></form>}</div></div>
            <div className="col-lg-5"><aside className="contact-side"><div className="hours-block"><span className="contact-label">Come by for a bite</span><h2>We keep the lights on late.</h2><div className="hours-row"><span>Monday – Friday</span><strong>11:00 AM – 10:00 PM</strong></div><div className="hours-row"><span>Saturday – Sunday</span><strong>10:00 AM – 11:00 PM</strong></div></div><div className="contact-note"><i className="bi bi-calendar-heart" /><div><strong>Planning something special?</strong><p>For groups of more than 10, call us and we’ll help you make it memorable.</p><Link to="/reservation">Reserve a table <i className="bi bi-arrow-right" /></Link></div></div></aside></div>
          </div>

          <div className="contact-map"><div className="contact-map-heading"><div><span className="contact-label">Our neighbourhood</span><h2>Find us in Vashi.</h2></div><span><i className="bi bi-geo-alt-fill" /> Navi Mumbai, Maharashtra</span></div><iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d120658.55581961165!2d72.84684669726562!3d19.082200900000014!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c1eb6e57d229%3A0x5e890bf73e3c8caf!2sThe%20Mosho!5e0!3m2!1sen!2sin!4v1786812910902!5m2!1sen!2sin" title="Korean Rasoi location map" loading="lazy" referrerPolicy="strict-origin-when-cross-origin" /></div>
        </div>
      </section>
    </main>
  )
}
export default Contact
