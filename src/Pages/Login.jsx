import React, { useState } from "react";
import './css/Login.css'
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    
    try {
      const response = await fetch('https://travel-planner-server-jkeo.onrender.com/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      const data = await response.json();
      
      if (response.ok && data.token) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        alert('Login successful!');
        navigate('/home');
      } else {
        alert('Login failed: ' + data.message);
      }
    } catch (error) {
      alert('Error: ' + error.message);
    }
  };

  return (
    <div className="cont">
    <div className="login-conti">
      <h3>Login</h3>
      <form onSubmit={handleLogin}>
        <input 
          type="email" 
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder=" Email:" 
          required
        />
        <input 
          type="password" 
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder=" Password:"
          required
        />
        <button type="submit" className="l-but">Login</button>
      </form>
    </div>
     <div className="l-img">
      <img src="https://img.freepik.com/premium-vector/time-travel-concept-flat-design_43029-47.jpg?semt=ais_hybrid&w=740&q=80" className="img"></img>
    </div>
    </div>
  );
};

export default Login;
