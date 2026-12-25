import React from 'react'
import { NavLink } from 'react-router-dom'
import ramen from '../assets/ramen.png'
import { useSelector } from 'react-redux'

function Navbar() {
  const cartCount = useSelector((state) => state.cart.items.reduce((sum, item) => sum + item.quantity, 0))

  return (
    <nav className="navbar navbar-expand-lg navbar-dark sticky-top custom-navbar">
      <div className="container">
        <NavLink className="navbar-brand fw-bold fs-3 text-light d-flex align-items-center gap-2" to="/">
          <img src={ramen} width={32} height={32} alt="Korean Rasoi logo" />
          <span>
            <span className="text-danger">Korean</span> Rasoi
          </span>
        </NavLink>

        <button className="navbar-toggler border-0 shadow-none" type="button" data-bs-toggle="collapse"
          data-bs-target="#navbarMenu"
          aria-controls="navbarMenu"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="navbarMenu">
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-1">
            <li className="nav-item">
              <NavLink
                className={({ isActive }) => `nav-link ${isActive ? 'active-link' : ''}`}
                to="/"
              >
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className={({ isActive }) => `nav-link ${isActive ? 'active-link' : ''}`}
                to="/menu"
              >
                Menu
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className={({ isActive }) => `nav-link ${isActive ? 'active-link' : ''}`}
                to="/about"
              >
                About
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className={({ isActive }) => `nav-link ${isActive ? 'active-link' : ''}`}
                to="/customer"
              >
                Reviews
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className={({ isActive }) => `nav-link ${isActive ? 'active-link' : ''}`}
                to="/contact"
              >
                Contact
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className={({ isActive }) => `nav-link ${isActive ? 'active-link' : ''}`}
                to="/profile"
              >
                <i className="bi bi-person me-1" /> Profile
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className={({ isActive }) => `nav-link ${isActive ? 'active-link' : ''}`}
                to="/cart"
              >
                <i className="bi bi-bag me-1" /> Cart ({cartCount})
              </NavLink>
            </li>
            <li className="nav-item ms-lg-3 mt-3 mt-lg-0">
              <NavLink className="btn reservation-btn px-4 rounded-pill" to="/reservation">
                Reserve Table
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Navbar