import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './Home.css';

const Home = () => {
  const { user } = useAuth();

  return (
    <div className="home">
      <section className="hero">
        <div className="container">
          <h1>Connect Skilled Workers with Employers</h1>
          <p>Find the perfect match for your manual work needs or showcase your skills to potential employers</p>
          {!user ? (
            <div className="hero-buttons">
              <Link to="/login" className="btn btn-primary btn-lg">
                Get Started
              </Link>
              <Link to="/jobs" className="btn btn-secondary btn-lg">
                Browse Jobs
              </Link>
            </div>
          ) : (
            <div className="hero-buttons">
              <Link 
                to={user.type === 'employer' ? '/employer/dashboard' : '/employee/dashboard'} 
                className="btn btn-primary btn-lg"
              >
                Go to Dashboard
              </Link>
            </div>
          )}
        </div>
      </section>

      <section className="features">
        <div className="container">
          <h2>Why Choose WorkConnect?</h2>
          <div className="grid grid-3">
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-users"></i>
              </div>
              <h3>For Employers</h3>
              <p>Post job requirements and find skilled manual workers who match your specific needs. Browse detailed skill profiles and connect directly.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-tools"></i>
              </div>
              <h3>For Workers</h3>
              <p>Create detailed skill profiles showcasing your expertise. Browse job postings and connect with employers looking for your specific skills.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-handshake"></i>
              </div>
              <h3>Direct Connection</h3>
              <p>Skip the middleman and connect directly with employers or workers. Build lasting professional relationships in your field.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="how-it-works">
        <div className="container">
          <h2>How It Works</h2>
          <div className="grid grid-2">
            <div className="step-card">
              <div className="step-number">1</div>
              <h3>Sign Up</h3>
              <p>Create an account as either an employer or a skilled worker. Choose the path that fits your needs.</p>
            </div>
            <div className="step-card">
              <div className="step-number">2</div>
              <h3>Create Profile</h3>
              <p>Employers post job requirements. Workers create detailed skill profiles showcasing their expertise.</p>
            </div>
            <div className="step-card">
              <div className="step-number">3</div>
              <h3>Connect</h3>
              <p>Browse profiles, find matches, and connect directly. Start building professional relationships today.</p>
            </div>
            <div className="step-card">
              <div className="step-number">4</div>
              <h3>Work Together</h3>
              <p>Collaborate on projects, build your network, and grow your business or career in the manual work industry.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
