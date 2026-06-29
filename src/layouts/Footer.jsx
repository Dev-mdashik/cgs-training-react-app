import React from 'react'
import { Link } from 'react-router'

const Footer = () => {
  return (
    <footer className="footer">
        <div className="footer-content">
            <p>Copyright 2026 <Link to='/'><span>CGS Store</span></Link> All Rights Reserved</p>
        </div>
    </footer>
  )
}

export default Footer