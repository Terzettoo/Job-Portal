import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './ApplicationHistory.css';

const ApplicationHistory = () => {
  const [applications, setApplications] = useState([
    {
      id: 1,
      jobTitle: "Frontend Developer",
      company: "Tech Solutions Inc.",
      location: "Bangalore, India",
      appliedDate: "2023-06-15",
      status: "In Review",
      lastUpdated: "2023-06-18",
      jobType: "Full-time",
      salary: "₹12,00,000 - ₹15,00,000"
    },
    {
      id: 2,
      jobTitle: "UX Designer",
      company: "Creative Minds",
      location: "Remote",
      appliedDate: "2023-05-28",
      status: "Rejected",
      lastUpdated: "2023-06-05",
      jobType: "Contract",
      salary: "₹8,00,000 - ₹10,00,000"
    },
    {
      id: 3,
      jobTitle: "Backend Engineer",
      company: "Data Systems Ltd",
      location: "Mumbai, India",
      appliedDate: "2023-06-10",
      status: "Interviewing",
      lastUpdated: "2023-06-12",
      jobType: "Full-time",
      salary: "₹15,00,000 - ₹18,00,000"
    },
    {
      id: 4,
      jobTitle: "Product Manager",
      company: "Innovate Tech",
      location: "Delhi, India",
      appliedDate: "2023-05-15",
      status: "Hired",
      lastUpdated: "2023-06-01",
      jobType: "Full-time",
      salary: "₹20,00,000 - ₹25,00,000"
    }
  ]);

  const [filters, setFilters] = useState({
    status: '',
    company: '',
    jobTitle: '',
    dateFrom: '',
    dateTo: ''
  });

  const [sortBy, setSortBy] = useState('recent');
  const navigate = useNavigate();

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'Submitted':
        return 'bg-secondary';
      case 'In Review':
        return 'bg-info text-dark';
      case 'Interviewing':
        return 'bg-primary';
      case 'Rejected':
        return 'bg-danger';
      case 'Hired':
        return 'bg-success';
      default:
        return 'bg-light text-dark';
    }
  };

  const handleViewDetails = (jobId) => {
    navigate(`/job-details/${jobId}`);
  };

  const filteredApplications = applications.filter(app => {
    return (
      (filters.status === '' || app.status === filters.status) &&
      (filters.company === '' || app.company.toLowerCase().includes(filters.company.toLowerCase())) &&
      (filters.jobTitle === '' || app.jobTitle.toLowerCase().includes(filters.jobTitle.toLowerCase())) &&
      (filters.dateFrom === '' || new Date(app.appliedDate) >= new Date(filters.dateFrom)) &&
      (filters.dateTo === '' || new Date(app.appliedDate) <= new Date(filters.dateTo))
    );
  });

  const sortedApplications = [...filteredApplications].sort((a, b) => {
    if (sortBy === 'recent') {
      return new Date(b.appliedDate) - new Date(a.appliedDate);
    } else if (sortBy === 'oldest') {
      return new Date(a.appliedDate) - new Date(b.appliedDate);
    } else if (sortBy === 'status') {
      // Custom sorting by status priority
      const statusOrder = ['Interviewing', 'In Review', 'Submitted', 'Hired', 'Rejected'];
      return statusOrder.indexOf(a.status) - statusOrder.indexOf(b.status);
    }
    return 0;
  });

  const clearFilters = () => {
    setFilters({
      status: '',
      company: '',
      jobTitle: '',
      dateFrom: '',
      dateTo: ''
    });
  };

  return (
    <div className="application-history-container">
      <div className="container py-4">
        <div className="row">
          <div className="col-md-3 mb-4">
            <div className="filter-card p-3">
              <h4 className="mb-3">Filters</h4>
              
              <div className="mb-3">
                <label className="form-label">Status</label>
                <select 
                  className="form-select"
                  value={filters.status}
                  onChange={(e) => setFilters({...filters, status: e.target.value})}
                >
                  <option value="">All Statuses</option>
                  <option value="Submitted">Submitted</option>
                  <option value="In Review">In Review</option>
                  <option value="Interviewing">Interviewing</option>
                  <option value="Rejected">Rejected</option>
                  <option value="Hired">Hired</option>
                </select>
              </div>
              
              <div className="mb-3">
                <label className="form-label">Company</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Filter by company"
                  value={filters.company}
                  onChange={(e) => setFilters({...filters, company: e.target.value})}
                />
              </div>
              
              <div className="mb-3">
                <label className="form-label">Job Title</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Filter by job title"
                  value={filters.jobTitle}
                  onChange={(e) => setFilters({...filters, jobTitle: e.target.value})}
                />
              </div>
              
              <div className="mb-3">
                <label className="form-label">Date Range</label>
                <div className="row g-2">
                  <div className="col-6">
                    <input
                      type="date"
                      className="form-control"
                      placeholder="From"
                      value={filters.dateFrom}
                      onChange={(e) => setFilters({...filters, dateFrom: e.target.value})}
                    />
                  </div>
                  <div className="col-6">
                    <input
                      type="date"
                      className="form-control"
                      placeholder="To"
                      value={filters.dateTo}
                      onChange={(e) => setFilters({...filters, dateTo: e.target.value})}
                    />
                  </div>
                </div>
              </div>
              
              <button 
                className="btn btn-outline-secondary w-100"
                onClick={clearFilters}
              >
                Clear Filters
              </button>
            </div>
          </div>
          
          <div className="col-md-9">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h2 className="mb-0">Application History ({filteredApplications.length})</h2>
              
              <div className="sort-dropdown">
                <label className="me-2">Sort by:</label>
                <select 
                  className="form-select form-select-sm"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="recent">Most Recent</option>
                  <option value="oldest">Oldest First</option>
                  <option value="status">Status</option>
                </select>
              </div>
            </div>
            
            {sortedApplications.length === 0 ? (
              <div className="no-applications-card text-center p-5">
                <img src="/images/no-applications.svg" alt="No applications" className="mb-3" width="120" />
                <h4>No applications found</h4>
                <p className="text-muted">Your job applications will appear here</p>
                <button 
                  className="btn btn-primary"
                  onClick={() => navigate('/hot-jobs')}
                >
                  Browse Jobs
                </button>
              </div>
            ) : (
              <div className="applications-list">
                {sortedApplications.map(app => (
                  <div key={app.id} className="application-card mb-3">
                    <div className="card">
                      <div className="card-body">
                        <div className="d-flex justify-content-between align-items-start">
                          <div>
                            <h5 
                              className="card-title job-title"
                              onClick={() => handleViewDetails(app.id)}
                            >
                              {app.jobTitle}
                            </h5>
                            <h6 className="card-subtitle mb-2 text-muted">{app.company}</h6>
                          </div>
                          <div className="text-end">
                            <span className={`badge ${getStatusBadgeClass(app.status)}`}>
                              {app.status}
                            </span>
                            <div className="text-muted small mt-1">
                              Applied: {new Date(app.appliedDate).toLocaleDateString()}
                            </div>
                            {app.lastUpdated && (
                              <div className="text-muted small">
                                Updated: {new Date(app.lastUpdated).toLocaleDateString()}
                              </div>
                            )}
                          </div>
                        </div>
                        
                        <div className="row mt-3">
                          <div className="col-md-6">
                            <div className="application-meta mb-2">
                              <span className="me-3">
                                <i className="bi bi-geo-alt me-1"></i> {app.location}
                              </span>
                              <span className="me-3">
                                <i className="bi bi-briefcase me-1"></i> {app.jobType}
                              </span>
                              {app.salary && (
                                <span>
                                  <i className="bi bi-cash me-1"></i> {app.salary}
                                </span>
                              )}
                            </div>
                          </div>
                          
                          <div className="col-md-6">
                            <div className="d-flex justify-content-end">
                              <button 
                                className="btn btn-outline-primary btn-sm"
                                onClick={() => handleViewDetails(app.id)}
                              >
                                <i className="bi bi-file-text me-1"></i> View Details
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

export default ApplicationHistory;