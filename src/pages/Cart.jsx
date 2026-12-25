import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { clearCart, decreaseQuantity, increaseQuantity, removeFromCart } from '../redux/slice'
import OrderOptions from '../components/OrderOptions'

const orderModeLabels = { 'dine-in': 'Dine-in', takeaway: 'Parcel / Takeaway', delivery: 'Delivery' }

export default function Cart() {

  const dispatch = useDispatch()
  const items = useSelector((state) => state.cart.items)
  const [orderPlaced, setOrderPlaced] = useState(null)
  const total = items.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0)

  function handleOrder(orderDetails) {
    setOrderPlaced(orderDetails)
    dispatch(clearCart())
  }

  if (orderPlaced) {
    return <main className="container py-5 cart-page">
      <div className="cart-empty text-center py-5">
        <i className="bi bi-check-circle-fill display-4 text-success" />
        <h1 className="mt-3">Order placed successfully</h1>
        <p className="text-secondary">
          Your {orderModeLabels[orderPlaced.mode].toLowerCase()} order has been received. We will take care of the rest.</p>
        <Link className="btn btn-danger" to="/menu">Continue browsing</Link></div></main>
  }

  return (
    <main className="container py-5 cart-page">
      
      <div className="d-flex justify-content-between align-items-center mb-4">
        
        <div>
          <p className="text-danger text-uppercase fw-semibold mb-1">Your order</p>
          <h1 className="mb-0">Your cart</h1>
        </div>
        
        { 
        
        items.length > 0 && 
        <button className="btn btn-outline-secondary" onClick={() => dispatch(clearCart())}>Clear cart
        </button>

        }

      </div>

      {
      items.length === 0 ? 
      
      <div className="cart-empty text-center py-5">
        <i className="bi bi-basket3 display-4 text-danger" />
        <h2 className="mt-3">Your cart is empty</h2>
        <p className="text-secondary">Add something delicious from our menu.</p>
        <Link className="btn btn-danger" to="/menu">Browse menu</Link>
      </div> : 
        
        <div className="row g-4">
          <div className="col-lg-8">
            {
              items.map((item) => 
              
              <div className="cart-item d-flex align-items-center gap-3 border-bottom py-3" key={item.id}>
              <img src={item.images} alt={item.title} />
              <div className="flex-grow-1">
                <h5 className="mb-1">{item.title}</h5>
                <span className="text-danger">₹{item.price}</span>
              </div>
              
              <div className="quantity-control d-flex align-items-center gap-2">
                
                <button aria-label={`Decrease ${item.title}`} onClick={() => dispatch(decreaseQuantity(item.id))}>-</button>
                
                  <span>{item.quantity}</span>
                
                <button aria-label={`Increase ${item.title}`} onClick={() => dispatch(increaseQuantity(item.id))}>+</button>
                
                </div>
                
                <strong>₹{Number(item.price) * item.quantity}</strong>
                
                <button className="btn btn-link text-danger" aria-label={`Remove ${item.title}`} onClick={() => dispatch(removeFromCart(item.id))}>
                  <i className="bi bi-trash" />
                </button>
                </div>)}
                </div>
                
                <div className="col-lg-4">

                  <div className="cart-summary p-4 shadow-sm">

                    <h4>Order summary</h4>

                    <div className="d-flex justify-content-between mt-4 mb-2">
                      <span>Subtotal</span><strong>₹{total}</strong>
                    </div>
                    
                    <div className="d-flex justify-content-between text-secondary mb-4">
                      <span>Delivery</span><span>Calculated at checkout</span>
                    </div>
                    
                    <div className="d-flex justify-content-between border-top pt-3 fs-5">
                      <strong>Total</strong><strong className="text-danger">₹{total}</strong>
                    </div>
                    
                    <OrderOptions onPlaceOrder={handleOrder} buttonLabel="Place this order" />
                    
                  </div>
                </div>
              </div>
              }
    </main>
  )
}
