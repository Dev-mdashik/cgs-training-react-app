import React, { useState } from 'react'
import Banner from '../assets/images/banner-4.jpg'
import Products from './Products';
import { Link } from 'react-router';


const Home = () => {   
  return (
    <div className="home-page">                       
        <div className="hero-section">                            
            <img src={Banner} alt="Banner" className="banner" />
        </div>
        <main>  
            <Products />                                            
        </main>        
         <footer>
            Copyright 2026 <Link to='/'><span>CGS React</span></Link> All Rights Reserved
         </footer>
    </div>
  )
}

export default Home

