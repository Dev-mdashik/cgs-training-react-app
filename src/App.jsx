import React, { useState } from 'react'
import {BrowserRouter, Route, Routes} from 'react-router'
import { Link } from 'react-router'
import Home from './components/Home';
import Products from './components/Products';
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>       
         <nav>
            <div><h2 className="brand"><Link to='/'><span className="c">C</span><span className="g">G</span><span className="s">S</span> React</Link></h2></div>
            <button id="nav-btn" className="nav-btn">X</button>           
                <ul id="nav-items">
                    <li><Link to='/products'>Products</Link></li>
                    <li><Link to='/about'>About</Link></li>
                    <li><Link to='/add-to-cart'>🛒</Link></li>
                </ul>            
        </nav>
        <Routes>          
          <Route index path='/' element={<Home />} />                          
          <Route index path='/products' element={<Products />} />                          
          {/* <Route path='carts' element={<Carts />} />      */}
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
