
import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-logo">EdTechApp</div>
      <ul className="navbar-links">
        {user ? (
          <>
            {user.role === 'student' && (
              <>
                <li><Link to="/courses">Courses</Link></li>
                <li><Link to="/dashboard">My Dashboard</Link></li>
              </>
            )}
            {user.role === 'instructor' && (
              <>
                <li><Link to="/courses">Courses</Link></li>
                <li><Link to="/admin/create-course">Instructor Panel</Link></li>
              </>
            )}
            <li><button onClick={handleLogout}>Logout</button></li>
          </>
        ) : (
          <>
            <li><Link to="/register">Register</Link></li>
            <li><Link to="/login">Login</Link></li>
          </>
        )}
      </ul>
    </nav>
  );
};

export default Navbar;
