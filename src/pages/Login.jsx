import React, { useState } from 'react'
import { useNavigate } from 'react-router'
import { login } from '../services/utils/authService'
import { useAuth } from '../context/AuthContext';

const Login = () => {
    const [input, setInput] = useState({email: '', password: ''});
    const navigate = useNavigate()
    const {loginContext} = useAuth();

    const handleLogin = async (e) => {
        e.preventDefault();
        const data = await login(input);
        const token = data.data.token;
        const user = data.data.user;
        
        if(token){
            loginContext(token, user);            
            navigate('/');
        }        
    }

    const handleChange = (e) => {
        const {name, value} = e.target;
        setInput((prevInput)=> {
            return {
                ...prevInput, [name] : value
            }
        })
    }

  return (
    <div className="login-page-container">
        <div className="login-card">
            <div className="login-card-header">
                <h2>Welcome Back</h2>
                <p>Sign in to manage your premium store account</p>
            </div>
            <form onSubmit={handleLogin} className="login-form">
                <div className="form-group">
                    <label htmlFor="email">Email Address</label>
                    <input 
                        type="text" 
                        id="email"
                        name="email" 
                        placeholder="Enter email address"
                        onChange={handleChange} 
                        value={input.email} 
                        required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="password">Password</label>
                    <input 
                        type="password" 
                        id="password"
                        name="password" 
                        placeholder="Enter password"
                        onChange={handleChange} 
                        value={input.password} 
                        required
                    />
                </div>
                <button type="submit" className="login-submit-btn">
                    <span>Sign In</span>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="btn-arrow-icon"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                </button>
            </form>
        </div>
    </div>
  )
}

export default Login