import React from 'react'
import { NavLink } from 'react-router-dom'

function Footer() {
  return (
    <>

  <footer className="bg-dark text-white pt-5 pb-3">
  <div className="container">
    <div className="row g-4">
      {/* Restaurant Info */}
      <div className="col-md-6 col-lg-4">
        <h3 className="fw-bold mb-3">
          <span className="text-danger">Korean</span> Rasoi
        </h3>
        <p className="text-light">
          Korean Flavours, Indian Heart. Bringing together authentic
          Korean-inspired recipes with Indian spices for a memorable
          dining experience.
        </p>
        {/* Social Icons */}
        <div className="d-flex gap-3 mt-3">
          <a href="#" className="social-icon">
            <i className="bi bi-instagram" />
          </a>
          <a href="#" className="social-icon">
            <i className="bi bi-facebook" />
          </a>
          <a href="#" className="social-icon">
            <i className="bi bi-twitter-x" />
          </a>
          <a href="#" className="social-icon">
            <i className="bi bi-youtube" />
          </a>
        </div>
      </div>
      {/* Quick Links */}
      <div className="col-md-6 col-lg-2">
        <h5 className="mb-3">Quick Links</h5>
        <ul className="list-unstyled footer-links">
          <li><NavLink to="/">Home</NavLink></li>
          <li><NavLink to="/menu">Menu</NavLink></li>
          <li><NavLink to="/about">About</NavLink></li>
          <li><NavLink to="/reviews">Reviews</NavLink></li>
          <li><NavLink to="/reservation">Reserve</NavLink></li>
        </ul>
      </div>
      {/* Contact */}
      <div className="col-md-6 col-lg-3">
        <h5 className="mb-3">Contact</h5>
        <p>
          <i className="bi bi-geo-alt-fill text-danger me-2" />
          Navi Mumbai, Maharashtra
        </p>
        <p>
          <i className="bi bi-telephone-fill text-danger me-2" />
          +91 70392 15872
        </p>
        <p>
          <i className="bi bi-envelope-fill text-danger me-2" />
          koreanrasoi@gmail.com
        </p>
      </div>
      {/* Opening Hours */}
      <div className="col-md-6 col-lg-3">
        <h5 className="mb-3">Opening Hours</h5>
        <p>Monday - Friday</p>
        <p className="text-light">11:00 AM – 10:00 PM</p>
        <p>Saturday - Sunday</p>
        <p className="text-light">10:00 AM – 11:00 PM</p>
      </div>
    </div>
    {/* Bottom Footer */}
    <hr className="border-secondary my-4" />
    <div className="d-flex flex-column flex-md-row justify-content-between align-items-center">
      <p className="mb-2 mb-md-0 text-light">
        © 2026 Korean Rasoi. All Rights Reserved.
      </p>
      <p className="mb-0 text-light">
        Made with ❤️ using Bootstrap 5
      </p>
    </div>
  </div>
</footer>

    
    
    </>
  )
}

export default Footer