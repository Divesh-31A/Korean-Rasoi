import { useMemo, useState } from 'react'
import './Reservation.css'

function Reservation() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const today = useMemo(() => new Date().toISOString().split('T')[0], [])

  function handleSubmit(event) {
    event.preventDefault()
    setIsSubmitted(true)
  }

  return (
    <main className="reservation-page">
      <section className="reservation-hero">
        <div className="container">
          <div className="reservation-hero-content">
            <span className="reservation-kicker">Korean Rasoi · Navi Mumbai</span>
            <h1>Make room for a memorable meal.</h1>
            <p>Gather around bold Korean flavours, warm Indian spices, and a table made for sharing.</p>
            <div className="reservation-hero-meta">
              <span><i className="bi bi-clock" /> Open daily · 11:00 AM – 10:00 PM</span>
              <span><i className="bi bi-telephone" /> +91 70392 15872</span>
            </div>
          </div>
        </div>
      </section>

      <section className="reservation-body" id="reservation">
        <div className="container">
          <div className="row g-5 align-items-start">
            <div className="col-lg-4 reservation-details">
              <span className="reservation-label">Your table awaits</span>
              <h2>Plan your next favourite meal.</h2>
              <p>Tell us when you are coming and we will have your table ready. For groups of more than 10, please call us directly.</p>
              <div className="reservation-perks">
                <div><i className="bi bi-check2-circle" /><span><strong>Freshly prepared</strong> Korean-inspired dishes with an Indian heart.</span></div>
                <div><i className="bi bi-check2-circle" /><span><strong>Comfortable seating</strong> for dates, family dinners, and celebrations.</span></div>
                <div><i className="bi bi-check2-circle" /><span><strong>Easy changes</strong> when your plans need a little flexibility.</span></div>
              </div>
              <div className="reservation-hours">
                <small>FIND US</small>
                <p><i className="bi bi-geo-alt-fill" /> Navi Mumbai, Maharashtra</p>
              </div>
            </div>

            <div className="col-lg-8">
              <div className="reservation-card">
                {isSubmitted ? (
                  <div className="reservation-success text-center">
                    <div className="success-icon"><i className="bi bi-check2" /></div>
                    <span className="reservation-label">Request received</span>
                    <h2>We are holding a seat for you.</h2>
                    <p>Thanks for choosing Korean Rasoi. Our team will call you shortly to confirm your reservation.</p>
                    <button type="button" className="btn btn-outline-dark rounded-pill px-4" onClick={() => setIsSubmitted(false)}>Make another reservation</button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit}>
                    <div className="d-flex justify-content-between align-items-start mb-4">
                      <div><span className="reservation-label">Book a table</span><h2>Reservation details</h2></div>
                      <span className="required-note">* Required</span>
                    </div>
                    <div className="row g-3">
                      <div className="col-md-6"><label htmlFor="name">Full name <span>*</span></label><input id="name" name="name" type="text" className="form-control" placeholder="Your name" required /></div>
                      <div className="col-md-6"><label htmlFor="phone">Phone number <span>*</span></label><input id="phone" name="phone" type="tel" className="form-control" placeholder="+91 98765 43210" required /></div>
                      <div className="col-md-4"><label htmlFor="date">Date <span>*</span></label><input id="date" name="date" type="date" min={today} className="form-control" required /></div>
                      <div className="col-md-4"><label htmlFor="time">Preferred time <span>*</span></label><input id="time" name="time" type="time" min="11:00" max="22:00" className="form-control" required /></div>
                      <div className="col-md-4"><label htmlFor="guests">Guests <span>*</span></label><select id="guests" name="guests" className="form-select" defaultValue="" required><option value="" disabled>Select guests</option><option>1 person</option><option>2 people</option><option>3 people</option><option>4 people</option><option>5 people</option><option>6-10 people</option></select></div>
                      <div className="col-12"><label htmlFor="occasion">Occasion</label><select id="occasion" name="occasion" className="form-select" defaultValue="Casual dining"><option>Casual dining</option><option>Birthday</option><option>Anniversary</option><option>Family dinner</option><option>Business meal</option></select></div>
                      <div className="col-12"><label htmlFor="request">Special requests <span className="optional">Optional</span></label><textarea id="request" name="request" className="form-control" rows="3" placeholder="High chair, dietary needs, seating preference..." /></div>
                      <div className="col-12"><button type="submit" className="btn btn-danger reservation-submit">Request reservation <i className="bi bi-arrow-right" /></button><p className="form-note"><i className="bi bi-shield-check" /> Your reservation is only confirmed after a call from our team.</p></div>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Reservation