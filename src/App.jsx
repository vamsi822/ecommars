import React from 'react'
import Header from './Components/Header'
import Footer from './Components/Footer'
import Home from './pages/Home'
import Collections from './pages/Collections'
import Product from './pages/Product'
import { Route,Routes } from 'react-router-dom'
import About from './pages/About'
import Contact from './pages/Contact'
import Login from './pages/Login'
import {ToastContainer} from 'react-toastify'
import 'react-toastify/ReactToastify.css'
import Cart from './pages/Cart'
import PlaceOrder from './pages/PlaceOrder'
import Verify from './pages/verify'

const App = () => {
  return (
    <div className='px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw]'>
      <Header />
      <ToastContainer />
      <Routes>
        <Route path='/' element={<Home />}/>
        <Route path='/collections' element={<Collections />}/>
        <Route path='/product/:productid' element={<Product />}/>
        <Route path='/cart' element={<Cart />}/>
        <Route path='/about' element={<About />}/>
        <Route path='/contact' element={<Contact />}/>
        <Route path='/login' element={<Login />} />
        <Route path='/place-order' element={<PlaceOrder />} />
        <Route path='/verify' element={<Verify />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App