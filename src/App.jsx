import React, { useState } from 'react'
import {BrowserRouter, Route, Routes} from 'react-router'
import { Link } from 'react-router'
import './App.css'
import Home from './pages/Home';
import Products from './pages/Products';
import Header from './layouts/Header';
import Footer from './layouts/Footer';
import ProductForm from './pages/ProductForm';
import Login from './pages/Login';
import Unauthorized from './pages/Unauthorized';
import { useAuth } from './context/AuthContext';

function App() {
  const [count, setCount] = useState(0)
  const {user} = useAuth();  

  console.log('role', user?.role === 'admin')

  return (
    <>
      <BrowserRouter>               
        <Header /> 
        <section className='wrapper'>
          <Routes>          
            <Route path='login' element={<Login />} />                                                    
            <Route index path='/' element={<Home />} />                          
            <Route path='products' element={<Home />} />
            {/* Admin Access Only */}
            <Route path='/add-product' element={user?.role === 'admin' ? <ProductForm /> : <Unauthorized />} />                 
            <Route path='/edit-product/:id' element={user?.role === 'admin' ? <ProductForm /> : <Unauthorized />} />              
            
            <Route path='*' element={<h1>Not Found</h1>} />                  
          </Routes>
        </section>       
        <Footer />
      </BrowserRouter>
    </>
  )
}

export default App
