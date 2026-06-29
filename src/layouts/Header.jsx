import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { useAuth } from '../context/AuthContext';
import { useDispatch } from 'react-redux';

const Header = () => {
    const { user, logoutContext } = useAuth();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const logout = () => {
        logoutContext();
        navigate('/login');
    }

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <h2 className="brand">
                    <Link to='/'>
                        <span className="brand-logo">
                            <span className="c">C</span>
                            <span className="g">G</span>
                            <span className="s">S</span>
                        </span>
                        <span className="brand-text">Store</span>
                    </Link>
                </h2>

                {user && (
                    <>
                        <button
                            id="nav-btn"
                            className={`nav-btn ${isMenuOpen ? 'active' : ''}`}
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            aria-label="Toggle Navigation"
                        >
                            {isMenuOpen ? (
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="nav-icon"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                            ) : (
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="nav-icon"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
                            )}
                        </button>

                        <div className="search">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="search-icon-svg"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                            <input type="text" placeholder='Search products...' name='search' onChange={(e) => dispatch({ type: 'products/searchProducts', payload: e.target.value })} />
                        </div>
                    </>
                )}

                <ul id="nav-items" className={`nav-items ${isMenuOpen ? 'active' : ''}`}>
                    {user && (
                        <>
                            <li><Link to='/products' onClick={() => setIsMenuOpen(false)}>Products</Link></li>
                            <li>
                                <Link to='/add-to-cart' className="cart-link" onClick={() => setIsMenuOpen(false)}>
                                    <span className="cart-icon-wrap">
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="cart-icon"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
                                    </span>
                                </Link>
                            </li>
                        </>
                    )}
                    {!user ? (
                        <li><Link to='/login' className="login-link-btn" onClick={() => setIsMenuOpen(false)}>Login</Link></li>
                    ) : (
                        <li className="user-profile">
                            <span className="user-avatar">{user.name ? user.name[0].toUpperCase() : 'U'}</span>
                            <span className="user-name">{user.name}</span>
                        </li>
                    )}
                    {user && (
                        <li>
                            <button onClick={() => { logout(); setIsMenuOpen(false); }} className="logout-btn">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="logout-icon"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
                                <span>Logout</span>
                            </button>
                        </li>
                    )}
                </ul>
            </div>
        </nav>
    )
}

export default Header