import React from 'react';
import { Link } from 'react-router';


const Header = () => {
  return (
        <nav>
            <div><h2 className="brand"><Link to='/'><span className="c">C</span><span className="g">G</span><span className="s">S</span> React</Link></h2></div>
            <button id="nav-btn" className="nav-btn">X</button>           
            <ul id="nav-items">
                <li><Link to='/products'>Products</Link></li>
                <li><Link to='/about'>About</Link></li>
                <li><Link to='/add-to-cart'>🛒</Link></li>
            </ul>            
        </nav>
  )
}

export default Header