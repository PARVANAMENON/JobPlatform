import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import './JobListings.css';

const JobListings = () => {
  const { user } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState([]);
  const [filters, setFilters] = useState({
    search: '',
    location: '',
    jobType: '',
    experience: ''
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading jobs
    const mockJobs = [
      {
        id: 1,
        title: 'Construction Worker Needed',
        company: 'ABC Construction',
        description: 'Looking for experienced construction worker for residential project. Must have experience with framing, drywall, and basic electrical work.',
        location: 'New York, NY',
        salary: '$25-30/hour',
        jobType: 'full-time',
        experience: 'mid',
        skills: ['Construction', 'Framing', 'Drywall', 'Electrical'],
        postedDate: '2024-01-15',
        applications: 5,
        contactEmail: 'hr@abcconstruction.com',
        contactPhone: '(555) 123-4567'
      },
      {
        id: 2,
        title: 'Plumber Required',
        company: 'XYZ Plumbing',
        description: 'Urgent plumbing work needed for commercial building. Must be licensed and have experience with commercial plumbing systems.',
        location: 'Los Angeles, CA',
        salary: '$35-40/hour',
        jobType: 'contract',
        experience: 'senior',
        skills: ['Plumbing', 'Commercial', 'Licensed', 'HVAC'],
        postedDate: '2024-01-14',
        applications: 3,
        contactEmail: 'jobs@xyzplumbing.com',
        contactPhone: '(555) 987-6543'
      },
      {
        id: 3,
        title: 'Electrician Wanted',
        company: 'Power Solutions',
        description: 'Residential electrical work, must be licensed. Experience with modern electrical systems and smart home installations preferred.',
        location: 'Chicago, IL',
        salary: '$30-35/hour',
        jobType: 'full-time',
        experience: 'mid',
        skills: ['Electrical', 'Licensed', 'Residential', 'Smart Home'],
        postedDate: '2024-01-13',
        applications: 8,
        contactEmail: 'careers@powersolutions.com',
        contactPhone: '(555) 456-7890'
      },
      {
        id: 4,
        title: 'Carpenter Needed',
        company: 'Fine Woodworks',
        description: 'Custom carpentry work for high-end residential projects. Must have experience with fine woodworking and custom furniture.',
        location: 'Miami, FL',
        salary: '$28-32/hour',
        jobType: 'part-time',
        experience: 'advanced',
        skills: ['Carpentry', 'Fine Woodworking', 'Custom Furniture', 'Finishing'],
        postedDate: '2024-01-12',
        applications: 2,
        contactEmail: 'info@finewoodworks.com',
        contactPhone: '(555) 321-0987'
      },
      {
        id: 5,
        title: 'HVAC Technician',
        company: 'Climate Control Inc',
        description: 'HVAC installation and maintenance for residential and commercial properties. Must have EPA certification.',
        location: 'Phoenix, AZ',
        salary: '$32-38/hour',
        jobType: 'full-time',
        experience: 'mid',
        skills: ['HVAC', 'EPA Certified', 'Installation', 'Maintenance'],
        postedDate: '2024-01-11',
        applications: 6,
        contactEmail: 'hiring@climatecontrol.com',
        contactPhone: '(555) 654-3210'
      }
    ];

    setTimeout(() => {
      setJobs(mockJobs);
      setFilteredJobs(mockJobs);
      setLoading(false);
    }, 1000);
  }, []);

  useEffect(() => {
    let filtered = jobs;

    if (filters.search) {
      filtered = filtered.filter(job =>
        job.title.toLowerCase().includes(filters.search.toLowerCase()) ||
        job.company.toLowerCase().includes(filters.search.toLowerCase()) ||
        job.description.toLowerCase().includes(filters.search.toLowerCase())
      );
    }

    if (filters.location) {
      filtered = filtered.filter(job =>
        job.location.toLowerCase().includes(filters.location.toLowerCase())
      );
    }

    if (filters.jobType) {
      filtered = filtered.filter(job => job.jobType === filters.jobType);
    }

    if (filters.experience) {
      filtered = filtered.filter(job => job.experience === filters.experience);
    }

    setFilteredJobs(filtered);
  }, [jobs, filters]);

  const handleFilterChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value
    });
  };

  const handleApply = (jobId) => {
    // Simulate job application
    console.log('Applied to job:', jobId);
    alert('Application submitted successfully!');
  };

  if (loading) {
    return (
      <div className="job-listings-container">
        <div className="container">
          <div className="loading">
            <i className="fas fa-spinner fa-spin"></i>
            <p>Loading job listings...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="job-listings-container">
      <div className="container">
        <div className="job-listings-header">
          <h1>Job Listings</h1>
          <p>Find your next opportunity in manual work</p>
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
                placeholder="Search jobs, companies..."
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
              <label className="filter-label">Job Type</label>
              <select
                name="jobType"
                value={filters.jobType}
                onChange={handleFilterChange}
                className="filter-select"
              >
                <option value="">All Types</option>
                <option value="full-time">Full-time</option>
                <option value="part-time">Part-time</option>
                <option value="contract">Contract</option>
                <option value="temporary">Temporary</option>
              </select>
            </div>
            <div className="filter-group">
              <label className="filter-label">Experience</label>
              <select
                name="experience"
                value={filters.experience}
                onChange={handleFilterChange}
                className="filter-select"
              >
                <option value="">All Levels</option>
                <option value="entry">Entry Level</option>
                <option value="mid">Mid Level</option>
                <option value="senior">Senior Level</option>
              </select>
            </div>
          </div>
        </div>

        <div className="results-section">
          <div className="results-header">
            <h2>{filteredJobs.length} Jobs Found</h2>
          </div>

          {filteredJobs.length > 0 ? (
            <div className="jobs-list">
              {filteredJobs.map(job => (
                <div key={job.id} className="job-card">
                  <div className="job-header">
                    <h3 className="job-title">{job.title}</h3>
                    <div className="job-company">{job.company}</div>
                  </div>
                  
                  <p className="job-description">{job.description}</p>
                  
                  <div className="job-meta">
                    <span><i className="fas fa-map-marker-alt"></i> {job.location}</span>
                    <span><i className="fas fa-dollar-sign"></i> {job.salary}</span>
                    <span><i className="fas fa-briefcase"></i> {job.jobType}</span>
                    <span><i className="fas fa-calendar"></i> Posted {job.postedDate}</span>
                    <span><i className="fas fa-users"></i> {job.applications} applications</span>
                  </div>

                  <div className="job-skills">
                    {job.skills.map((skill, index) => (
                      <span key={index} className="skill-tag">{skill}</span>
                    ))}
                  </div>

                  <div className="job-contact">
                    <div className="contact-info">
                      <span><i className="fas fa-envelope"></i> {job.contactEmail}</span>
                      <span><i className="fas fa-phone"></i> {job.contactPhone}</span>
                    </div>
                  </div>

                  <div className="job-actions">
                    <button
                      onClick={() => handleApply(job.id)}
                      className="btn btn-primary"
                    >
                      Apply Now
                    </button>
                    <button className="btn btn-secondary">
                      Save Job
                    </button>
                    <button className="btn btn-secondary">
                      View Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <i className="fas fa-search"></i>
              <h3>No jobs found</h3>
              <p>Try adjusting your search criteria</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default JobListings;
