import { useState } from 'react'
import './App.css'
import Footer from './components/Footer'
import {BrowserRouter , Routes ,Route} from "react-router-dom"
import Navbar from './components/Navbar'
import Contact from './pages/Contact'
import Customer from './pages/Customer'
import Reservation from './pages/Reservation'
import Herosection from './pages/Herosection'
import Props from './props/Props'
import MyState from './hooks/MyState'
import Map from './map/Map'
import Fetch from './map/Fetch'
import Products from './map/Products'
import Menu from './pages/Menu'
import DetailPage from './map/DetailPage'
import Cart from './pages/Cart'
import About from './pages/About'
import Profile from './pages/Profile'




function App() {
 
  return (
    <>

    <BrowserRouter>
     <Navbar/>
       
       <Routes>
        <Route path="/" element={ <Herosection/> } />
        <Route path="/menu" element={ <Menu/> } />

        <Route path="/customer" element={ <Customer/>} />
        <Route path="/reserve" element={  <Reservation/>} />
        <Route path="/reservation" element={  <Reservation/>} />
        <Route path="/contact" element={  <Contact/>} />
        <Route path="/about" element={  <About/>} />

        {/* <Route path="/props" element={  <Props/>} /> */}
        <Route path="/state" element={  <MyState/>} />
        <Route path="/map" element={  <Map/>} />
        <Route path="/fetch" element={  <Fetch/>} />
        <Route path="/products" element={  <Products/>} />
        <Route path="/detail/:id" element={  <DetailPage/>} />
        <Route path="/cart" element={  <Cart/>} />
        <Route path="/profile" element={  <Profile/>} />
       </Routes>

      <Footer/>

    </BrowserRouter>
   
   

   
   
   
   
    </>


  )
}

export default App
