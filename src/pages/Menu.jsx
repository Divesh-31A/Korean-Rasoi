import { useState } from 'react'
import { Link } from 'react-router-dom'
import { menuSections } from '../data/menuItems'

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState(menuSections[0].id)
  const activeSection = menuSections.find((section) => section.id === activeCategory) || menuSections[0]

  return (
    <section id="menu" className="menu-page py-5">
      <div className="container">
        <div className="text-center mb-5">
          <span className="badge menu-badge px-3 py-2 mb-3">Our Menu</span>
          <h2 className="display-5 fw-bold mb-3">Explore Our Signature Dishes</h2>
          <p className="text-secondary mx-auto mb-0" style={{ maxWidth: '700px' }}>
            Korean flavours crafted specially for Indian taste buds with bold sauces, fresh ingredients, and comforting textures.
          </p>
        </div>

        <div className="d-flex flex-wrap justify-content-center gap-2 mb-5">
          {menuSections.map((section) => (
            <button
              key={section.id}
              type="button"
              className={`menu-tab ${activeCategory === section.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(section.id)}
            >
              {section.label}
            </button>
          ))}
        </div>

        <div className="row g-4">
          {activeSection.items.map((item) => (
            <div key={item.name} className="col-md-6 col-lg-3">
              <Link to={`/detail/${item.id}`} className="card menu-card border-0 h-100 text-decoration-none">
                <div className="menu-card-image">
                  <img src={item.image} className="card-img-top" alt={item.name} />
                </div>
                <div className="card-body d-flex flex-column">
                  <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
                    <h5 className="mb-0">{item.name}</h5>
                    <span className="price-badge">₹{item.price}</span>
                  </div>
                  <p className="text-secondary small mb-0">{item.description}</p>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
