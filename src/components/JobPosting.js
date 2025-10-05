import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './JobPosting.css';

const JobPosting = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    location: '',
    salary: '',
    jobType: 'full-time',
    experience: 'entry',
    skills: [],
    requirements: '',
    benefits: '',
    contactEmail: user?.email || '',
    contactPhone: ''
  });
  const [newSkill, setNewSkill] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleAddSkill = (e) => {
    e.preventDefault();
    if (newSkill.trim() && !formData.skills.includes(newSkill.trim())) {
      setFormData({
        ...formData,
        skills: [...formData.skills, newSkill.trim()]
      });
      setNewSkill('');
    }
  };

  const handleRemoveSkill = (skillToRemove) => {
    setFormData({
      ...formData,
      skills: formData.skills.filter(skill => skill !== skillToRemove)
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      console.log('Job posted:', formData);
      setSuccess(true);
      
      // Reset form
      setFormData({
        title: '',
        description: '',
        location: '',
        salary: '',
        jobType: 'full-time',
        experience: 'entry',
        skills: [],
        requirements: '',
        benefits: '',
        contactEmail: user?.email || '',
        contactPhone: ''
      });
      
      // Redirect after success
      setTimeout(() => {
        navigate('/employer/dashboard');
      }, 2000);
    } catch (error) {
      console.error('Error posting job:', error);
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="job-posting-container">
        <div className="success-message">
          <i className="fas fa-check-circle"></i>
          <h2>Job Posted Successfully!</h2>
          <p>Your job posting has been created and is now visible to skilled workers.</p>
          <button 
            onClick={() => navigate('/employer/dashboard')}
            className="btn btn-primary"
          >
            Go to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="job-posting-container">
      <div className="container">
        <div className="job-posting-header">
          <h1>Post a New Job</h1>
          <p>Find skilled workers by posting your job requirements</p>
        </div>

        <div className="job-posting-form-container">
          <form onSubmit={handleSubmit} className="job-posting-form">
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Job Title *</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="e.g., Construction Worker, Plumber, Electrician"
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Location *</label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="e.g., New York, NY"
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Salary Range *</label>
                <input
                  type="text"
                  name="salary"
                  value={formData.salary}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="e.g., $20-25/hour or $40,000-50,000/year"
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Job Type *</label>
                <select
                  name="jobType"
                  value={formData.jobType}
                  onChange={handleChange}
                  className="form-select"
                  required
                >
                  <option value="full-time">Full-time</option>
                  <option value="part-time">Part-time</option>
                  <option value="contract">Contract</option>
                  <option value="temporary">Temporary</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Job Description *</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                className="form-textarea"
                placeholder="Describe the job responsibilities, work environment, and what the worker will be doing..."
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Required Skills</label>
              <div className="skills-input-container">
                <div className="skills-input">
                  <input
                    type="text"
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    className="form-input"
                    placeholder="Add a required skill..."
                    onKeyPress={(e) => e.key === 'Enter' && handleAddSkill(e)}
                  />
                  <button
                    type="button"
                    onClick={handleAddSkill}
                    className="btn btn-secondary"
                  >
                    Add
                  </button>
                </div>
                {formData.skills.length > 0 && (
                  <div className="skills-list">
                    {formData.skills.map((skill, index) => (
                      <span key={index} className="skill-tag">
                        {skill}
                        <button
                          type="button"
                          onClick={() => handleRemoveSkill(skill)}
                          className="skill-remove"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Experience Level *</label>
                <select
                  name="experience"
                  value={formData.experience}
                  onChange={handleChange}
                  className="form-select"
                  required
                >
                  <option value="entry">Entry Level (0-2 years)</option>
                  <option value="mid">Mid Level (2-5 years)</option>
                  <option value="senior">Senior Level (5+ years)</option>
                  <option value="any">Any Level</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Contact Phone</label>
                <input
                  type="tel"
                  name="contactPhone"
                  value={formData.contactPhone}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="(555) 123-4567"
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Additional Requirements</label>
              <textarea
                name="requirements"
                value={formData.requirements}
                onChange={handleChange}
                className="form-textarea"
                placeholder="Any specific requirements like licenses, certifications, tools, etc."
              />
            </div>

            <div className="form-group">
              <label className="form-label">Benefits & Perks</label>
              <textarea
                name="benefits"
                value={formData.benefits}
                onChange={handleChange}
                className="form-textarea"
                placeholder="List any benefits, perks, or additional information about the position..."
              />
            </div>

            <div className="form-actions">
              <button
                type="button"
                onClick={() => navigate('/employer/dashboard')}
                className="btn btn-secondary"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={loading}
              >
                {loading ? 'Posting Job...' : 'Post Job'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default JobPosting;
