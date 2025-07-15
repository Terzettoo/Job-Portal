import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import "./EmployerDashboard.css"; // We'll create this CSS file

const EmployerDashboard = () => {
  // Mock data - replace with API calls in production
  const [stats, setStats] = useState({
    activeJobs: 12,
    totalApplicants: 84,
    shortlisted: 15,
    expiringSoon: 3,
  });

  const [recentJobs, setRecentJobs] = useState([
    {
      id: 1,
      title: "Frontend Developer (React)",
      posted: "2023-06-15",
      expiring: "2023-07-15",
      status: "Active",
      applicants: 8,
    },
    {
      id: 2,
      title: "UX Designer",
      posted: "2023-06-10",
      expiring: "2023-07-10",
      status: "Active",
      applicants: 5,
    },
    {
      id: 3,
      title: "Backend Engineer (Node.js)",
      posted: "2023-05-28",
      expiring: "2023-06-28",
      status: "Draft",
      applicants: 0,
    },
  ]);

  const [recentApplications, setRecentApplications] = useState([
    {
      id: 101,
      candidate: "Rahul Sharma",
      jobTitle: "Frontend Developer (React)",
      applied: "2023-06-18",
      status: "New",
    },
    {
      id: 102,
      candidate: "Priya Patel",
      jobTitle: "UX Designer",
      applied: "2023-06-15",
      status: "Shortlisted",
    },
    {
      id: 103,
      candidate: "Amit Singh",
      jobTitle: "Frontend Developer (React)",
      applied: "2023-06-12",
      status: "Reviewed",
    },
  ]);

  const [analytics, setAnalytics] = useState({
    views: [120, 190, 140, 210, 180, 150, 200],
    days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    jobViews: {
      "Frontend Developer (React)": [45, 65, 50, 70, 60, 55, 75],
      "UX Designer": [30, 45, 35, 50, 40, 35, 45],
      "Backend Engineer (Node.js)": [15, 25, 20, 30, 25, 20, 35],
    },
  });

  const [selectedJob, setSelectedJob] = useState("All Jobs");

  // Format date to "DD MMM YYYY" format
  const formatDate = (dateString) => {
    const options = { day: "numeric", month: "short", year: "numeric" };
    return new Date(dateString).toLocaleDateString("en-US", options);
  };

  // Get status badge class
  const getStatusBadgeClass = (status) => {
    switch (status.toLowerCase()) {
      case "active":
        return "bg-success";
      case "draft":
        return "bg-secondary";
      case "expired":
        return "bg-warning text-dark";
      case "new":
        return "bg-info text-dark";
      case "reviewed":
        return "bg-primary";
      case "shortlisted":
        return "bg-success";
      case "rejected":
        return "bg-danger";
      default:
        return "bg-light text-dark";
    }
  };

  // Get views data based on selected job
  const getViewsData = () => {
    if (selectedJob === "All Jobs") {
      return analytics.views;
    } else {
      return analytics.jobViews[selectedJob] || [];
    }
  };

  return (
    <div className="employer-dashboard">
      <div className="container py-4">
        {/* Dashboard Header */}
        <div className="dashboard-header mb-4">
          <h2 className="mb-0">Employer Dashboard</h2>
          <NavLink to="/post-job" className="btn btn-primary">
            Post New Job
          </NavLink>
        </div>

        {/* Stats Overview */}
        <div className="row mb-4">
          <div className="col-md-2 mb-3 mb-md-0">
            <div className="stat-card text-white stat-card-active">
              <div className="stat-value">{stats.activeJobs}</div>
              <div className="stat-label text-center text-white">
                Active Job Postings
              </div>
            </div>
          </div>
          <div className="col-md-2 mb-3 mb-md-0">
            <div className="stat-card text-white stat-card-applicants">
              <div className="stat-value">{stats.totalApplicants}</div>
              <div className="stat-label text-center text-white">
                Total Applicants
              </div>
            </div>
          </div>
          <div className="col-md-2 mb-3 mb-md-0">
            <div className="stat-card text-white stat-card-shortlisted">
              <div className="stat-value">{stats.shortlisted}</div>
              <div className="stat-label text-white text-center">
                Shortlisted Candidates
              </div>
            </div>
          </div>
          <div className="col-md-2">
            <div className="stat-card text-dark stat-card-expiring">
              <div className="stat-value">{stats.expiringSoon}</div>
              <div className="stat-label  text-center text-dark">
                Jobs Expiring Soon
              </div>
            </div>
          </div>
        </div>

        <div className="row">
          {/* Recent Job Postings */}
          <div className="col-lg-6 mb-4">
            <div className="card h-100">
              <div className="card-header bg-secondary">
                <h5 className="mb-0 text-white">Recent Job Postings</h5>
              </div>
              <div className="card-body">
                <div className="table-responsive">
                  <table className="table table-hover">
                    <thead>
                      <tr>
                        <th>Job Title</th>
                        <th>Posted</th>
                        <th>Expiring</th>
                        <th>Status</th>
                        <th>Applicants</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentJobs.map((job) => (
                        <tr key={job.id}>
                          <td>{job.title}</td>
                          <td>{formatDate(job.posted)}</td>
                          <td>{formatDate(job.expiring)}</td>
                          <td>
                            <span
                              className={`badge ${getStatusBadgeClass(
                                job.status
                              )}`}
                            >
                              {job.status}
                            </span>
                          </td>
                          <td>{job.applicants}</td>
                          <td>
                            <div className="d-flex gap-2">
                              {/* <button className="btn btn-sm btn-outline-primary">View</button>
                               */}
                              <NavLink
                                to={`/job/${job.id}`}
                                className="btn btn-sm btn-outline-primary"
                              >
                                View
                              </NavLink>
                              <button className="btn btn-sm btn-outline-secondary">
                                Edit
                              </button>
                              <button className="btn btn-sm btn-outline-danger">
                                Close
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="text-end mt-3">
                  <NavLink to="/manage-jobs" className="btn btn-link">
                    View All Jobs →
                  </NavLink>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Applications */}
          <div className="col-lg-6 mb-4">
            <div className="card h-100">
              <div className="card-header bg-secondary">
                <h5 className="mb-0 text-white">Recent Applications</h5>
              </div>
              <div className="card-body">
                <div className="table-responsive">
                  <table className="table table-hover">
                    <thead>
                      <tr>
                        <th>Candidate</th>
                        <th>Job Title</th>
                        <th>Applied</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentApplications.map((app) => (
                        <tr key={app.id}>
                          <td>{app.candidate}</td>
                          <td>{app.jobTitle}</td>
                          <td>{formatDate(app.applied)}</td>
                          <td>
                            <span
                              className={`badge ${getStatusBadgeClass(
                                app.status
                              )}`}
                            >
                              {app.status}
                            </span>
                          </td>
                          <td>
                            <div className="d-flex gap-2">
                              <button className="btn btn-sm btn-outline-primary">
                                Resume
                              </button>
                              <button className="btn btn-sm btn-outline-success">
                                Shortlist
                              </button>
                              <button className="btn btn-sm btn-outline-danger">
                                Reject
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="text-end mt-3">
                  <NavLink to="/manage-applications" className="btn btn-link">
                    View All Applications →
                  </NavLink>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Analytics Section */}
        <div className="card mb-4">
          <div className="card-header bg-secondary d-flex justify-content-between align-items-center">
            <h5 className="mb-0 text-white">Job Post Performance</h5>
            <div className="job-views-filter">
              <select
                className="form-select form-select-sm"
                value={selectedJob}
                onChange={(e) => setSelectedJob(e.target.value)}
              >
                <option value="All Jobs">All Jobs</option>
                {recentJobs.map((job) => (
                  <option key={job.id} value={job.title}>
                    {job.title}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="card-body">
            <div className="row">
              <div className="col-12">
                <div className="analytics-card">
                  <h6>Job Views (Last 7 Days)</h6>
                  <div className="analytics-value">
                    {getViewsData()
                      .reduce((a, b) => a + b, 0)
                      .toLocaleString()}
                  </div>
                  <div className="graph-container">
                    <div className="graph-bars">
                      {getViewsData().map((value, index) => (
                        <div key={index} className="graph-bar-container">
                          <div
                            className="graph-bar"
                            style={{ height: `${(value / 250) * 100}%` }}
                            title={`${value} views`}
                          ></div>
                          <div className="graph-day-label">
                            {analytics.days[index]}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployerDashboard;
