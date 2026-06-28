import React, { createContext, useContext, useState } from 'react'

const AuthContext = createContext();

export const AuthProvider = ({children}) => {
    const [user, setUser] = useState(()=> {
        return JSON.parse(localStorage.getItem('user')) || null
    });
    const [token, setToken] = useState(()=> {
        return localStorage.getItem('token') || null
    });

    const loginContext = (token, userData) => {
        setToken(token);
        setUser(userData);
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(userData));
    }

    const logoutContext = () => {
        setToken(null);
        setUser(null);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
    }

  return (
    <AuthContext.Provider value={{ user, token, loginContext, logoutContext }}>
        {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext);