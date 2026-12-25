import { NavLink } from 'react-router-dom'
import customer1Img from '../assets/customer1.jpg'
import customer2Img from '../assets/customer2.jpg'
import customer3Img from '../assets/customer3.jpg'
import heroFood from '../assets/herofood.jpg'
import './Customer.css'

const reviews = [
  { name: 'Omkar Patil', city: 'Mumbai', image: customer1Img, dish: 'Korean Masala Ramen', quote: 'The perfect mix of Korean flavours and Indian spices. The ramen was rich, comforting, and honestly unforgettable.' },
  { name: 'Vaishnavi Patil', city: 'Pune', image: customer2Img, dish: 'Korean Fried Chicken', quote: 'Crispy, saucy, and full of flavour. The kind of meal that makes you plan your next visit before you leave.' },
  { name: 'Akash Pujare', city: 'Bengaluru', image: customer3Img, dish: 'The whole experience', quote: 'Great ambience, delicious food, and genuinely friendly staff. One of my favourite restaurants in the city.' },
  { name: 'Neha Sharma', city: 'Delhi', image: customer1Img, dish: 'Tteokbokki & Mandu', quote: 'The Tteokbokki and Mandu are absolutely delicious. So happy to have found this little piece of Seoul.' },
  { name: 'Rajesh Kumar', city: 'Hyderabad', image: customer2Img, dish: 'Bibimbap & Strawberry Milk', quote: 'Amazing flavours, generous portions, and reasonable prices. The combo is a must-try.' },
  { name: 'Priya Singh', city: 'Chandigarh', image: customer3Img, dish: 'A warm welcome', quote: 'The staff is helpful, the food quality is top-notch, and the entire evening felt easy and special.' },
]

function Stars() {
  return <span className="review-stars" aria-label="5 out of 5 stars"><i className="bi bi-star-fill" /><i className="bi bi-star-fill" /><i className="bi bi-star-fill" /><i className="bi bi-star-fill" /><i className="bi bi-star-fill" /></span>
}

function Customer() {
  return (
    <main className="customer-page">
      <section className="reviews-hero" style={{ backgroundImage: `linear-gradient(90deg, rgba(28, 15, 11, .88), rgba(28, 15, 11, .2)), url(${heroFood})` }}>
        <div className="container">
          <div className="reviews-hero-copy">
            <span className="customer-kicker">From our guests</span>
            <h1>Good food leaves<br /><em>a little glow.</em></h1>
            <p>Real words from people who came hungry and left with a new favourite dish.</p>
          </div>
        </div>
      </section>

      <section className="review-summary">
        <div className="container">
          <div className="row g-0 align-items-center">
            <div className="col-lg-5 summary-intro"><span className="customer-label">The Korean Rasoi feeling</span><h2>Rated with love,<br />served with spice.</h2><p>Every plate is a chance to make someone’s day a little brighter.</p></div>
            <div className="col-lg-7"><div className="summary-stats"><div><strong>4.9</strong><Stars /><span>Average guest rating</span></div><div><strong>1,200<span>+</span></strong><span>Happy diners</span></div><div><strong>6</strong><span>Signature favourites</span></div></div></div>
          </div>
        </div>
      </section>

      <section className="featured-review">
        <div className="container">
          <div className="featured-review-inner"><span className="quote-mark">“</span><Stars /><blockquote>It feels like discovering a secret you cannot wait to share.</blockquote><div className="featured-author"><img src={customer1Img} alt="Omkar Patil" /><span><strong>Omkar Patil</strong><small>Verified guest · Mumbai</small></span></div></div>
        </div>
      </section>

      <section className="review-list">
        <div className="container">
          <div className="review-list-heading"><div><span className="customer-label">Kind words</span><h2>What our guests are saying</h2></div><span className="review-count">6 stories from the table</span></div>
          <div className="row g-4">{reviews.map((review) => <div className="col-md-6 col-lg-4" key={review.name}><article className="review-tile"><div className="review-person"><img src={review.image} alt={review.name} /><div><strong>{review.name}</strong><small>{review.city}</small></div><Stars /></div><p>“{review.quote}”</p><span className="review-dish"><i className="bi bi-heart-fill" /> Loved the {review.dish}</span></article></div>)}</div>
        </div>
      </section>

      <section className="review-cta"><div className="container"><div><span className="customer-label">Your turn</span><h2>Come make your own<br />favourite memory.</h2></div><NavLink to="/reservation" className="btn btn-light rounded-pill px-4">Reserve a table <i className="bi bi-arrow-right ms-2" /></NavLink></div></section>
    </main>
  )
}

export default Customer
