import { NavLink } from 'react-router-dom'
import restaurantImage from '../assets/restaurantimage.jpg'
import diningImage from '../assets/r1.jpg'
import './About.css'

function About() {
  return (
    <main className="about-page">
      <section className="about-intro" style={{ backgroundImage: `linear-gradient(90deg, rgba(28, 15, 11, .88), rgba(28, 15, 11, .22)), url(${restaurantImage})` }}>
        <div className="container">
          <div className="about-intro-copy">
            <span className="about-kicker">Our story · Est. 2024</span>
            <h1>A little Seoul,<br /><em>a lot of heart.</em></h1>
            <p>Korean Rasoi is where the bright, comforting flavours of Korea meet the generous spirit of an Indian kitchen.</p>
          </div>
        </div>
      </section>

      <section className="about-story">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-lg-6">
              <div className="about-image-frame"><img src={restaurantImage} alt="Warm interior of Korean Rasoi" /></div>
            </div>
            <div className="col-lg-6 about-copy">
              <span className="about-label">The idea behind the table</span>
              <h2>Two food cultures.<br />One delicious conversation.</h2>
              <p>We started Korean Rasoi with a simple question: what happens when Korean comfort food is cooked with an Indian point of view?</p>
              <p>The answer is found in every bowl and every plate: fermented depth, toasted spice, handmade warmth, and flavours that feel familiar in an entirely new way.</p>
              <div className="about-signature"><span>Made with curiosity</span><strong>and served with warmth.</strong></div>
            </div>
          </div>
        </div>
      </section>

      <section className="about-values">
        <div className="container">
          <div className="row g-4 align-items-end mb-5">
            <div className="col-lg-7"><span className="about-label">What matters to us</span><h2>Good food is only<br />the beginning.</h2></div>
            <div className="col-lg-5"><p>From our first prep of the day to the last table leaving at night, we keep the experience thoughtful, generous, and full of flavour.</p></div>
          </div>
          <div className="row g-4">
            <div className="col-md-4"><article className="value-item"><span>01</span><i className="bi bi-flower1" /><h3>Respect the ingredient</h3><p>Fresh produce, bold sauces, and careful preparation let every ingredient have its moment.</p></article></div>
            <div className="col-md-4"><article className="value-item"><span>02</span><i className="bi bi-fire" /><h3>Keep the kitchen curious</h3><p>We honour tradition while leaving room for the unexpected, the playful, and the delicious.</p></article></div>
            <div className="col-md-4"><article className="value-item"><span>03</span><i className="bi bi-people" /><h3>Make everyone welcome</h3><p>A table tastes better when there is room for one more. Come as you are, stay as long as you like.</p></article></div>
          </div>
        </div>
      </section>

      <section className="about-room">
        <div className="container">
          <div className="row g-0 align-items-stretch">
            <div className="col-lg-5 about-room-copy"><span className="about-label">Come hungry</span><h2>Your seat is waiting.</h2><p>Whether it is a quick bowl at lunch or a long dinner with people you love, Korean Rasoi was made for gathering.</p><NavLink to="/reservation" className="btn btn-danger rounded-pill px-4">Reserve a table <i className="bi bi-arrow-right ms-2" /></NavLink></div>
            <div className="col-lg-7"><img src={diningImage} alt="Korean-inspired dining room" /></div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default About