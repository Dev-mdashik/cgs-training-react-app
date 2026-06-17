import React, { useState } from 'react'
import {BrowserRouter, Route, Routes} from 'react-router'
import { Link } from 'react-router'
import './App.css'
import Home from './pages/Home';
import Products from './pages/Products';
import Header from './layouts/Header';
import Footer from './layouts/Footer';
import ProductForm from './pages/ProductForm';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>               
        <Header /> 
        <section className='wrapper'>
          <Routes>          
            <Route index path='/' element={<Home />} />                          
            <Route path='products' element={<Home />} />                                                    
            <Route path='add-product' element={<ProductForm />} />                 
            <Route path='edit-product/:id' element={<ProductForm />} />                 
            {/* <Route path='products' element={<Home />} >                                                    
              <Route path='add-product' element={<ProductForm />} />    
            </Route>   */}
            <Route path='*' element={<h1>Not Found</h1>} />
          </Routes>
        </section>       
        <Footer />
      </BrowserRouter>
    </>
  )
}

export default App
