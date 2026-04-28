import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar'
import { Route, Routes } from 'react-router'
import Home from './components/Home'
import Footer from './components/Footer'
import Shop from './components/Shop'
import SingleProductPage from './components/SingleProductPage'
import Cart from './components/Cart'
import Login from './components/Login'
import ScrollToTop from './components/ScrollToTop'
import ProtectedRoute from './components/ProtectedRoute'
import Profile from './components/Profile'


function App() {

  return (
    <>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route exact path='/' element={<Home />} />;
        <Route exact path='/aboutUs' element={<h1 className='h-100vh text-center'>About Us</h1>} />;
        <Route exact path='/shop' element={<Shop />} />;
        <Route exact path='/shop/:id' element={<SingleProductPage />} />;
        <Route
          path="/cart"
          element={
            <ProtectedRoute>
              <Cart />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
        <Route exact path='/blog' element={<h1 className='h-100vh text-center'>Blog page</h1>} />;
        <Route exact path='/login' element={<Login />} />;
      </Routes>

      <Footer />
    </>
  )
}

export default App
