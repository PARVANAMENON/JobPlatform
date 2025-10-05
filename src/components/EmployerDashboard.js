import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './Dashboard.css';

const EmployerDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    postedJobs: 0,
    totalApplications: 0,
    activeWorkers: 0
  });

  const [recentJobs] = useState([
    {
      id: 1,
      title: 'Construction Worker Needed',
      description: 'Looking for experienced construction worker for residential project',
      location: 'New York, NY',
      salary: '$25-30/hour',
      postedDate: '2024-01-15',
      applications: 5
    },
    {
      id: 2,
      title: 'Plumber Required',
      description: 'Urgent plumbing work needed for commercial building',
      location: 'Los Angeles, CA',
      salary: '$35-40/hour',
      postedDate: '2024-01-14',
      applications: 3
    }
  ]);

  const [recentWorkers] = useState([
    {
      id: 1,
      name: 'John Smith',
      skills: ['Construction', 'Carpentry', 'Plumbing'],
      experience: '5 years',
      location: 'New York, NY',
      rating: 4.8
    },
    {
      id: 2,
      name: 'Maria Garcia',
      skills: ['Electrical Work', 'HVAC', 'Maintenance'],
      experience: '7 years',
      location: 'Los Angeles, CA',
      rating: 4.9
    }
  ]);

  useEffect(() => {
    // Simulate loading stats
    setStats({
      postedJobs: recentJobs.length,
      totalApplications: recentJobs.reduce((sum, job) => sum + job.applications, 0),
      activeWorkers: recentWorkers.length
    });
  }, [recentJobs, recentWorkers]);

  return (
    <div className="dashboard">
      <div className="container">
        <div className="dashboard-header">
          <h1 className="dashboard-title">Welcome back, {user?.name}!</h1>
          <Link to="/employer/post-job" className="btn btn-primary">
            <i className="fas fa-plus"></i> Post New Job
          </Link>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-number">{stats.postedJobs}</div>
            <div className="stat-label">Posted Jobs</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{stats.totalApplications}</div>
            <div className="stat-label">Total Applications</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{stats.activeWorkers}</div>
            <div className="stat-label">Active Workers</div>
          </div>
        </div>

        <div className="grid grid-2">
          <div className="dashboard-section">
            <div className="section-header">
              <h2>Recent Job Postings</h2>
              <Link to="/employer/post-job" className="btn btn-secondary btn-sm">
                View All
              </Link>
            </div>
            {recentJobs.length > 0 ? (
              <div className="job-list">
                {recentJobs.map(job => (
                  <div key={job.id} className="job-card">
                    <h3 className="job-title">{job.title}</h3>
                    <p className="job-description">{job.description}</p>
                    <div className="job-meta">
                      <span><i className="fas fa-map-marker-alt"></i> {job.location}</span>
                      <span><i className="fas fa-dollar-sign"></i> {job.salary}</span>
                      <span><i className="fas fa-calendar"></i> {job.postedDate}</span>
                      <span><i className="fas fa-users"></i> {job.applications} applications</span>
                    </div>
                    <div className="job-actions">
                      <button className="btn btn-primary btn-sm">View Details</button>
                      <button className="btn btn-secondary btn-sm">Edit</button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <i className="fas fa-briefcase"></i>
                <h3>No jobs posted yet</h3>
                <p>Start by posting your first job to find skilled workers</p>
                <Link to="/employer/post-job" className="btn btn-primary">
                  Post Your First Job
                </Link>
              </div>
            )}
          </div>

          <div className="dashboard-section">
            <div className="section-header">
              <h2>Recent Worker Profiles</h2>
              <Link to="/employer/employees" className="btn btn-secondary btn-sm">
                View All
              </Link>
            </div>
            {recentWorkers.length > 0 ? (
              <div className="worker-list">
                {recentWorkers.map(worker => (
                  <div key={worker.id} className="skill-card">
                    <h3 className="skill-title">{worker.name}</h3>
                    <div className="skill-meta">
                      <span><i className="fas fa-star"></i> {worker.rating}/5</span>
                      <span><i className="fas fa-clock"></i> {worker.experience}</span>
                      <span><i className="fas fa-map-marker-alt"></i> {worker.location}</span>
                    </div>
                    <div className="skill-tags">
                      {worker.skills.map((skill, index) => (
                        <span key={index} className="skill-tag">{skill}</span>
                      ))}
                    </div>
                    <div className="skill-actions">
                      <button className="btn btn-primary btn-sm">View Profile</button>
                      <button className="btn btn-success btn-sm">Contact</button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <i className="fas fa-user-tie"></i>
                <h3>No workers found</h3>
                <p>Browse worker profiles to find skilled professionals</p>
                <Link to="/employer/employees" className="btn btn-primary">
                  Browse Workers
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployerDashboard;
