import React from 'react'
import Banner from '../assets/images/banner-4.png'
import Products from './Products';

const Home = () => {
  return (
    <div className="home-page">
      <div className="hero-section">
        <img src={'https://t3.ftcdn.net/jpg/06/32/90/44/360_F_632904407_iPLi90WdjZ0oKAeRiL98gEIeHIUtzWae.jpg'} alt="Banner" className="banner" />
        <div className="hero-overlay">
          <span className="hero-badge">Premium Experience</span>
          <h1 className="hero-title">Elevate Your Everyday Style</h1>
          <p className="hero-subtitle">Discover a curated collection of premium products built for comfort and style.</p>
        </div>
      </div>
      <main className="main-content">
        <Products />
      </main>
    </div>
  )
}

export default Home

