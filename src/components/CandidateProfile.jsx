import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./CandidateProfile.css";

const CandidateProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock data - in a real app, you would fetch this based on the id
  const candidate = {
    id: 101,
    name: "Rahul Sharma",
    email: "rahul.sharma@example.com",
    phone: "+91 9876543210",
    profilePhoto: "/images/profile.png",
    appliedJobs: [
      {
        id: 1,
        title: "Frontend Developer (React)",
        applied: "2023-06-18T14:30:00",
        status: "New",
      },
    ],
    basicInfo: {
      dob: "1990-01-01",
      gender: "Male",
      location: { city: "Mumbai", state: "Maharashtra", country: "India" },
      currentAddress: "123 Main Street, Mumbai",
    },
    education: [
      {
        degree: "B.Tech Computer Science",
        field: "Computer Science",
        institute: "IIT Bombay",
        startYear: "2015",
        endYear: "2019",
        grade: "8.5 CGPA",
      },
    ],
    workExperience: [
      {
        title: "Frontend Developer",
        company: "Tech Solutions Inc.",
        location: "Bangalore",
        startDate: "2020-06-01",
        endDate: "2023-05-31",
        currentlyWorking: false,
        description: "Developed React applications and maintained codebase",
      },
    ],
    skills: {
      technical: [
        { name: "JavaScript", level: "Expert" },
        { name: "React", level: "Expert" },
      ],
      soft: [{ name: "Communication", level: "Advanced" }],
    },
    certifications: [
      {
        name: "AWS Certified Developer",
        organization: "Amazon Web Services",
        issueDate: "2022-01-15",
        expiryDate: "2025-01-15",
      },
    ],
    resumeUrl: "#",
    socialLinks: {
      linkedIn: "linkedin.com/in/rahulsharma",
    },
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div className="candidate-profile">
      <div className="container py-4">
        <div className="card">
          <div className="card-header bg-light">
            <div className="d-flex justify-content-between align-items-center">
              <h2 className="mb-0">Candidate Profile</h2>
              <button
                className="btn btn-outline-secondary"
                onClick={() => navigate(-1)}
              >
                Back to Applications
              </button>
            </div>
          </div>

          <div className="card-body">
            <div className="row">
              {/* Left Column - Basic Info */}
              <div className="col-md-4">
                <div className="text-center mb-4">
                  <img
                    src={candidate.profilePhoto}
                    alt="Profile"
                    className="profile-img rounded-circle mb-3"
                  />
                  <h3>{candidate.name}</h3>
                  <p className="text-muted">
                    {candidate.basicInfo.location.city},{" "}
                    {candidate.basicInfo.location.country}
                  </p>
                </div>

                <div className="card mb-4">
                  <div className="card-header">
                    <h5 className="mb-0">Contact Information</h5>
                  </div>
                  <div className="card-body">
                    <p>
                      <i className="bi bi-envelope me-2"></i>
                      {candidate.email}
                    </p>
                    {candidate.phone && (
                      <p>
                        <i className="bi bi-phone me-2"></i>
                        {candidate.phone}
                      </p>
                    )}
                    {candidate.socialLinks.linkedIn && (
                      <p>
                        <i className="bi bi-linkedin me-2"></i>
                        <a
                          href={`https://${candidate.socialLinks.linkedIn}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {candidate.socialLinks.linkedIn}
                        </a>
                      </p>
                    )}
                  </div>
                </div>

                <div className="card mb-4">
                  <div className="card-header">
                    <h5 className="mb-0">Skills</h5>
                  </div>
                  <div className="card-body">
                    <h6>Technical Skills</h6>
                    <div className="d-flex flex-wrap gap-2 mb-3">
                      {candidate.skills.technical.map((skill, index) => (
                        <span key={index} className="badge bg-primary">
                          {skill.name} ({skill.level})
                        </span>
                      ))}
                    </div>

                    <h6>Soft Skills</h6>
                    <div className="d-flex flex-wrap gap-2">
                      {candidate.skills.soft.map((skill, index) => (
                        <span key={index} className="badge bg-secondary">
                          {skill.name} ({skill.level})
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="d-grid gap-2">
                  <a
                    href={candidate.resumeUrl}
                    className="btn btn-primary"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <i className="bi bi-download me-2"></i>Download Resume
                  </a>
                  <button className="btn btn-outline-success">
                    <i className="bi bi-envelope me-2"></i>Contact Candidate
                  </button>
                </div>
              </div>

              {/* Right Column - Detailed Info */}
              <div className="col-md-8">
                <div className="card mb-4">
                  <div className="card-header">
                    <h5 className="mb-0">About</h5>
                  </div>
                  <div className="card-body">
                    <div className="row">
                      <div className="col-md-6 mb-3">
                        <h6>Date of Birth</h6>
                        <p>{candidate.basicInfo.dob}</p>
                      </div>
                      <div className="col-md-6 mb-3">
                        <h6>Gender</h6>
                        <p>{candidate.basicInfo.gender}</p>
                      </div>
                    </div>
                    <div className="mb-3">
                      <h6>Current Address</h6>
                      <p>{candidate.basicInfo.currentAddress}</p>
                    </div>
                  </div>
                </div>

                <div className="card mb-4">
                  <div className="card-header">
                    <h5 className="mb-0">Education</h5>
                  </div>
                  <div className="card-body">
                    {candidate.education.map((edu, index) => (
                      <div key={index} className="mb-4">
                        <h5>{edu.degree}</h5>
                        <p className="text-muted">{edu.institute}</p>
                        <p>
                          {edu.startYear} - {edu.endYear} | {edu.grade}
                        </p>
                        <p>{edu.field}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="card mb-4">
                  <div className="card-header">
                    <h5 className="mb-0">Work Experience</h5>
                  </div>
                  <div className="card-body">
                    {candidate.workExperience.map((exp, index) => (
                      <div key={index} className="mb-4">
                        <h5>{exp.title}</h5>
                        <p className="text-muted">
                          {exp.company}, {exp.location}
                        </p>
                        <p>
                          {formatDate(exp.startDate)} -{" "}
                          {exp.currentlyWorking
                            ? "Present"
                            : formatDate(exp.endDate)}
                        </p>
                        <p>{exp.description}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="card mb-4">
                  <div className="card-header">
                    <h5 className="mb-0">Certifications</h5>
                  </div>
                  <div className="card-body">
                    {candidate.certifications.map((cert, index) => (
                      <div key={index} className="mb-3">
                        <h6>{cert.name}</h6>
                        <p className="text-muted">{cert.organization}</p>
                        <p>
                          Issued: {formatDate(cert.issueDate)} |
                          {cert.expiryDate &&
                            ` Expires: ${formatDate(cert.expiryDate)}`}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="card">
                  <div className="card-header">
                    <h5 className="mb-0">Application Details</h5>
                  </div>
                  <div className="card-body">
                    <h5>{candidate.appliedJobs[0].title}</h5>
                    <p>
                      Applied on: {formatDate(candidate.appliedJobs[0].applied)}
                    </p>
                    <p>
                      Status:{" "}
                      <span className="badge bg-info">
                        {candidate.appliedJobs[0].status}
                      </span>
                    </p>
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

export default CandidateProfile;
