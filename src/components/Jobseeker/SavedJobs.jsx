import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './SavedJobs.css';

const SavedJobs = () => {
  const [savedJobs, setSavedJobs] = useState([]);
  const [filters, setFilters] = useState({
    jobType: '',
    location: '',
    status: '',
    applied: ''
  });
  const [sortBy, setSortBy] = useState('recent');
  const navigate = useNavigate();

  // Mock data - replace with API call in real implementation
  useEffect(() => {
    const mockSavedJobs = [
      {
        id: 1,
        title: "Frontend Developer",
        company: "Tech Solutions Inc.",
        location: "Bangalore, India",
        type: "Full-time",
        salary: "₹12,00,000 - ₹15,00,000",
        postedDate: "2023-05-15",
        savedDate: "2023-06-01",
        status: "Open",
        applied: false,
        skills: ["React", "JavaScript", "HTML/CSS"],
        description: "We're looking for a skilled Frontend Developer to join our team..."
      },
      {
        id: 2,
        title: "UX Designer",
        company: "Creative Minds",
        location: "Remote",
        type: "Contract",
        salary: "₹8,00,000 - ₹10,00,000",
        postedDate: "2023-06-10",
        savedDate: "2023-06-15",
        status: "Open",
        applied: true,
        skills: ["Figma", "UI/UX", "Prototyping"],
        description: "Join our design team to create beautiful user experiences..."
      },
      {
        id: 3,
        title: "Backend Engineer",
        company: "Data Systems Ltd",
        location: "Mumbai, India",
        type: "Full-time",
        salary: "₹15,00,000 - ₹18,00,000",
        postedDate: "2023-04-20",
        savedDate: "2023-05-05",
        status: "Expired",
        applied: false,
        skills: ["Node.js", "Python", "AWS"],
        description: "Looking for backend engineers to build scalable systems..."
      }
    ];
    setSavedJobs(mockSavedJobs);
  }, []);

  const handleRemoveJob = (jobId) => {
    setSavedJobs(savedJobs.filter(job => job.id !== jobId));
    // In real app, you would call API to remove from saved jobs
  };

  const handleApplyJob = (jobId) => {
    setSavedJobs(savedJobs.map(job => 
      job.id === jobId ? { ...job, applied: true, status: 'Applied' } : job
    ));
    // In real app, you would call API to apply for the job
  };

  const handleViewDetails = (jobId) => {
    navigate(`/job-details/${jobId}`);
  };

  const filteredJobs = savedJobs.filter(job => {
    return (
      (filters.jobType === '' || job.type === filters.jobType) &&
      (filters.location === '' || job.location.includes(filters.location)) &&
      (filters.status === '' || job.status === filters.status) &&
      (filters.applied === '' || 
        (filters.applied === 'applied' && job.applied) || 
        (filters.applied === 'not-applied' && !job.applied))
    );
  });

  const sortedJobs = [...filteredJobs].sort((a, b) => {
    if (sortBy === 'recent') {
      return new Date(b.savedDate) - new Date(a.savedDate);
    } else if (sortBy === 'company') {
      return a.company.localeCompare(b.company);
    } else if (sortBy === 'expiring') {
      return new Date(a.postedDate) - new Date(b.postedDate);
    }
    return 0;
  });

  return (
    <div className="saved-jobs-container">
      <div className="container py-4">
        <div className="row">
          <div className="col-md-3 mb-4">
            <div className="filter-card p-3">
              <h4 className="mb-3">Filters</h4>
              
              <div className="mb-3">
                <label className="form-label">Job Type</label>
                <select 
                  className="form-select"
                  value={filters.jobType}
                  onChange={(e) => setFilters({...filters, jobType: e.target.value})}
                >
                  <option value="">All Types</option>
                  <option value="Full-time">Full-time</option>
                  <option value="Part-time">Part-time</option>
                  <option value="Contract">Contract</option>
                  <option value="Remote">Remote</option>
                  <option value="Internship">Internship</option>
                </select>
              </div>
              
              <div className="mb-3">
                <label className="form-label">Location</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Filter by location"
                  value={filters.location}
                  onChange={(e) => setFilters({...filters, location: e.target.value})}
                />
              </div>
              
              <div className="mb-3">
                <label className="form-label">Status</label>
                <select 
                  className="form-select"
                  value={filters.status}
                  onChange={(e) => setFilters({...filters, status: e.target.value})}
                >
                  <option value="">All Statuses</option>
                  <option value="Open">Open</option>
                  <option value="Expired">Expired</option>
                  <option value="Applied">Applied</option>
                </select>
              </div>
              
              <div className="mb-3">
                <label className="form-label">Application Status</label>
                <select 
                  className="form-select"
                  value={filters.applied}
                  onChange={(e) => setFilters({...filters, applied: e.target.value})}
                >
                  <option value="">All</option>
                  <option value="applied">Applied</option>
                  <option value="not-applied">Not Applied</option>
                </select>
              </div>
              
              <button 
                className="btn btn-outline-secondary w-100"
                onClick={() => setFilters({
                  jobType: '',
                  location: '',
                  status: '',
                  applied: ''
                })}
              >
                Clear Filters
              </button>
            </div>
          </div>
          
          <div className="col-md-9">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h2 className="mb-0">Saved Jobs ({filteredJobs.length})</h2>
              
              <div className="sort-dropdown">
                <label className="me-2">Sort by:</label>
                <select 
                  className="form-select form-select-sm"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="recent">Most Recent</option>
                  <option value="company">Company (A-Z)</option>
                  <option value="expiring">Expiring Soon</option>
                </select>
              </div>
            </div>
            
            {sortedJobs.length === 0 ? (
              <div className="no-jobs-card text-center p-5">
                <img src="/images/no-jobs.svg" alt="No saved jobs" className="mb-3" width="120" />
                <h4>No saved jobs found</h4>
                <p className="text-muted">Save jobs that interest you to view them here</p>
                <button 
                  className="btn btn-primary"
                  onClick={() => navigate('/hot-jobs')}
                >
                  Browse Jobs
                </button>
              </div>
            ) : (
              <div className="jobs-list">
                {sortedJobs.map(job => (
                  <div key={job.id} className="job-card mb-3">
                    <div className="card">
                      <div className="card-body">
                        <div className="d-flex justify-content-between">
                          <div>
                            <h5 
                              className="card-title job-title"
                              onClick={() => handleViewDetails(job.id)}
                            >
                              {job.title}
                            </h5>
                            <h6 className="card-subtitle mb-2 text-muted">{job.company}</h6>
                          </div>
                          <div className="text-end">
                            <span className={`badge ${job.status === 'Open' ? 'bg-success' : job.status === 'Applied' ? 'bg-primary' : 'bg-secondary'}`}>
                              {job.status}
                            </span>
                            <div className="text-muted small mt-1">
                              Saved on: {new Date(job.savedDate).toLocaleDateString()}
                            </div>
                          </div>
                        </div>
                        
                        <div className="row mt-3">
                          <div className="col-md-6">
                            <div className="job-meta mb-2">
                              <span className="me-3">
                                <i className="bi bi-geo-alt me-1"></i> {job.location}
                              </span>
                              <span className="me-3">
                                <i className="bi bi-briefcase me-1"></i> {job.type}
                              </span>
                              {job.salary && (
                                <span>
                                  <i className="bi bi-cash me-1"></i> {job.salary}
                                </span>
                              )}
                            </div>
                            
                            <div className="skills-tags mt-2">
                              {job.skills.map((skill, index) => (
                                <span key={index} className="badge bg-light text-dark me-1 mb-1">
                                  {skill}
                                </span>
                              ))}
                            </div>
                          </div>
                          
                          <div className="col-md-6">
                            <div className="d-flex justify-content-end gap-2">
                              {!job.applied ? (
                                <button 
                                  className="btn btn-success btn-sm"
                                  onClick={() => handleApplyJob(job.id)}
                                >
                                  <i className="bi bi-check-circle me-1"></i> Apply Now
                                </button>
                              ) : (
                                <span className="text-success">
                                  <i className="bi bi-check-circle-fill me-1"></i> Applied
                                </span>
                              )}
                              
                              <button 
                                className="btn btn-outline-secondary btn-sm"
                                onClick={() => handleViewDetails(job.id)}
                              >
                                <i className="bi bi-file-text me-1"></i> View Details
                              </button>
                              
                              <button 
                                className="btn btn-outline-danger btn-sm"
                                onClick={() => handleRemoveJob(job.id)}
                              >
                                <i className="bi bi-trash me-1"></i> Remove
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SavedJobs;