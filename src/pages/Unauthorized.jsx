import React from 'react'
import { Link } from 'react-router'

const Unauthorized = () => {
  return (
    <div className="error-page-container">
        <div className="error-card">
            <div className="error-icon-wrapper">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="shield-alert-icon"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
            </div>
            <h1 className="error-code">403</h1>
            <h2 className="error-title">Access Denied</h2>
            <p className="error-message">You do not have the required administrator privileges to view this page.</p>
            <Link to="/" className="error-home-btn">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="btn-home-icon"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
                <span>Back to Homepage</span>
            </Link>
        </div>
    </div>
  )
}

export default Unauthorized