import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import "./EmployerDashboard.css";

const ManageApplications = () => {
  // Mock data - replace with API calls in production
  const [applications, setApplications] = useState([
    {
      id: 101,
      candidate: "Rahul Sharma",
      candidateEmail: "rahul.sharma@example.com",
      jobTitle: "Frontend Developer (React)",
      jobId: 1,
      applied: "2023-06-18T14:30:00",
      status: "New",
      resumeUrl: "#",
      coverLetter: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    },
    {
      id: 102,
      candidate: "Priya Patel",
      candidateEmail: "priya.patel@example.com",
      jobTitle: "UX Designer",
      jobId: 2,
      applied: "2023-06-15T10:15:00",
      status: "Shortlisted",
      resumeUrl: "#",
      coverLetter:
        "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
    {
      id: 103,
      candidate: "Amit Singh",
      candidateEmail: "amit.singh@example.com",
      jobTitle: "Frontend Developer (React)",
      jobId: 1,
      applied: "2023-06-12T09:45:00",
      status: "Reviewed",
      resumeUrl: "#",
      coverLetter:
        "Ut enim ad minim veniam, quis nostrud exercitation ullamco.",
    },
    {
      id: 104,
      candidate: "Neha Gupta",
      candidateEmail: "neha.gupta@example.com",
      jobTitle: "Backend Engineer (Node.js)",
      jobId: 3,
      applied: "2023-06-10T16:20:00",
      status: "New",
      resumeUrl: "#",
      coverLetter: "Duis aute irure dolor in reprehenderit in voluptate velit.",
    },
    {
      id: 105,
      candidate: "Suresh Kumar",
      candidateEmail: "suresh.kumar@example.com",
      jobTitle: "UX Designer",
      jobId: 2,
      applied: "2023-06-08T11:10:00",
      status: "Rejected",
      resumeUrl: "#",
      coverLetter: "Excepteur sint occaecat cupidatat non proident.",
    },
    {
      id: 106,
      candidate: "Ananya Desai",
      candidateEmail: "ananya.desai@example.com",
      jobTitle: "Frontend Developer (React)",
      jobId: 1,
      applied: "2023-06-05T13:25:00",
      status: "Shortlisted",
      resumeUrl: "#",
      coverLetter:
        "Sunt in culpa qui officia deserunt mollit anim id est laborum.",
    },
  ]);

  // Filter and sort states
  const [filters, setFilters] = useState({
    jobTitle: "All",
    status: "All",
    search: "",
  });

  const [sortConfig, setSortConfig] = useState({
    key: "applied",
    direction: "desc",
  });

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

  // Format date to "DD MMM YYYY, hh:mm a" format
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const options = {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    };
    return date.toLocaleDateString("en-US", options);
  };

  // Handle status change for an application
  const handleStatusChange = (applicationId, newStatus) => {
    setApplications(
      applications.map((app) =>
        app.id === applicationId ? { ...app, status: newStatus } : app
      )
    );
  };

  // Handle sorting
  const requestSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  };

  // Get sorted and filtered applications
  const getFilteredAndSortedApplications = () => {
    const filtered = applications.filter((app) => {
      const matchesJob =
        filters.jobTitle === "All" || app.jobTitle === filters.jobTitle;
      const matchesStatus =
        filters.status === "All" || app.status === filters.status;
      const matchesSearch =
        app.candidate.toLowerCase().includes(filters.search.toLowerCase()) ||
        app.jobTitle.toLowerCase().includes(filters.search.toLowerCase());
      return matchesJob && matchesStatus && matchesSearch;
    });

    return [...filtered].sort((a, b) => {
      if (a[sortConfig.key] < b[sortConfig.key]) {
        return sortConfig.direction === "asc" ? -1 : 1;
      }
      if (a[sortConfig.key] > b[sortConfig.key]) {
        return sortConfig.direction === "asc" ? 1 : -1;
      }
      return 0;
    });
  };

  // Get unique job titles for filter dropdown
  const jobTitles = [...new Set(applications.map((app) => app.jobTitle))];

  return (
    <div className="employer-dashboard">
      <div className="container py-4">
        {/* Page Header */}
        <div className="dashboard-header mb-4">
          <h2 className="mb-0">Manage Applications</h2>
          <div>
            <NavLink
              to="/manage-jobs"
              className="btn btn-outline-secondary me-2"
            >
              View Jobs
            </NavLink>
            <NavLink to="/post-job" className="btn btn-primary">
              Post New Job
            </NavLink>
          </div>
        </div>

        {/* Filters */}
        <div className="card mb-4">
          <div className="card-body">
            <div className="row g-3">
              <div className="col-md-4">
                <label htmlFor="jobTitleFilter" className="form-label">
                  Job Title
                </label>
                <select
                  id="jobTitleFilter"
                  className="form-select"
                  value={filters.jobTitle}
                  onChange={(e) =>
                    setFilters({ ...filters, jobTitle: e.target.value })
                  }
                >
                  <option value="All">All Jobs</option>
                  {jobTitles.map((title) => (
                    <option key={title} value={title}>
                      {title}
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-md-4">
                <label htmlFor="statusFilter" className="form-label">
                  Status
                </label>
                <select
                  id="statusFilter"
                  className="form-select"
                  value={filters.status}
                  onChange={(e) =>
                    setFilters({ ...filters, status: e.target.value })
                  }
                >
                  <option value="All">All Statuses</option>
                  <option value="New">New</option>
                  <option value="Reviewed">Reviewed</option>
                  <option value="Shortlisted">Shortlisted</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>
              <div className="col-md-4">
                <label htmlFor="searchFilter" className="form-label">
                  Search
                </label>
                <div className="input-group">
                  <input
                    type="text"
                    id="searchFilter"
                    className="form-control"
                    placeholder="Search candidates or jobs..."
                    value={filters.search}
                    onChange={(e) =>
                      setFilters({ ...filters, search: e.target.value })
                    }
                  />
                  <button
                    className="btn btn-outline-secondary"
                    type="button"
                    onClick={() =>
                      setFilters({ jobTitle: "All", status: "All", search: "" })
                    }
                  >
                    Clear
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Applications Table */}
        <div className="card">
          <div className="card-header bg-light d-flex justify-content-between align-items-center">
            <h5 className="mb-0">Applications</h5>
            <div className="text-muted">
              Showing {getFilteredAndSortedApplications().length} of{" "}
              {applications.length} applications
            </div>
          </div>
          <div className="card-body">
            {getFilteredAndSortedApplications().length === 0 ? (
              <div className="text-center py-5">
                <h5>No applications found matching your criteria</h5>
                <p className="text-muted">Try adjusting your filters</p>
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table table-hover align-middle">
                  <thead>
                    <tr>
                      <th>
                        <button
                          className="btn btn-link p-0 text-decoration-none text-dark fw-bold"
                          onClick={() => requestSort("candidate")}
                        >
                          Candidate
                          {sortConfig.key === "candidate" && (
                            <i
                              className={`bi bi-chevron-${
                                sortConfig.direction === "asc" ? "up" : "down"
                              } ms-1`}
                            ></i>
                          )}
                        </button>
                      </th>
                      <th>
                        <button
                          className="btn btn-link p-0 text-decoration-none text-dark fw-bold"
                          onClick={() => requestSort("jobTitle")}
                        >
                          Job Title
                          {sortConfig.key === "jobTitle" && (
                            <i
                              className={`bi bi-chevron-${
                                sortConfig.direction === "asc" ? "up" : "down"
                              } ms-1`}
                            ></i>
                          )}
                        </button>
                      </th>
                      <th>
                        <button
                          className="btn btn-link p-0 text-decoration-none text-dark fw-bold"
                          onClick={() => requestSort("applied")}
                        >
                          Applied At
                          {sortConfig.key === "applied" && (
                            <i
                              className={`bi bi-chevron-${
                                sortConfig.direction === "asc" ? "up" : "down"
                              } ms-1`}
                            ></i>
                          )}
                        </button>
                      </th>
                      <th>
                        <button
                          className="btn btn-link p-0 text-decoration-none text-dark fw-bold"
                          onClick={() => requestSort("status")}
                        >
                          Status
                          {sortConfig.key === "status" && (
                            <i
                              className={`bi bi-chevron-${
                                sortConfig.direction === "asc" ? "up" : "down"
                              } ms-1`}
                            ></i>
                          )}
                        </button>
                      </th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {getFilteredAndSortedApplications().map((app) => (
                      <tr key={app.id}>
                        <td>
                          <div className="d-flex flex-column">
                            <NavLink
                              to={`/candidate-profile/${app.id}`}
                              className="text-decoration-none fw-bold"
                            >
                              {app.candidate}
                            </NavLink>
                            <small className="text-muted">
                              {app.candidateEmail}
                            </small>
                          </div>
                        </td>
                        <td>
                          <NavLink
                            to={`/job/${app.jobId}`}
                            className="text-decoration-none"
                          >
                            {app.jobTitle}
                          </NavLink>
                        </td>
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
                          <div className="d-flex gap-2 flex-wrap">
                            <button
                              className="btn btn-sm btn-outline-primary"
                              data-bs-toggle="modal"
                              data-bs-target={`#applicationModal-${app.id}`}
                            >
                              View
                            </button>
                            {app.status !== "Shortlisted" && (
                              <button
                                className="btn btn-sm btn-outline-success"
                                onClick={() =>
                                  handleStatusChange(app.id, "Shortlisted")
                                }
                              >
                                Shortlist
                              </button>
                            )}
                            {app.status !== "Rejected" && (
                              <button
                                className="btn btn-sm btn-outline-danger"
                                onClick={() =>
                                  handleStatusChange(app.id, "Rejected")
                                }
                              >
                                Reject
                              </button>
                            )}
                            <a
                              href={app.resumeUrl}
                              className="btn btn-sm btn-outline-secondary"
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              Resume
                            </a>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
          {getFilteredAndSortedApplications().length > 0 && (
            <div className="card-footer bg-light">
              <nav aria-label="Applications pagination">
                <ul className="pagination pagination-sm justify-content-center mb-0">
                  <li className="page-item disabled">
                    <a className="page-link" href="#" tabIndex="-1">
                      Previous
                    </a>
                  </li>
                  <li className="page-item active">
                    <a className="page-link" href="#">
                      1
                    </a>
                  </li>
                  <li className="page-item">
                    <a className="page-link" href="#">
                      2
                    </a>
                  </li>
                  <li className="page-item">
                    <a className="page-link" href="#">
                      3
                    </a>
                  </li>
                  <li className="page-item">
                    <a className="page-link" href="#">
                      Next
                    </a>
                  </li>
                </ul>
              </nav>
            </div>
          )}
        </div>
      </div>

      {/* Application Detail Modals */}
      {applications.map((app) => (
        <div
          key={app.id}
          className="modal fade"
          id={`applicationModal-${app.id}`}
          tabIndex="-1"
        >
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">{app.candidate}'s Application</h5>
                <button
                  type="button"
                  className="btn-close"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                ></button>
              </div>
              <div className="modal-body">
                <div className="row mb-4">
                  <div className="col-md-6">
                    <h6>Candidate Details</h6>
                    <p>
                      <strong>Name:</strong> {app.candidate}
                    </p>
                    <p>
                      <strong>Email:</strong> {app.candidateEmail}
                    </p>
                    <a
                      href={app.resumeUrl}
                      className="btn btn-sm btn-primary"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View Resume
                    </a>
                  </div>
                  <div className="col-md-6">
                    <h6>Application Details</h6>
                    <p>
                      <strong>Job Title:</strong> {app.jobTitle}
                    </p>
                    <p>
                      <strong>Applied:</strong> {formatDate(app.applied)}
                    </p>
                    <p>
                      <strong>Status:</strong>{" "}
                      <span
                        className={`badge ${getStatusBadgeClass(app.status)}`}
                      >
                        {app.status}
                      </span>
                    </p>
                  </div>
                </div>
                <div className="mb-3">
                  <h6>Cover Letter</h6>
                  <div className="border p-3 bg-light rounded">
                    {app.coverLetter}
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  data-bs-dismiss="modal"
                >
                  Close
                </button>
                {app.status !== "Shortlisted" && (
                  <button
                    type="button"
                    className="btn btn-success"
                    onClick={() => {
                      handleStatusChange(app.id, "Shortlisted");
                      document
                        .querySelector(`#applicationModal-${app.id} .btn-close`)
                        .click();
                    }}
                  >
                    Shortlist Candidate
                  </button>
                )}
                {app.status !== "Rejected" && (
                  <button
                    type="button"
                    className="btn btn-danger"
                    onClick={() => {
                      handleStatusChange(app.id, "Rejected");
                      document
                        .querySelector(`#applicationModal-${app.id} .btn-close`)
                        .click();
                    }}
                  >
                    Reject Application
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ManageApplications;
