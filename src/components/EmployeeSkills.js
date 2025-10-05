import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import './EmployeeSkills.css';

const EmployeeSkills = () => {
  const { user } = useAuth();
  const [workers, setWorkers] = useState([]);
  const [filteredWorkers, setFilteredWorkers] = useState([]);
  const [filters, setFilters] = useState({
    search: '',
    skill: '',
    location: '',
    experience: ''
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading worker profiles
    const mockWorkers = [
      {
        id: 1,
        name: 'John Smith',
        email: 'john.smith@email.com',
        phone: '(555) 123-4567',
        location: 'New York, NY',
        skills: [
          {
            skill: 'Construction',
            experience: '5 years',
            level: 'expert',
            description: 'Residential and commercial construction with expertise in framing, drywall, and finishing work.',
            hourlyRate: '$30-35/hour',
            availability: 'full-time',
            certifications: ['OSHA 30', 'Construction Safety'],
            tools: ['Hammer', 'Saw', 'Level', 'Drill']
          },
          {
            skill: 'Carpentry',
            experience: '3 years',
            level: 'advanced',
            description: 'Custom woodwork and furniture making with attention to detail.',
            hourlyRate: '$25-30/hour',
            availability: 'part-time',
            certifications: ['Woodworking Certification'],
            tools: ['Chisels', 'Router', 'Table Saw', 'Hand Planes']
          }
        ],
        rating: 4.8,
        totalJobs: 25,
        joinedDate: '2023-01-15'
      },
      {
        id: 2,
        name: 'Maria Garcia',
        email: 'maria.garcia@email.com',
        phone: '(555) 987-6543',
        location: 'Los Angeles, CA',
        skills: [
          {
            skill: 'Electrical Work',
            experience: '7 years',
            level: 'expert',
            description: 'Licensed electrician with experience in residential and commercial electrical systems.',
            hourlyRate: '$40-45/hour',
            availability: 'full-time',
            certifications: ['Master Electrician License', 'EPA Certified'],
            tools: ['Multimeter', 'Wire Strippers', 'Conduit Bender', 'Voltage Tester']
          },
          {
            skill: 'HVAC',
            experience: '4 years',
            level: 'advanced',
            description: 'HVAC installation, maintenance, and repair for residential properties.',
            hourlyRate: '$35-40/hour',
            availability: 'flexible',
            certifications: ['HVAC Certification', 'EPA 608'],
            tools: ['Manifold Gauges', 'Leak Detector', 'Vacuum Pump', 'Refrigerant Scale']
          }
        ],
        rating: 4.9,
        totalJobs: 32,
        joinedDate: '2022-08-20'
      },
      {
        id: 3,
        name: 'Mike Johnson',
        email: 'mike.johnson@email.com',
        phone: '(555) 456-7890',
        location: 'Chicago, IL',
        skills: [
          {
            skill: 'Plumbing',
            experience: '6 years',
            level: 'expert',
            description: 'Licensed plumber specializing in residential and commercial plumbing systems.',
            hourlyRate: '$35-40/hour',
            availability: 'full-time',
            certifications: ['Master Plumber License', 'Backflow Prevention'],
            tools: ['Pipe Wrench', 'Auger', 'Pressure Gauge', 'Pipe Cutter']
          }
        ],
        rating: 4.7,
        totalJobs: 18,
        joinedDate: '2023-03-10'
      },
      {
        id: 4,
        name: 'Sarah Wilson',
        email: 'sarah.wilson@email.com',
        phone: '(555) 321-0987',
        location: 'Miami, FL',
        skills: [
          {
            skill: 'Painting',
            experience: '4 years',
            level: 'advanced',
            description: 'Interior and exterior painting with expertise in decorative finishes and color matching.',
            hourlyRate: '$20-25/hour',
            availability: 'flexible',
            certifications: ['Painting Certification'],
            tools: ['Spray Gun', 'Brushes', 'Rollers', 'Ladder']
          },
          {
            skill: 'Flooring',
            experience: '3 years',
            level: 'intermediate',
            description: 'Hardwood, tile, and carpet installation and repair.',
            hourlyRate: '$22-28/hour',
            availability: 'weekends',
            certifications: ['Flooring Installation'],
            tools: ['Tile Cutter', 'Floor Sander', 'Knee Pads', 'Trowel']
          }
        ],
        rating: 4.6,
        totalJobs: 15,
        joinedDate: '2023-06-05'
      }
    ];

    setTimeout(() => {
      setWorkers(mockWorkers);
      setFilteredWorkers(mockWorkers);
      setLoading(false);
    }, 1000);
  }, []);

  useEffect(() => {
    let filtered = workers;

    if (filters.search) {
      filtered = filtered.filter(worker =>
        worker.name.toLowerCase().includes(filters.search.toLowerCase()) ||
        worker.skills.some(skill => 
          skill.skill.toLowerCase().includes(filters.search.toLowerCase()) ||
          skill.description.toLowerCase().includes(filters.search.toLowerCase())
        )
      );
    }

    if (filters.skill) {
      filtered = filtered.filter(worker =>
        worker.skills.some(skill => 
          skill.skill.toLowerCase().includes(filters.skill.toLowerCase())
        )
      );
    }

    if (filters.location) {
      filtered = filtered.filter(worker =>
        worker.location.toLowerCase().includes(filters.location.toLowerCase())
      );
    }

    if (filters.experience) {
      filtered = filtered.filter(worker =>
        worker.skills.some(skill => skill.level === filters.experience)
      );
    }

    setFilteredWorkers(filtered);
  }, [workers, filters]);

  const handleFilterChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value
    });
  };

  const handleContact = (worker) => {
    // Simulate contacting worker
    console.log('Contacting worker:', worker);
    alert(`Contacting ${worker.name} at ${worker.email} or ${worker.phone}`);
  };

  const getLevelColor = (level) => {
    switch (level) {
      case 'expert': return '#4caf50';
      case 'advanced': return '#2196f3';
      case 'intermediate': return '#ff9800';
      case 'beginner': return '#9e9e9e';
      default: return '#666';
    }
  };

  if (loading) {
    return (
      <div className="employee-skills-container">
        <div className="container">
          <div className="loading">
            <i className="fas fa-spinner fa-spin"></i>
            <p>Loading worker profiles...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="employee-skills-container">
      <div className="container">
        <div className="employee-skills-header">
          <h1>Find Skilled Workers</h1>
          <p>Browse worker profiles and find the perfect match for your projects</p>
        </div>

        <div className="filters-section">
          <div className="filters-grid">
            <div className="filter-group">
              <label className="filter-label">Search</label>
              <input
                type="text"
                name="search"
                value={filters.search}
                onChange={handleFilterChange}
                className="filter-input"
                placeholder="Search workers, skills..."
              />
            </div>
            <div className="filter-group">
              <label className="filter-label">Skill</label>
              <input
                type="text"
                name="skill"
                value={filters.skill}
                onChange={handleFilterChange}
                className="filter-input"
                placeholder="e.g., Construction, Plumbing"
              />
            </div>
            <div className="filter-group">
              <label className="filter-label">Location</label>
              <input
                type="text"
                name="location"
                value={filters.location}
                onChange={handleFilterChange}
                className="filter-input"
                placeholder="City, State"
              />
            </div>
            <div className="filter-group">
              <label className="filter-label">Experience Level</label>
              <select
                name="experience"
                value={filters.experience}
                onChange={handleFilterChange}
                className="filter-select"
              >
                <option value="">All Levels</option>
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
                <option value="expert">Expert</option>
              </select>
            </div>
          </div>
        </div>

        <div className="results-section">
          <div className="results-header">
            <h2>{filteredWorkers.length} Workers Found</h2>
          </div>

          {filteredWorkers.length > 0 ? (
            <div className="workers-list">
              {filteredWorkers.map(worker => (
                <div key={worker.id} className="worker-card">
                  <div className="worker-header">
                    <div className="worker-info">
                      <h3 className="worker-name">{worker.name}</h3>
                      <div className="worker-meta">
                        <span><i className="fas fa-map-marker-alt"></i> {worker.location}</span>
                        <span><i className="fas fa-star"></i> {worker.rating}/5 ({worker.totalJobs} jobs)</span>
                        <span><i className="fas fa-calendar"></i> Joined {worker.joinedDate}</span>
                      </div>
                    </div>
                    <div className="worker-contact">
                      <button
                        onClick={() => handleContact(worker)}
                        className="btn btn-primary"
                      >
                        Contact
                      </button>
                    </div>
                  </div>

                  <div className="worker-skills">
                    {worker.skills.map((skill, index) => (
                      <div key={index} className="skill-detail">
                        <div className="skill-header">
                          <h4 className="skill-name">{skill.skill}</h4>
                          <span 
                            className="skill-level"
                            style={{ backgroundColor: getLevelColor(skill.level) }}
                          >
                            {skill.level}
                          </span>
                        </div>
                        <div className="skill-meta">
                          <span><i className="fas fa-clock"></i> {skill.experience}</span>
                          <span><i className="fas fa-dollar-sign"></i> {skill.hourlyRate}</span>
                          <span><i className="fas fa-calendar"></i> {skill.availability}</span>
                        </div>
                        <p className="skill-description">{skill.description}</p>
                        
                        {skill.certifications.length > 0 && (
                          <div className="skill-certifications">
                            <strong>Certifications:</strong>
                            <div className="certification-tags">
                              {skill.certifications.map((cert, certIndex) => (
                                <span key={certIndex} className="certification-tag">{cert}</span>
                              ))}
                            </div>
                          </div>
                        )}

                        {skill.tools.length > 0 && (
                          <div className="skill-tools">
                            <strong>Tools & Equipment:</strong>
                            <div className="tool-tags">
                              {skill.tools.map((tool, toolIndex) => (
                                <span key={toolIndex} className="tool-tag">{tool}</span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="worker-contact-info">
                    <div className="contact-details">
                      <span><i className="fas fa-envelope"></i> {worker.email}</span>
                      <span><i className="fas fa-phone"></i> {worker.phone}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <i className="fas fa-search"></i>
              <h3>No workers found</h3>
              <p>Try adjusting your search criteria</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EmployeeSkills;
