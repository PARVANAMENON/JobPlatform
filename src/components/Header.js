import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './Header.css';

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <Link to="/" className="logo">
            <i className="fas fa-hammer"></i>
            <span>JobLink</span>
          </Link>
          
          <nav className="nav">
            {user ? (
              <>
                <Link to={user.type === 'employer' ? '/employer/dashboard' : '/employee/dashboard'}>
                  Dashboard
                </Link>
                {user.type === 'employer' ? (
                  <>
                    <Link to="/employer/post-job">Post Job</Link>
                    <Link to="/employer/employees">Find Workers</Link>
                  </>
                ) : (
                  <>
                    <Link to="/jobs">Browse Jobs</Link>
                    <Link to="/employee/skills">My Skills</Link>
                  </>
                )}
                <button onClick={handleLogout} className="btn btn-secondary">
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/jobs">Browse Jobs</Link>
                <Link to="/login" className="btn btn-primary">
                  Login
                </Link>
              </>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
