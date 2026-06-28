import React from 'react';
import { Link, useNavigate } from 'react-router';
import { useAuth } from '../context/AuthContext';


const Header = () => {
    const {user, logoutContext} = useAuth();
    const navigate = useNavigate();

    const logout = () => {        
        logoutContext();
        navigate('/login');
    }
    
  return (
        <nav>
            <div><h2 className="brand"><Link to='/'><span className="c">C</span><span className="g">G</span><span className="s">S</span> React</Link></h2></div>
            <button id="nav-btn" className="nav-btn">X</button>           
            <ul id="nav-items">
                <li><Link to='/products'>Products</Link></li>                
                <li><Link to='/add-to-cart'>🛒</Link></li>               
                {!user ? <li><Link to='/login'>Login</Link></li> : <li>{user.name}</li>}
                {user && <li><button onClick={logout}>Logout</button></li>}
            </ul>            
        </nav>
  )
}

export default Header