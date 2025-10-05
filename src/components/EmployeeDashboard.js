import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './Dashboard.css';

const EmployeeDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    appliedJobs: 0,
    profileViews: 0,
    skillsPosted: 0
  });

  const [recentJobs] = useState([
    {
      id: 1,
      title: 'Construction Worker Needed',
      company: 'ABC Construction',
      description: 'Looking for experienced construction worker for residential project',
      location: 'New York, NY',
      salary: '$25-30/hour',
      postedDate: '2024-01-15',
      skills: ['Construction', 'Carpentry', 'Safety']
    },
    {
      id: 2,
      title: 'Plumber Required',
      company: 'XYZ Plumbing',
      description: 'Urgent plumbing work needed for commercial building',
      location: 'Los Angeles, CA',
      salary: '$35-40/hour',
      postedDate: '2024-01-14',
      skills: ['Plumbing', 'HVAC', 'Maintenance']
    },
    {
      id: 3,
      title: 'Electrician Wanted',
      company: 'Power Solutions',
      description: 'Residential electrical work, must be licensed',
      location: 'Chicago, IL',
      salary: '$30-35/hour',
      postedDate: '2024-01-13',
      skills: ['Electrical', 'Wiring', 'Installation']
    }
  ]);

  const [mySkills] = useState([
    {
      id: 1,
      skill: 'Construction',
      experience: '5 years',
      description: 'Residential and commercial construction work',
      level: 'Expert'
    },
    {
      id: 2,
      skill: 'Carpentry',
      experience: '3 years',
      description: 'Custom woodwork and furniture making',
      level: 'Advanced'
    },
    {
      id: 3,
      skill: 'Plumbing',
      experience: '2 years',
      description: 'Basic plumbing repairs and installations',
      level: 'Intermediate'
    }
  ]);

  useEffect(() => {
    // Simulate loading stats
    setStats({
      appliedJobs: 3,
      profileViews: 15,
      skillsPosted: mySkills.length
    });
  }, [mySkills]);

  return (
    <div className="dashboard">
      <div className="container">
        <div className="dashboard-header">
          <h1 className="dashboard-title">Welcome back, {user?.name}!</h1>
          <Link to="/employee/skills" className="btn btn-primary">
            <i className="fas fa-plus"></i> Add Skills
          </Link>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-number">{stats.appliedJobs}</div>
            <div className="stat-label">Jobs Applied</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{stats.profileViews}</div>
            <div className="stat-label">Profile Views</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{stats.skillsPosted}</div>
            <div className="stat-label">Skills Posted</div>
          </div>
        </div>

        <div className="grid grid-2">
          <div className="dashboard-section">
            <div className="section-header">
              <h2>Recent Job Opportunities</h2>
              <Link to="/jobs" className="btn btn-secondary btn-sm">
                View All
              </Link>
            </div>
            {recentJobs.length > 0 ? (
              <div className="job-list">
                {recentJobs.map(job => (
                  <div key={job.id} className="job-card">
                    <h3 className="job-title">{job.title}</h3>
                    <p className="job-company">{job.company}</p>
                    <p className="job-description">{job.description}</p>
                    <div className="job-meta">
                      <span><i className="fas fa-map-marker-alt"></i> {job.location}</span>
                      <span><i className="fas fa-dollar-sign"></i> {job.salary}</span>
                      <span><i className="fas fa-calendar"></i> {job.postedDate}</span>
                    </div>
                    <div className="skill-tags">
                      {job.skills.map((skill, index) => (
                        <span key={index} className="skill-tag">{skill}</span>
                      ))}
                    </div>
                    <div className="job-actions">
                      <button className="btn btn-primary btn-sm">Apply Now</button>
                      <button className="btn btn-secondary btn-sm">View Details</button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <i className="fas fa-briefcase"></i>
                <h3>No jobs available</h3>
                <p>Check back later for new job opportunities</p>
                <Link to="/jobs" className="btn btn-primary">
                  Browse All Jobs
                </Link>
              </div>
            )}
          </div>

          <div className="dashboard-section">
            <div className="section-header">
              <h2>My Skills</h2>
              <Link to="/employee/skills" className="btn btn-secondary btn-sm">
                Manage
              </Link>
            </div>
            {mySkills.length > 0 ? (
              <div className="skill-list">
                {mySkills.map(skill => (
                  <div key={skill.id} className="skill-card">
                    <h3 className="skill-title">{skill.skill}</h3>
                    <div className="skill-meta">
                      <span><i className="fas fa-clock"></i> {skill.experience}</span>
                      <span className={`skill-level skill-level-${skill.level.toLowerCase()}`}>
                        {skill.level}
                      </span>
                    </div>
                    <p className="skill-description">{skill.description}</p>
                    <div className="skill-actions">
                      <button className="btn btn-primary btn-sm">Edit</button>
                      <button className="btn btn-danger btn-sm">Remove</button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <i className="fas fa-tools"></i>
                <h3>No skills added yet</h3>
                <p>Add your skills to start getting job opportunities</p>
                <Link to="/employee/skills" className="btn btn-primary">
                  Add Your First Skill
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeDashboard;
