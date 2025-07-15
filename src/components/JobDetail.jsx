import React from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import "./JobDetail.css";

const JobDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  // Sample job data - in a real app, this would come from an API
  const job = location.state
    ? location.state.job
    : {
        id: 1,
        title: "Technical Support Specialist",
        type: "FULL-TIME",
        salary: [15, 18],
        company: "Google Inc.",
        location: "Bengaluru, Karnataka",
        logo: "/images/google.png",
        postedDate: "2023-05-15",
        description: `
      <h3>About the Role</h3>
      <p>We are looking for a Technical Support Specialist to join our team and help provide exceptional support for Google's products and services to customers worldwide.</p>
      
      <h3>Key Responsibilities</h3>
      <ul>
        <li>Provide technical support for Google's suite of products</li>
        <li>Troubleshoot and resolve customer issues</li>
        <li>Document solutions for knowledge base</li>
        <li>Collaborate with engineering teams to escalate bugs</li>
        <li>Maintain high customer satisfaction ratings</li>
      </ul>
      
      <h3>Required Skills</h3>
      <ul>
        <li>2+ years experience in technical support</li>
        <li>Strong knowledge of Google Workspace</li>
        <li>Excellent troubleshooting skills</li>
        <li>Outstanding communication abilities</li>
        <li>Ability to explain technical concepts clearly</li>
      </ul>
    `,
        skills: ["Customer Support", "Troubleshooting", "Communication"],
        experience: "Mid",
        industry: "IT",
        remote: false,
        applicationDeadline: "2023-07-15",
        openings: 3,
        aboutCompany:
          "Google is a multinational technology company that specializes in Internet-related services and products, which include online advertising technologies, search engine, cloud computing, software, and hardware.",
        website: "https://www.google.com",
      };

  const [isSaved, setIsSaved] = useState(false);
  const [showApplyForm, setShowApplyForm] = useState(false);
  const [resume, setResume] = useState(null);

  const formatPostedDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "Yesterday";
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    return `${Math.floor(diffDays / 30)} months ago`;
  };

  const handleSaveJob = () => {
    setIsSaved(!isSaved);
    // In a real app, you would call an API here
  };

  const handleShareJob = () => {
    // In a real app, implement share functionality
    if (navigator.share) {
      navigator.share({
        title: job.title,
        text: `Check out this ${job.title} position at ${job.company}`,
        url: window.location.href,
      });
    } else {
      // Fallback for browsers that don't support Web Share API
      alert("Share this job: " + window.location.href);
    }
  };

  const handleApplyNow = () => {
    setShowApplyForm(true);
  };

  const handleResumeUpload = (e) => {
    setResume(e.target.files[0]);
  };

  const handleSubmitApplication = (e) => {
    e.preventDefault();
    // In a real app, submit to API
    alert("Application submitted successfully!");
    setShowApplyForm(false);
  };

  return (
    <section className="job-detail">
      <div className="container">
        <button className="back-button" onClick={() => navigate(-1)}>
          ← Back to Jobs
        </button>

        <div className="job-header">
          <div className="job-title-section">
            <h1>{job.title}</h1>
            <div className="company-info-header">
              <img
                src={job.logo}
                alt={job.company}
                className="company-logo-header"
              />
              <span>{job.company}</span>
            </div>
            <div className="job-meta">
              <span>
                <img src="/images/location.png" alt="Location" />
                {job.location} {job.remote && "(Remote)"}
              </span>
              <span>
                <img src="/images/full-time-job.png" alt="Job Type" />
                {job.type.replace("-", " ")}
              </span>
              <span>
                <img src="/images/salary.png" alt="Salary" />₹{job.salary[0]}L -
                ₹{job.salary[1]}L PA
              </span>
              <span>
                <img src="/images/time-left.png" alt="Posted Date" />
                Posted {formatPostedDate(job.postedDate)}
              </span>
            </div>
          </div>

          <div className="job-actions">
            <button
              className={`save-job ${isSaved ? "saved" : ""}`}
              onClick={handleSaveJob}
            >
              {isSaved ? "⭐ Saved" : "⭐ Save Job"}
            </button>
            <button className="share-job" onClick={handleShareJob}>
              🔗 Share
            </button>
            <button className="apply-now" onClick={handleApplyNow}>
              ✅ Apply Now
            </button>
          </div>
        </div>

        <div className="job-content">
          <div className="job-main">
            <div
              className="job-description"
              dangerouslySetInnerHTML={{ __html: job.description }}
            />

            <div className="how-to-apply">
              <h2>How to Apply</h2>
              {showApplyForm ? (
                <form onSubmit={handleSubmitApplication} className="apply-form">
                  <div className="form-group">
                    <label htmlFor="resume">
                      Upload Resume (PDF, DOC, DOCX)
                    </label>
                    <input
                      type="file"
                      id="resume"
                      accept=".pdf,.doc,.docx"
                      onChange={handleResumeUpload}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="cover-letter">
                      Cover Letter (Optional)
                    </label>
                    <textarea
                      id="cover-letter"
                      placeholder="Tell us why you're a good fit for this position..."
                    />
                  </div>
                  <button type="submit" className="submit-application">
                    Submit Application
                  </button>
                </form>
              ) : (
                <>
                  <p>
                    Click the "Apply Now" button to submit your application.
                  </p>
                  <button className="apply-now" onClick={handleApplyNow}>
                    ✅ Apply Now
                  </button>
                </>
              )}
            </div>
          </div>

          <div className="job-sidebar">
            <div className="job-details-box">
              <h3>Job Details</h3>
              <div className="detail-item">
                <span className="detail-icon">📍</span>
                <div>
                  <span className="detail-label">Location</span>
                  <span className="detail-value">
                    {job.location} {job.remote && "(Remote)"}
                  </span>
                </div>
              </div>
              <div className="detail-item">
                <span className="detail-icon">💼</span>
                <div>
                  <span className="detail-label">Job Type</span>
                  <span className="detail-value">
                    {job.type.replace("-", " ")}
                  </span>
                </div>
              </div>
              <div className="detail-item">
                <span className="detail-icon">💰</span>
                <div>
                  <span className="detail-label">Salary Range</span>
                  <span className="detail-value">
                    ₹{job.salary[0]}L - ₹{job.salary[1]}L PA
                  </span>
                </div>
              </div>
              <div className="detail-item">
                <span className="detail-icon">👤</span>
                <div>
                  <span className="detail-label">Experience</span>
                  <span className="detail-value">{job.experience} Level</span>
                </div>
              </div>
              <div className="detail-item">
                <span className="detail-icon">📆</span>
                <div>
                  <span className="detail-label">Posted Date</span>
                  <span className="detail-value">
                    {new Date(job.postedDate).toLocaleDateString()}
                  </span>
                </div>
              </div>
              <div className="detail-item">
                <span className="detail-icon">⏳</span>
                <div>
                  <span className="detail-label">Application Deadline</span>
                  <span className="detail-value">
                    {new Date(job.applicationDeadline).toLocaleDateString()}
                  </span>
                </div>
              </div>
              <div className="detail-item">
                <span className="detail-icon">🧑‍🤝‍🧑</span>
                <div>
                  <span className="detail-label">Openings</span>
                  <span className="detail-value">
                    {job.openings} position(s)
                  </span>
                </div>
              </div>
            </div>

            <div className="company-info-box">
              <h3>About {job.company}</h3>
              <div className="company-logo-sidebar">
                <img src={job.logo} alt={job.company} />
              </div>
              <p className="company-description">{job.aboutCompany}</p>
              <a
                href={job.website}
                target="_blank"
                rel="noopener noreferrer"
                className="company-website"
              >
                Visit Company Website
              </a>
              <button
                className="view-more-jobs"
                onClick={() => navigate(`/jobs?company=${job.company}`)}
              >
                View More Jobs from {job.company}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky apply button for mobile */}
      <div className="sticky-apply">
        <button className="apply-now" onClick={handleApplyNow}>
          ✅ Apply Now
        </button>
      </div>
    </section>
  );
};

export default JobDetail;
