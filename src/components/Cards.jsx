import React from 'react'
import products from '../data/products.json'
import { addToCart } from "../redux/slice";
import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";

export default function Cards({ title, price, children }) {

  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();
  const [message, setMessage] = useState('');

  const handleAddToCart = (product) => {
    const alreadyInCart = cartItems.some((item) => item.id === product.id);
    if (alreadyInCart) {
      setMessage("Product is already in cart");
      window.setTimeout(() => setMessage(''), 2200);
      return;
    }
    dispatch(addToCart(product));
    setMessage("Added to cart");
    window.setTimeout(() => setMessage(''), 2200);
  };

  return (
    <>
    <div className="container position-relative">
      {message && <div className="cart-toast" role="status">{message}</div>}

      <div class="row g-4">
        
            {
              products.map((v) => {
                return (
                  <>
                  <div className=" col-md-6 col-lg-4">
                    <div className="card border-0 shadow h-100">
                      <img src={v.images} className="card-img-top" alt="Ramen" />

                    <div className="card-body">

                      <h5 className="card-title">{v.title}</h5>
                      <p className="card-text text-secondary"> {v.discription} </p>

                      <div className="d-flex justify-content-between align-items-center">
                        <h5 className="text-danger mb-0">₹{v.price}</h5>
                        <button className="btn btn-outline-danger" onClick={() => handleAddToCart(v)}>
                          Order
                        </button>
                      </div>
                    </div>


                    </div>

                  </div>

                    
                  </>
                )
              })
            }



         

      </div>
    </div>
      





    </>

  )
}
