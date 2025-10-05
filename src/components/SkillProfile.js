import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './SkillProfile.css';

const SkillProfile = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    skill: '',
    experience: '',
    level: 'beginner',
    description: '',
    hourlyRate: '',
    availability: 'full-time',
    location: '',
    certifications: [],
    tools: []
  });
  const [newCertification, setNewCertification] = useState('');
  const [newTool, setNewTool] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleAddCertification = (e) => {
    e.preventDefault();
    if (newCertification.trim() && !formData.certifications.includes(newCertification.trim())) {
      setFormData({
        ...formData,
        certifications: [...formData.certifications, newCertification.trim()]
      });
      setNewCertification('');
    }
  };

  const handleRemoveCertification = (certToRemove) => {
    setFormData({
      ...formData,
      certifications: formData.certifications.filter(cert => cert !== certToRemove)
    });
  };

  const handleAddTool = (e) => {
    e.preventDefault();
    if (newTool.trim() && !formData.tools.includes(newTool.trim())) {
      setFormData({
        ...formData,
        tools: [...formData.tools, newTool.trim()]
      });
      setNewTool('');
    }
  };

  const handleRemoveTool = (toolToRemove) => {
    setFormData({
      ...formData,
      tools: formData.tools.filter(tool => tool !== toolToRemove)
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      console.log('Skill profile created:', formData);
      setSuccess(true);
      
      // Reset form
      setFormData({
        skill: '',
        experience: '',
        level: 'beginner',
        description: '',
        hourlyRate: '',
        availability: 'full-time',
        location: '',
        certifications: [],
        tools: []
      });
      
      // Redirect after success
      setTimeout(() => {
        navigate('/employee/dashboard');
      }, 2000);
    } catch (error) {
      console.error('Error creating skill profile:', error);
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="skill-profile-container">
        <div className="success-message">
          <i className="fas fa-check-circle"></i>
          <h2>Skill Profile Created Successfully!</h2>
          <p>Your skill profile has been created and is now visible to employers.</p>
          <button 
            onClick={() => navigate('/employee/dashboard')}
            className="btn btn-primary"
          >
            Go to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="skill-profile-container">
      <div className="container">
        <div className="skill-profile-header">
          <h1>Add Your Skills</h1>
          <p>Showcase your expertise to potential employers</p>
        </div>

        <div className="skill-profile-form-container">
          <form onSubmit={handleSubmit} className="skill-profile-form">
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Skill/Service *</label>
                <input
                  type="text"
                  name="skill"
                  value={formData.skill}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="e.g., Construction, Plumbing, Electrical Work"
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Experience Level *</label>
                <select
                  name="level"
                  value={formData.level}
                  onChange={handleChange}
                  className="form-select"
                  required
                >
                  <option value="beginner">Beginner (0-1 years)</option>
                  <option value="intermediate">Intermediate (1-3 years)</option>
                  <option value="advanced">Advanced (3-5 years)</option>
                  <option value="expert">Expert (5+ years)</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Years of Experience *</label>
                <input
                  type="text"
                  name="experience"
                  value={formData.experience}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="e.g., 3 years, 5+ years"
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Hourly Rate</label>
                <input
                  type="text"
                  name="hourlyRate"
                  value={formData.hourlyRate}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="e.g., $25/hour, $30-40/hour"
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Description *</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                className="form-textarea"
                placeholder="Describe your experience, what you can do, and what makes you unique in this skill area..."
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Availability *</label>
                <select
                  name="availability"
                  value={formData.availability}
                  onChange={handleChange}
                  className="form-select"
                  required
                >
                  <option value="full-time">Full-time</option>
                  <option value="part-time">Part-time</option>
                  <option value="weekends">Weekends Only</option>
                  <option value="evenings">Evenings Only</option>
                  <option value="flexible">Flexible</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Location</label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="e.g., New York, NY"
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Certifications & Licenses</label>
              <div className="certifications-input-container">
                <div className="certifications-input">
                  <input
                    type="text"
                    value={newCertification}
                    onChange={(e) => setNewCertification(e.target.value)}
                    className="form-input"
                    placeholder="Add a certification or license..."
                    onKeyPress={(e) => e.key === 'Enter' && handleAddCertification(e)}
                  />
                  <button
                    type="button"
                    onClick={handleAddCertification}
                    className="btn btn-secondary"
                  >
                    Add
                  </button>
                </div>
                {formData.certifications.length > 0 && (
                  <div className="certifications-list">
                    {formData.certifications.map((cert, index) => (
                      <span key={index} className="certification-tag">
                        {cert}
                        <button
                          type="button"
                          onClick={() => handleRemoveCertification(cert)}
                          className="certification-remove"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Tools & Equipment</label>
              <div className="tools-input-container">
                <div className="tools-input">
                  <input
                    type="text"
                    value={newTool}
                    onChange={(e) => setNewTool(e.target.value)}
                    className="form-input"
                    placeholder="Add a tool or equipment you use..."
                    onKeyPress={(e) => e.key === 'Enter' && handleAddTool(e)}
                  />
                  <button
                    type="button"
                    onClick={handleAddTool}
                    className="btn btn-secondary"
                  >
                    Add
                  </button>
                </div>
                {formData.tools.length > 0 && (
                  <div className="tools-list">
                    {formData.tools.map((tool, index) => (
                      <span key={index} className="tool-tag">
                        {tool}
                        <button
                          type="button"
                          onClick={() => handleRemoveTool(tool)}
                          className="tool-remove"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="form-actions">
              <button
                type="button"
                onClick={() => navigate('/employee/dashboard')}
                className="btn btn-secondary"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={loading}
              >
                {loading ? 'Creating Profile...' : 'Create Skill Profile'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SkillProfile;
