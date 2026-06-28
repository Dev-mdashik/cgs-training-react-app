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
    <>
        <div className="login">
            <form onSubmit={handleLogin}>
                <label htmlFor="">Email</label>
                <input type="text" name="email" onChange={handleChange} value={input.email} />
                <label htmlFor="">Password</label>
                <input type="password" name="password" onChange={handleChange} value={input.password} />
                <button>Submit</button>
            </form>
        </div>
    </>
  )
}

export default Login