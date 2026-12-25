import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { addToCart } from '../redux/slice'
import { menuItems } from '../data/menuItems'
import OrderOptions from '../components/OrderOptions'
import './DetailPage.css'

const orderModeLabels = { 'dine-in': 'Dine-in', takeaway: 'Parcel / Takeaway', delivery: 'Delivery' }

export default function DetailPage() {
  const { id } = useParams()
  const dispatch = useDispatch()
  const [orderPlaced, setOrderPlaced] = useState(null)
  const item = menuItems.find((menuItem) => menuItem.id === id)

  if (!item) {
    return <main className="container py-5 text-center"><h1>Dish not found</h1><p className="text-secondary">This item may have moved off the menu.</p><Link className="btn btn-danger" to="/menu">Back to menu</Link></main>
  }

  const cartProduct = { id: item.id, title: item.name, images: item.image, discription: item.description, price: item.price }

  function handleOrder(orderDetails) {
    setOrderPlaced(orderDetails)
  }

  return (
    <main className="detail-page py-5">
      <div className="container">
        <Link to="/menu" className="detail-back"><i className="bi bi-arrow-left" /> Back to menu</Link>
        <div className="row g-5 align-items-start mt-2">
          <div className="col-lg-6"><div className="detail-image-wrap"><img src={item.image} alt={item.name} /></div></div>
          <div className="col-lg-6 detail-content">
            <span className="detail-kicker">Korean Rasoi favourite</span>
            <h1>{item.name}</h1>
            <div className="detail-rating"><span className="detail-stars">★★★★★</span><span>4.9 · Loved by our guests</span></div>
            <p className="detail-description">{item.description} Prepared fresh to order with bold Korean flavours and an Indian point of view.</p>
            <strong className="detail-price">₹{item.price}</strong>
            <button type="button" className="btn btn-outline-danger detail-cart-button" onClick={() => dispatch(addToCart(cartProduct))}><i className="bi bi-bag-plus me-2" />Add to cart</button>
            {orderPlaced ? <div className="detail-confirmation"><i className="bi bi-check-circle-fill" /><div><strong>Order request received</strong><p className="mb-0">Your {orderModeLabels[orderPlaced.mode].toLowerCase()} order for {item.name} is being prepared.</p></div></div> : <OrderOptions onPlaceOrder={handleOrder} buttonLabel={`Order ${item.name}`} />}
          </div>
        </div>
      </div>
    </main>
  )
}
