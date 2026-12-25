import React from 'react'
import products from "../data/products.json"

export default function Products() {
  return (
    <div>
        {
            products.map((v)=>(
                <>
                   <h3>{v.title}</h3>
                   <img src={v.images} alt="" />
                </>
            ))
        }
    </div>
  )
}
