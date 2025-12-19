import React, { useState, useEffect } from 'react'
import  './css/Header.css'
import {Link} from 'react-router-dom'
const Header = () => {
  const [showDropdown, setShowDropdown] = useState(false);
  const [user, setUser] = useState({ username: 'User', email: 'user@example.com' });

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      const parsedUser = JSON.parse(userData);
      // If no username, extract from email
      if (!parsedUser.username && parsedUser.email) {
        parsedUser.username = parsedUser.email.split('@')[0];
      }
      setUser(parsedUser);
    }
  }, []);
  return (
    <div className='cont' >
      <div className='head-cont'>
        <div className="logo">
            <img className="logo-img" src="data:image/png;base64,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"></img>
        <h3>Trip Hive</h3>
        </div>
       
        <ul className='head-items'>
          <Link to='/home'>  <li className='h'>Home</li>
          </Link>
           
            <Link to='/create'><li className='c'>Create New</li></Link>
            <Link to='/trips'><li className='v'>All Trips</li></Link>
            <Link to='/'><li className='l'>Logout</li></Link>
        </ul>
        
        <div className='user-profile' onClick={() => setShowDropdown(!showDropdown)}>
          <div className='profile-avatar'>{user.username?.charAt(0).toUpperCase() || 'U'}</div>
          <span className='profile-name'>{user.username || 'User'}</span>
          {showDropdown && (
            <div className='profile-dropdown'>
              <div className='dropdown-item'>
                <strong>Username:</strong> {user.username || 'N/A'}
              </div>
              <div className='dropdown-item'>
                <strong>Email:</strong> {user.email || 'N/A'}
              </div>
              <div className='dropdown-item'>
                <strong>Member since:</strong> {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}
              </div>
            </div>
          )}
        </div>
        </div>
    </div>
  )
}

export default Header