import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import './EmployerDashboard.css'; // Reusing the same CSS

const ManageJobs = () => {
  // Mock data - replace with API calls in production
  const [jobs, setJobs] = useState([
    {
      id: 1,
      title: "Frontend Developer (React)",
      posted: "2023-06-15",
      expiring: "2023-07-15",
      status: "Active",
      applicants: 8,
      views: 320
    },
    {
      id: 2,
      title: "UX Designer",
      posted: "2023-06-10",
      expiring: "2023-07-10",
      status: "Active",
      applicants: 5,
      views: 180
    },
    {
      id: 3,
      title: "Backend Engineer (Node.js)",
      posted: "2023-05-28",
      expiring: "2023-06-28",
      status: "Draft",
      applicants: 0,
      views: 45
    },
    {
      id: 4,
      title: "Product Manager",
      posted: "2023-05-15",
      expiring: "2023-06-15",
      status: "Expired",
      applicants: 12,
      views: 210
    },
    {
      id: 5,
      title: "DevOps Engineer",
      posted: "2023-06-05",
      expiring: "2023-07-05",
      status: "Active",
      applicants: 7,
      views: 150
    },
    {
      id: 6,
      title: "Data Scientist",
      posted: "2023-06-01",
      expiring: "2023-07-01",
      status: "Active",
      applicants: 9,
      views: 190
    }
  ]);

  const [filter, setFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  // Format date to "DD MMM YYYY" format
  const formatDate = (dateString) => {
    const options = { day: 'numeric', month: 'short', year: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  // Get status badge class
  const getStatusBadgeClass = (status) => {
    switch (status.toLowerCase()) {
      case 'active': return 'bg-success';
      case 'draft': return 'bg-secondary';
      case 'expired': return 'bg-warning text-dark';
      case 'new': return 'bg-info text-dark';
      case 'reviewed': return 'bg-primary';
      case 'shortlisted': return 'bg-success';
      case 'rejected': return 'bg-danger';
      default: return 'bg-light text-dark';
    }
  };

  // Filter jobs based on status and search term
  const filteredJobs = jobs.filter(job => {
    const matchesFilter = filter === "All" || job.status.toLowerCase() === filter.toLowerCase();
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  // Handle job status change
  const handleStatusChange = (jobId, newStatus) => {
    setJobs(jobs.map(job => 
      job.id === jobId ? { ...job, status: newStatus } : job
    ));
  };

  return (
    <div className="employer-dashboard">
      <div className="container py-4">
        {/* Page Header */}
        <div className="dashboard-header mb-4">
          <h2 className="mb-0">Manage Job Postings</h2>
          <NavLink to="/post-job" className="btn btn-primary">
            Post New Job
          </NavLink>
        </div>

        {/* Filters and Search */}
        <div className="card mb-4">
          <div className="card-body">
            <div className="row">
              <div className="col-md-6 mb-3 mb-md-0">
                <div className="input-group">
                  <span className="input-group-text">
                    <i className="bi bi-search"></i>
                  </span>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Search job titles..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>
              <div className="col-md-3 mb-3 mb-md-0">
                <select 
                  className="form-select"
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                >
                  <option value="All">All Statuses</option>
                  <option value="Active">Active</option>
                  <option value="Draft">Draft</option>
                  <option value="Expired">Expired</option>
                </select>
              </div>
              <div className="col-md-3">
                <button 
                  className="btn btn-outline-secondary w-100"
                  onClick={() => {
                    setFilter("All");
                    setSearchTerm("");
                  }}
                >
                  Clear Filters
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Jobs Table */}
        <div className="card">
          <div className="card-header bg-light">
            <h5 className="mb-0">Your Job Postings</h5>
          </div>
          <div className="card-body">
            {filteredJobs.length === 0 ? (
              <div className="text-center py-5">
                <h5>No jobs found matching your criteria</h5>
                <p className="text-muted">Try adjusting your filters or post a new job</p>
                <NavLink to="/post-job" className="btn btn-primary mt-3">
                  Post a Job
                </NavLink>
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table table-hover">
                  <thead>
                    <tr>
                      <th>Job Title</th>
                      <th>Posted</th>
                      <th>Expiring</th>
                      <th>Status</th>
                      <th>Applicants</th>
                      <th>Views</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredJobs.map(job => (
                      <tr key={job.id}>
                        <td>
                          <NavLink to={`/job/${job.id}`} className="text-decoration-none">
                            {job.title}
                          </NavLink>
                        </td>
                        <td>{formatDate(job.posted)}</td>
                        <td>{formatDate(job.expiring)}</td>
                        <td>
                          <span className={`badge ${getStatusBadgeClass(job.status)}`}>
                            {job.status}
                          </span>
                        </td>
                        <td>
                          {job.applicants > 0 ? (
                            <NavLink to={`/job/${job.id}/applicants`} className="text-decoration-none">
                              {job.applicants}
                            </NavLink>
                          ) : (
                            job.applicants
                          )}
                        </td>
                        <td>{job.views}</td>
                        <td>
                          <div className="d-flex gap-2">
                            <NavLink 
                              to={`/job/${job.id}`} 
                              className="btn btn-sm btn-outline-primary"
                            >
                              View
                            </NavLink>
                            <button 
                              className="btn btn-sm btn-outline-secondary"
                              disabled={job.status === "Expired"}
                            >
                              Edit
                            </button>
                            {job.status === "Active" ? (
                              <button 
                                className="btn btn-sm btn-outline-danger"
                                onClick={() => handleStatusChange(job.id, "Expired")}
                              >
                                Close
                              </button>
                            ) : job.status === "Draft" ? (
                              <button 
                                className="btn btn-sm btn-outline-success"
                                onClick={() => handleStatusChange(job.id, "Active")}
                              >
                                Publish
                              </button>
                            ) : null}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
          {filteredJobs.length > 0 && (
            <div className="card-footer bg-light">
              <div className="d-flex justify-content-between align-items-center">
                <div>Showing {filteredJobs.length} of {jobs.length} jobs</div>
                <nav aria-label="Page navigation">
                  <ul className="pagination pagination-sm mb-0">
                    <li className="page-item disabled">
                      <a className="page-link" href="#" tabIndex="-1">Previous</a>
                    </li>
                    <li className="page-item active"><a className="page-link" href="#">1</a></li>
                    <li className="page-item"><a className="page-link" href="#">2</a></li>
                    <li className="page-item"><a className="page-link" href="#">3</a></li>
                    <li className="page-item">
                      <a className="page-link" href="#">Next</a>
                    </li>
                  </ul>
                </nav>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ManageJobs;