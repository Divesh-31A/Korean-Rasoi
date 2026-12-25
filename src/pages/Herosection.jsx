import React from 'react'
import r1 from '../assets/r1.jpg'
import Cards from '../components/Cards'
import { NavLink } from 'react-router-dom'
import customer1Img from '../assets/customer1.jpg'
import customer2Img from '../assets/customer2.jpg'
import customer3Img from '../assets/customer3.jpg'

function Herosection() {
  return (
    <>

      <div>
        <marquee className="bg-danger text-white py-2 d-block m-0" scrollamount={6}>
          Get 15% OFF on Korean Fried Chicken • Saturday &amp; Sunday • Dine-in and Takeaway
        </marquee>
        {/* <div class="offer-bar">
    <div class="offer-text">
  Get 15% OFF on Korean Fried Chicken • Saturday & Sunday • Dine-in and Takeaway • Get 15% OFF on Korean Fried Chicken • Saturday & Sunday • Dine-in and Takeaway
    </div>
</div> */}
        {/* Hero Section Start */}
        <section id="home" className="hero py-5">
          <div className="container">
            <div className="row align-items-center">
              {/* Left Content */}
          <div className="col-lg-6 text-left text-lg-start ">
                <span className="badge bg-danger mb-3 px-3 py-2">
                  Korean &amp; Indian Fusion
                </span>
                <h1 className="display-2 fw-bold mb-3 text-secondary">
                  Korean Flavours,
                  <span className="text-danger">Indian Heart.</span>
                </h1>
                <p className="lead text-light  mb-4">
                  Experience authentic Korean-inspired dishes crafted with
                  Indian spices. From Kimchi Fried Rice to Korean Masala
                  Ramen, every bite is made to delight your taste buds.
                </p>
                <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center justify-content-md-left justify-content-lg-start">
                  <NavLink to="/Menu" className="btn btn-danger btn-lg px-4">
                    Explore Menu
                  </NavLink>
                  <NavLink to="/Reservation" id="reservetable" className="btn btn-outline-secondary btn-lg px-4 text-light">
                    Reserve Table
                  </NavLink>
                </div>
              </div>
              {/* <div class=" col-lg-6 text-center mt-5 mt-lg-0">

          <img src="images/herofood.jpg"
               alt="Korean Food"
               class="img-fluid hero-img rounded-4 shadow">

      </div> */}
            </div>
          </div>
        </section>
        {/* Hero Section End */}
      </div>


      {/* About Section Start */}
      <section id="about" className="py-5">
        <div className="container">
          <div className="row align-items-center g-5">
            {/* Left Image */}
            <div className="col-lg-6">
              <img src={r1} alt="Korean Rasoi Restaurant" className="img-fluid rounded-4 shadow" />
            </div>
            {/* Right Content */}
            <div className="col-lg-6">
              <span className="badge bg-danger px-3 py-2 mb-3">
                About Us
              </span>
              <h2 className="display-5 fw-bold mb-3">
                Where Korean Flavours Meet Indian Spices
              </h2>
              <p className="text-secondary mb-4">
                Korean Rasoi brings together the bold flavours of Korea
                with the warmth of Indian cuisine. Every dish is prepared
                using fresh ingredients, authentic sauces, and a touch of
                Indian spice to create a unique dining experience.
              </p>
              {/* Features */}
              <div className="mb-4">
                <div className="d-flex align-items-center mb-3">
                  <i className="bi bi-check-circle-fill text-danger fs-4 me-3" />
                  <span>Fresh ingredients every day</span>
                </div>
                <div className="d-flex align-items-center mb-3">
                  <i className="bi bi-check-circle-fill text-danger fs-4 me-3" />
                  <span>Authentic Korean-inspired recipes</span>
                </div>
                <div className="d-flex align-items-center">
                  <i className="bi bi-check-circle-fill text-danger fs-4 me-3" />
                  <span>Warm and family-friendly atmosphere</span>
                </div>
              </div>
              <a href="#reservation" className="btn btn-danger px-4 py-2 rounded-pill">
                Reserve Now
              </a>
            </div>
          </div>
        </div>
      </section>
      {/* About Section End */}

      {/* Special Offer Start */}
      <section id="offer" className="py-5 bg-danger text-white">
        <div className="container">
          <div className="row align-items-center">
            {/* Left Content */}
            <div className="col-lg-8 text-center text-lg-start">
              <span className="badge bg-warning text-dark mb-3 px-3 py-2">
                Weekend Special
              </span>
              <h2 className="display-5 fw-bold">
                Get 15% OFF on Korean Fried Chicken
              </h2>
              <p className="lead mb-0">
                Every Saturday &amp; Sunday • Dine-in and Takeaway
              </p>
            </div>
            {/* Right Button */}
            <div className="col-lg-4 text-center text-lg-end mt-4 mt-lg-0">
              <a href="#reservation" className="btn btn-light btn-lg px-4 rounded-pill">
                Claim Offer
              </a>
            </div>
          </div>
        </div>
      </section>
      {/* Special Offer End */}



      <section id="popular" className="py-5 bg-light">

        <div className="container">
          {/* Section Heading */}
          <div className="text-center mb-5">
            <span className="badge bg-danger px-3 py-2 mb-2">
              Customer Favorites
            </span>
            <h2 className="fw-bold display-5">Popular Dishes</h2>
            <p className="text-secondary">
              Our most-loved Korean dishes with an Indian twist.
            </p>
          </div>
        </div>
        <Cards/>
        
      </section>



      {/* Customer Reviews Start */}
      <section id="reviews" className="py-5 bg-light">
        <div className="container-fluid">
          {/* Section Heading */}
          <div className="text-center mb-5">
            <span className="badge bg-danger px-3 py-2 mb-2">
              Customer Reviews
            </span>
            <h2 className="display-5 fw-bold">
              What Our Guests Say
            </h2>
            <p className="text-secondary">
              Loved by foodies across India for our Korean-inspired flavours.
            </p>
          </div>
          {/* Review Cards - Marquee Effect */}
          <div className="reviews-marquee">
            <div className="reviews-track">
              {/* Review 1 */}
              <div className="review-card">
                <div className="card border-0 shadow h-100 p-4">
                  <div className="text-center">
                    <img src={customer1Img} alt="Omkar" className="rounded-circle mb-3 review-img" />
                    <div className="text-warning mb-3">
                      <i className="bi bi-star-fill" />
                      <i className="bi bi-star-fill" />
                      <i className="bi bi-star-fill" />
                      <i className="bi bi-star-fill" />
                      <i className="bi bi-star-fill" />
                    </div>
                    <p className="text-secondary fst-italic">
                      "The Korean Masala Ramen was amazing! Perfect mix of Korean
                      flavours and Indian spices."
                    </p>
                    <h5 className="mb-0">Omkar Patil</h5>
                    <small className="text-muted">Mumbai</small>
                  </div>
                </div>
              </div>
              {/* Review 2 */}
              <div className="review-card">
                <div className="card border-0 shadow h-100 p-4">
                  <div className="text-center">
                    <img src={customer2Img} alt="Vaishnavi" className="rounded-circle mb-3 review-img" />
                    <div className="text-warning mb-3">
                      <i className="bi bi-star-fill" />
                      <i className="bi bi-star-fill" />
                      <i className="bi bi-star-fill" />
                      <i className="bi bi-star-fill" />
                      <i className="bi bi-star-fill" />
                    </div>
                    <p className="text-secondary fst-italic">
                      "The Korean Fried Chicken is crispy and full of flavour.
                      Definitely coming back!"
                    </p>
                    <h5 className="mb-0">Vaishnavi Patil</h5>
                    <small className="text-muted">Pune</small>
                  </div>
                </div>
              </div>
              {/* Review 3 */}
              <div className="review-card">
                <div className="card border-0 shadow h-100 p-4">
                  <div className="text-center">
                    <img src={customer3Img} alt="Akash" className="rounded-circle mb-3 review-img" />
                    <div className="text-warning mb-3">
                      <i className="bi bi-star-fill" />
                      <i className="bi bi-star-fill" />
                      <i className="bi bi-star-fill" />
                      <i className="bi bi-star-fill" />
                      <i className="bi bi-star-fill" />
                    </div>
                    <p className="text-secondary fst-italic">
                      "Great ambience, delicious food and friendly staff.
                      One of my favourite restaurants!"
                    </p>
                    <h5 className="mb-0">Akash Pujare</h5>
                    <small className="text-muted">Bengaluru</small>
                  </div>
                </div>
              </div>
              {/* Review 4 - New */}
              <div className="review-card">
                <div className="card border-0 shadow h-100 p-4">
                  <div className="text-center">
                    <img src={customer1Img} alt="Neha" className="rounded-circle mb-3 review-img" />
                    <div className="text-warning mb-3">
                      <i className="bi bi-star-fill" />
                      <i className="bi bi-star-fill" />
                      <i className="bi bi-star-fill" />
                      <i className="bi bi-star-fill" />
                      <i className="bi bi-star-fill" />
                    </div>
                    <p className="text-secondary fst-italic">
                      "The Tteokbokki and Mandu are absolutely delicious! Best Korean
                      restaurant in the city."
                    </p>
                    <h5 className="mb-0">Neha Sharma</h5>
                    <small className="text-muted">Delhi</small>
                  </div>
                </div>
              </div>
              {/* Review 5 - New */}
              <div className="review-card">
                <div className="card border-0 shadow h-100 p-4">
                  <div className="text-center">
                    <img src={customer2Img} alt="Rajesh" className="rounded-circle mb-3 review-img" />
                    <div className="text-warning mb-3">
                      <i className="bi bi-star-fill" />
                      <i className="bi bi-star-fill" />
                      <i className="bi bi-star-fill" />
                      <i className="bi bi-star-fill" />
                      <i className="bi bi-star-fill" />
                    </div>
                    <p className="text-secondary fst-italic">
                      "The Bibimbap and Strawberry Milk combo is a must-try! Amazing
                      flavours and reasonable prices."
                    </p>
                    <h5 className="mb-0">Rajesh Kumar</h5>
                    <small className="text-muted">Hyderabad</small>
                  </div>
                </div>
              </div>
              {/* Review 6 - New */}
              <div className="review-card">
                <div className="card border-0 shadow h-100 p-4">
                  <div className="text-center">
                    <img src={customer3Img} alt="Priya" className="rounded-circle mb-3 review-img" />
                    <div className="text-warning mb-3">
                      <i className="bi bi-star-fill" />
                      <i className="bi bi-star-fill" />
                      <i className="bi bi-star-fill" />
                      <i className="bi bi-star-fill" />
                      <i className="bi bi-star-half" />
                    </div>
                    <p className="text-secondary fst-italic">
                      "Had an amazing experience here! The staff is very helpful and
                      the food quality is top-notch."
                    </p>
                    <h5 className="mb-0">Priya Singh</h5>
                    <small className="text-muted">Chandigarh</small>
                  </div>
                </div>
              </div>
              {/* Duplicate Reviews for Seamless Loop */}
              <div className="review-card">
                <div className="card border-0 shadow h-100 p-4">
                  <div className="text-center">
                    <img src={customer1Img} alt="Omkar" className="rounded-circle mb-3 review-img" />
                    <div className="text-warning mb-3">
                      <i className="bi bi-star-fill" />
                      <i className="bi bi-star-fill" />
                      <i className="bi bi-star-fill" />
                      <i className="bi bi-star-fill" />
                      <i className="bi bi-star-fill" />
                    </div>
                    <p className="text-secondary fst-italic">
                      "The Korean Masala Ramen was amazing! Perfect mix of Korean
                      flavours and Indian spices."
                    </p>
                    <h5 className="mb-0">Omkar Patil</h5>
                    <small className="text-muted">Mumbai</small>
                  </div>
                </div>
              </div>
              <div className="review-card">
                <div className="card border-0 shadow h-100 p-4">
                  <div className="text-center">
                    <img src={customer2Img} alt="Vaishnavi" className="rounded-circle mb-3 review-img" />
                    <div className="text-warning mb-3">
                      <i className="bi bi-star-fill" />
                      <i className="bi bi-star-fill" />
                      <i className="bi bi-star-fill" />
                      <i className="bi bi-star-fill" />
                      <i className="bi bi-star-fill" />
                    </div>
                    <p className="text-secondary fst-italic">
                      "The Korean Fried Chicken is crispy and full of flavour.
                      Definitely coming back!"
                    </p>
                    <h5 className="mb-0">Vaishnavi Patil</h5>
                    <small className="text-muted">Pune</small>
                  </div>
                </div>
              </div>
              <div className="review-card">
                <div className="card border-0 shadow h-100 p-4">
                  <div className="text-center">
                    <img src={customer3Img} alt="Akash" className="rounded-circle mb-3 review-img" />
                    <div className="text-warning mb-3">
                      <i className="bi bi-star-fill" />
                      <i className="bi bi-star-fill" />
                      <i className="bi bi-star-fill" />
                      <i className="bi bi-star-fill" />
                      <i className="bi bi-star-fill" />
                    </div>
                    <p className="text-secondary fst-italic">
                      "Great ambience, delicious food and friendly staff.
                      One of my favourite restaurants!"
                    </p>
                    <h5 className="mb-0">Akash Pujare</h5>
                    <small className="text-muted">Bengaluru</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Customer Reviews End */}




    </>
  )
}

export default Herosection