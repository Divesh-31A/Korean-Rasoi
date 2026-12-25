import React from 'react'
import Cards from '../components/Cards'

export default function Props() {
  return (
    <div className='d-flex'>
        <Cards  title="demo1" price={100} >
        </Cards>
        <Cards  title="demo2" price={200} />
        <Cards  title="demo3" price={300} >
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugit, corporis!</p>
        </Cards>
        <Cards  title="demo4" price={400} />
    </div>
  )
}
