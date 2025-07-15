import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./PostJob.css";

const PostJob = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [jobData, setJobData] = useState({
    // Job Basics
    title: "",
    type: "Full-time",
    category: "",
    openings: 1,
    experience: "",
    deadline: "",

    // Job Location
    city: "",
    state: "",
    country: "",
    isRemote: false,
    workType: "On-site",

    // Job Description
    description: "",
    responsibilities: "",
    requiredSkills: [],
    preferredSkills: [],
    qualifications: "",

    // Compensation
    minSalary: "",
    maxSalary: "",
    payType: "Monthly",
    showSalary: false,

    // Preview
    previewMode: false,
  });

  const [newSkill, setNewSkill] = useState("");

  const jobTypes = [
    "Full-time",
    "Part-time",
    "Freelance",
    "Internship",
    "Remote",
    "Hybrid",
  ];
  const jobCategories = [
    "Engineering",
    "Sales",
    "Marketing",
    "Design",
    "Product",
    "Operations",
    "HR",
    "Finance",
    "Other",
  ];
  const payTypes = ["Monthly", "Annually", "Hourly"];
  const workTypes = ["On-site", "Remote", "Hybrid"];

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setJobData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleAddSkill = (field) => {
    if (newSkill.trim() && !jobData[field].includes(newSkill.trim())) {
      setJobData((prev) => ({
        ...prev,
        [field]: [...prev[field], newSkill.trim()],
      }));
      setNewSkill("");
    }
  };

  const handleRemoveSkill = (field, index) => {
    setJobData((prev) => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (step < 4) {
      setStep(step + 1);
    } else {
      // Submit the job post to your backend API
      console.log("Job posted:", jobData);
      navigate("/employer-dashboard");
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const togglePreview = () => {
    setJobData((prev) => ({ ...prev, previewMode: !prev.previewMode }));
  };

  return (
    <div className="post-job-container">
      <div className="container py-4">
        <div className="post-job-header mb-4">
          <h2>Post a New Job</h2>
          <div className="progress-bar">
            {[1, 2, 3, 4].map((stepNumber) => (
              <React.Fragment key={stepNumber}>
                <div
                  className={`progress-step ${
                    step >= stepNumber ? "active" : ""
                  }`}
                >
                  <span>{stepNumber}</span>
                  <small>
                    {stepNumber === 1 && "Job Basics"}
                    {stepNumber === 2 && "Location"}
                    {stepNumber === 3 && "Details"}
                    {stepNumber === 4 && "Compensation"}
                  </small>
                </div>
                {stepNumber < 4 && (
                  <div className="progress-arrow">
                    <i className="bi bi-chevron-right"></i>
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Step 1: Job Basics */}
          {step === 1 && (
            <div className="card mb-4">
              <div className="card-header bg-secondary">
                <h5 className="text-white">Job Basics</h5>
              </div>
              <div className="card-body">
                <div className="row mb-3">
                  <div className="col-md-12">
                    <div className="form-group">
                      <label className="form-label required">Job Title</label>
                      <input
                        type="text"
                        className="form-control"
                        name="title"
                        value={jobData.title}
                        onChange={handleInputChange}
                        placeholder="e.g., Frontend Developer"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="row mb-3">
                  <div className="col-md-6">
                    <div className="form-group">
                      <label className="form-label required">Job Type</label>
                      <select
                        className="form-select"
                        name="type"
                        value={jobData.type}
                        onChange={handleInputChange}
                        required
                      >
                        {jobTypes.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-group">
                      <label className="form-label required">
                        Job Category
                      </label>
                      <select
                        className="form-select"
                        name="category"
                        value={jobData.category}
                        onChange={handleInputChange}
                        required
                      >
                        <option value="">Select category</option>
                        {jobCategories.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                <div className="row mb-3">
                  <div className="col-md-4">
                    <div className="form-group">
                      <label className="form-label required">
                        Number of Openings
                      </label>
                      <input
                        type="number"
                        className="form-control"
                        name="openings"
                        value={jobData.openings}
                        onChange={handleInputChange}
                        min="1"
                        required
                      />
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="form-group">
                      <label className="form-label required">
                        Experience (Years)
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        name="experience"
                        value={jobData.experience}
                        onChange={handleInputChange}
                        placeholder="e.g., 3-5 years"
                        required
                      />
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="form-group">
                      <label className="form-label required">
                        Application Deadline
                      </label>
                      <input
                        type="date"
                        className="form-control"
                        name="deadline"
                        value={jobData.deadline}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Job Location */}
          {step === 2 && (
            <div className="card mb-4">
              <div className="card-header bg-secondary">
                <h5 className="text-white">Job Location</h5>
              </div>
              <div className="card-body">
                <div className="row mb-3">
                  <div className="col-md-4">
                    <div className="form-group">
                      <label className="form-label">City</label>
                      <input
                        type="text"
                        className="form-control"
                        name="city"
                        value={jobData.city}
                        onChange={handleInputChange}
                        disabled={jobData.isRemote}
                        placeholder="e.g., Mumbai"
                      />
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="form-group">
                      <label className="form-label">State/Province</label>
                      <input
                        type="text"
                        className="form-control"
                        name="state"
                        value={jobData.state}
                        onChange={handleInputChange}
                        disabled={jobData.isRemote}
                        placeholder="e.g., Maharashtra"
                      />
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="form-group">
                      <label className="form-label">Country</label>
                      <input
                        type="text"
                        className="form-control"
                        name="country"
                        value={jobData.country}
                        onChange={handleInputChange}
                        disabled={jobData.isRemote}
                        placeholder="India"
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group form-check mb-3">
                  <input
                    type="checkbox"
                    className="form-check-input"
                    id="isRemote"
                    name="isRemote"
                    checked={jobData.isRemote}
                    onChange={handleInputChange}
                  />
                  <label className="form-check-label" htmlFor="isRemote">
                    This is a remote position
                  </label>
                </div>

                <div className="form-group">
                  <label className="form-label">Work Type</label>
                  <div className="btn-group w-100" role="group">
                    {workTypes.map((type) => (
                      <React.Fragment key={type}>
                        <input
                          type="radio"
                          className="btn-check"
                          name="workType"
                          id={`workType-${type}`}
                          value={type}
                          checked={jobData.workType === type}
                          onChange={handleInputChange}
                        />
                        <label
                          className={`btn btn-outline-primary ${
                            jobData.workType === type ? "active" : ""
                          }`}
                          htmlFor={`workType-${type}`}
                        >
                          {type}
                        </label>
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Job Description */}
          {step === 3 && (
            <div className="card mb-4">
              <div className="card-header bg-secondary">
                <h5 className="text-white">Job Description</h5>
              </div>
              <div className="card-body">
                <div className="form-group mb-3">
                  <label className="form-label required">Job Description</label>
                  <textarea
                    className="form-control"
                    name="description"
                    value={jobData.description}
                    onChange={handleInputChange}
                    rows="5"
                    required
                  />
                </div>

                <div className="form-group mb-3">
                  <label className="form-label required">
                    Responsibilities
                  </label>
                  <textarea
                    className="form-control"
                    name="responsibilities"
                    value={jobData.responsibilities}
                    onChange={handleInputChange}
                    rows="5"
                    placeholder="List key responsibilities (one per line)"
                    required
                  />
                </div>

                <div className="form-group mb-3">
                  <label className="form-label required">Required Skills</label>
                  <div className="skills-input mb-2">
                    <div className="input-group">
                      <input
                        type="text"
                        className="form-control"
                        value={newSkill}
                        onChange={(e) => setNewSkill(e.target.value)}
                        placeholder="Add required skills"
                      />
                      <button
                        type="button"
                        className="btn btn-primary"
                        onClick={() => handleAddSkill("requiredSkills")}
                      >
                        Add
                      </button>
                    </div>
                  </div>
                  <div className="skills-tags">
                    {jobData.requiredSkills.map((skill, index) => (
                      <span key={index} className="badge bg-primary me-2 mb-2">
                        {skill}
                        <button
                          type="button"
                          className="btn-close btn-close-white ms-2"
                          onClick={() =>
                            handleRemoveSkill("requiredSkills", index)
                          }
                          aria-label="Remove"
                        />
                      </span>
                    ))}
                  </div>
                </div>

                <div className="form-group mb-3">
                  <label className="form-label">
                    Preferred Skills (Optional)
                  </label>
                  <div className="skills-input mb-2">
                    <div className="input-group">
                      <input
                        type="text"
                        className="form-control"
                        value={newSkill}
                        onChange={(e) => setNewSkill(e.target.value)}
                        placeholder="Add preferred skills"
                      />
                      <button
                        type="button"
                        className="btn btn-outline-primary"
                        onClick={() => handleAddSkill("preferredSkills")}
                      >
                        Add
                      </button>
                    </div>
                  </div>
                  <div className="skills-tags">
                    {jobData.preferredSkills.map((skill, index) => (
                      <span
                        key={index}
                        className="badge bg-secondary me-2 mb-2"
                      >
                        {skill}
                        <button
                          type="button"
                          className="btn-close btn-close-white ms-2"
                          onClick={() =>
                            handleRemoveSkill("preferredSkills", index)
                          }
                          aria-label="Remove"
                        />
                      </span>
                    ))}
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label required">
                    Minimum Qualifications
                  </label>
                  <textarea
                    className="form-control"
                    name="qualifications"
                    value={jobData.qualifications}
                    onChange={handleInputChange}
                    rows="5"
                    placeholder="List minimum qualifications (one per line)"
                    required
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Compensation */}
          {step === 4 && (
            <div className="card mb-4">
              <div className="card-header bg-secondary">
                <h5 className="text-white">Compensation</h5>
              </div>
              <div className="card-body">
                <div className="form-group form-check mb-3">
                  <input
                    type="checkbox"
                    className="form-check-input"
                    id="showSalary"
                    name="showSalary"
                    checked={jobData.showSalary}
                    onChange={handleInputChange}
                  />
                  <label className="form-check-label" htmlFor="showSalary">
                    Include salary information (recommended)
                  </label>
                </div>

                {jobData.showSalary && (
                  <div className="row">
                    <div className="col-md-6">
                      <div className="form-group mb-3">
                        <label className="form-label">Minimum Salary</label>
                        <div className="input-group">
                          <span className="input-group-text">₹</span>
                          <input
                            type="number"
                            className="form-control"
                            name="minSalary"
                            value={jobData.minSalary}
                            onChange={handleInputChange}
                            placeholder="e.g., 50000"
                          />
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-group mb-3">
                        <label className="form-label">Maximum Salary</label>
                        <div className="input-group">
                          <span className="input-group-text">₹</span>
                          <input
                            type="number"
                            className="form-control"
                            name="maxSalary"
                            value={jobData.maxSalary}
                            onChange={handleInputChange}
                            placeholder="e.g., 80000"
                          />
                        </div>
                      </div>
                    </div>
                    <div className="col-md-12">
                      <div className="form-group">
                        <label className="form-label">Pay Type</label>
                        <select
                          className="form-select"
                          name="payType"
                          value={jobData.payType}
                          onChange={handleInputChange}
                        >
                          {payTypes.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="d-flex justify-content-between mt-4">
            {step > 1 ? (
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={handleBack}
              >
                Back
              </button>
            ) : (
              <div></div>
            )}

            {step < 4 ? (
              <button type="submit" className="btn btn-primary">
                Next
              </button>
            ) : (
              <div className="d-flex gap-2">
                <button
                  type="button"
                  className="btn btn-outline-primary"
                  onClick={togglePreview}
                >
                  {jobData.previewMode ? "Hide Preview" : "Preview Job Post"}
                </button>
                <button type="submit" className="btn btn-success">
                  Post Job
                </button>
              </div>
            )}
          </div>
        </form>

        {/* Preview Modal */}
        {jobData.previewMode && (
          <div
            className="modal fade show d-block"
            tabIndex="-1"
            style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
          >
            <div className="modal-dialog modal-lg">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">Job Post Preview</h5>
                  <button
                    type="button"
                    className="btn-close"
                    onClick={togglePreview}
                  />
                </div>
                <div className="modal-body">
                  <div className="card mb-3">
                    <div className="card-body">
                      <h3>{jobData.title || "Job Title"}</h3>
                      <div className="d-flex flex-wrap gap-2 mb-3">
                        <span className="badge bg-primary">{jobData.type}</span>
                        {jobData.category && (
                          <span className="badge bg-secondary">
                            {jobData.category}
                          </span>
                        )}
                        {jobData.workType && (
                          <span className="badge bg-info text-dark">
                            {jobData.workType}
                          </span>
                        )}
                        {jobData.isRemote && (
                          <span className="badge bg-success">Remote</span>
                        )}
                      </div>

                      <div className="row mb-3">
                        <div className="col-md-4">
                          <div className="text-muted">Openings</div>
                          <div>{jobData.openings}</div>
                        </div>
                        <div className="col-md-4">
                          <div className="text-muted">Experience</div>
                          <div>{jobData.experience || "Not specified"}</div>
                        </div>
                        <div className="col-md-4">
                          <div className="text-muted">Deadline</div>
                          <div>{jobData.deadline || "Not specified"}</div>
                        </div>
                      </div>

                      {!jobData.isRemote && (
                        <div className="mb-3">
                          <div className="text-muted">Location</div>
                          <div>
                            {[jobData.city, jobData.state, jobData.country]
                              .filter(Boolean)
                              .join(", ")}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="card mb-3">
                    <div className="card-body">
                      <h5>Job Description</h5>
                      <p style={{ whiteSpace: "pre-line" }}>
                        {jobData.description}
                      </p>
                    </div>
                  </div>

                  <div className="card mb-3">
                    <div className="card-body">
                      <h5>Responsibilities</h5>
                      <ul>
                        {jobData.responsibilities
                          .split("\n")
                          .filter((line) => line.trim())
                          .map((line, i) => (
                            <li key={i}>{line}</li>
                          ))}
                      </ul>
                    </div>
                  </div>

                  <div className="card mb-3">
                    <div className="card-body">
                      <h5>Skills</h5>
                      <div className="mb-3">
                        <h6>Required Skills</h6>
                        <div className="d-flex flex-wrap gap-2">
                          {jobData.requiredSkills.length > 0 ? (
                            jobData.requiredSkills.map((skill, i) => (
                              <span key={i} className="badge bg-primary">
                                {skill}
                              </span>
                            ))
                          ) : (
                            <span className="text-muted">Not specified</span>
                          )}
                        </div>
                      </div>
                      <div className="mb-3">
                        <h6>Preferred Skills</h6>
                        <div className="d-flex flex-wrap gap-2">
                          {jobData.preferredSkills.length > 0 ? (
                            jobData.preferredSkills.map((skill, i) => (
                              <span key={i} className="badge bg-secondary">
                                {skill}
                              </span>
                            ))
                          ) : (
                            <span className="text-muted">Not specified</span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="card">
                    <div className="card-body">
                      <h5>Compensation</h5>
                      {jobData.showSalary ? (
                        <div>
                          <div className="mb-2">
                            <strong>Salary Range:</strong> ₹{jobData.minSalary}{" "}
                            - ₹{jobData.maxSalary} {jobData.payType}
                          </div>
                        </div>
                      ) : (
                        <div className="text-muted">Not disclosed</div>
                      )}
                    </div>
                  </div>
                </div>
                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={togglePreview}
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => {
                      togglePreview();
                      handleSubmit({ preventDefault: () => {} });
                    }}
                  >
                    Post Job
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PostJob;
