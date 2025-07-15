import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./JobDetails.css";

const JobDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [jobData, setJobData] = useState(null);
  const [formData, setFormData] = useState({});
  const [newSkill, setNewSkill] = useState("");

  // Mock data - in a real app, this would come from an API
  const mockJobs = [
    {
      id: 1,
      title: "Frontend Developer (React)",
      type: "Full-time",
      category: "Engineering",
      openings: 2,
      experience: "3-5 years",
      deadline: "2023-07-15",
      city: "Bangalore",
      state: "Karnataka",
      country: "India",
      isRemote: false,
      workType: "On-site",
      description:
        "We are looking for a skilled React developer to join our frontend team. You will be responsible for building user interfaces and implementing features for our web applications.",
      responsibilities:
        "Develop new user-facing features\nBuild reusable components and front-end libraries\nOptimize components for maximum performance\nCollaborate with designers and backend developers",
      requiredSkills: ["React", "JavaScript", "HTML5", "CSS3", "Redux"],
      preferredSkills: ["TypeScript", "GraphQL", "Jest"],
      qualifications:
        "Bachelor's degree in Computer Science or related field\n3+ years of experience with React\nStrong proficiency in JavaScript",
      minSalary: "800000",
      maxSalary: "1200000",
      payType: "Annually",
      showSalary: true,
      posted: "2023-06-15",
      status: "Active",
      applicants: 8,
    },
    {
      id: 2,
      title: "UX Designer",
      type: "Full-time",
      category: "Design",
      openings: 1,
      experience: "2-4 years",
      deadline: "2023-07-10",
      city: "Mumbai",
      state: "Maharashtra",
      country: "India",
      isRemote: true,
      workType: "Remote",
      description:
        "We're seeking a creative UX Designer to design amazing user experiences for our digital products.",
      responsibilities:
        "Create user flows, wireframes and prototypes\nConduct user research and usability testing\nCollaborate with product managers and developers",
      requiredSkills: ["Figma", "User Research", "Wireframing", "Prototyping"],
      preferredSkills: ["UI Design", "Illustration", "Animation"],
      qualifications:
        "2+ years of UX design experience\nPortfolio demonstrating design skills\nExperience with design tools like Figma or Sketch",
      minSalary: "600000",
      maxSalary: "900000",
      payType: "Annually",
      showSalary: true,
      posted: "2023-06-10",
      status: "Active",
      applicants: 5,
    },
  ];

  useEffect(() => {
    // Fetch job data based on ID
    const job = mockJobs.find((job) => job.id === parseInt(id));
    if (job) {
      setJobData(job);
      setFormData(job);
    } else {
      navigate("/employer-dashboard");
    }
  }, [id, navigate]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleAddSkill = (field) => {
    if (newSkill.trim() && !formData[field].includes(newSkill.trim())) {
      setFormData((prev) => ({
        ...prev,
        [field]: [...prev[field], newSkill.trim()],
      }));
      setNewSkill("");
    }
  };

  const handleRemoveSkill = (field, index) => {
    setFormData((prev) => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index),
    }));
  };

  const handleSave = () => {
    // In a real app, you would make an API call to save the changes
    console.log("Saving changes:", formData);
    setJobData(formData);
    setIsEditing(false);
    // Show success message
  };

  const handleCancel = () => {
    setFormData(jobData);
    setIsEditing(false);
  };

  const formatDate = (dateString) => {
    const options = { day: "numeric", month: "short", year: "numeric" };
    return new Date(dateString).toLocaleDateString("en-US", options);
  };

  if (!jobData) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="job-details-container">
      <div className="container py-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2>Job Details</h2>
          <button
            className="btn btn-outline-secondary"
            onClick={() => navigate("/employer-dashboard")}
          >
            Back to Dashboard
          </button>
        </div>

        <div className="card mb-4">
          <div className="card-header bg-light d-flex justify-content-between align-items-center">
            <h5 className="mb-0">Basic Information</h5>
            {!isEditing && (
              <button
                className="btn btn-outline-primary btn-sm"
                onClick={() => setIsEditing(true)}
              >
                Edit Job
              </button>
            )}
          </div>
          <div className="card-body">
            {isEditing ? (
              <div className="row">
                <div className="col-md-12 mb-3">
                  <label className="form-label">Job Title</label>
                  <input
                    type="text"
                    className="form-control"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label">Job Type</label>
                  <select
                    className="form-select"
                    name="type"
                    value={formData.type}
                    onChange={handleInputChange}
                  >
                    <option value="Full-time">Full-time</option>
                    <option value="Part-time">Part-time</option>
                    <option value="Freelance">Freelance</option>
                    <option value="Internship">Internship</option>
                    <option value="Remote">Remote</option>
                    <option value="Hybrid">Hybrid</option>
                  </select>
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label">Job Category</label>
                  <select
                    className="form-select"
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                  >
                    <option value="Engineering">Engineering</option>
                    <option value="Sales">Sales</option>
                    <option value="Marketing">Marketing</option>
                    <option value="Design">Design</option>
                    <option value="Product">Product</option>
                    <option value="Operations">Operations</option>
                    <option value="HR">HR</option>
                    <option value="Finance">Finance</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div className="col-md-4 mb-3">
                  <label className="form-label">Openings</label>
                  <input
                    type="number"
                    className="form-control"
                    name="openings"
                    value={formData.openings}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="col-md-4 mb-3">
                  <label className="form-label">Experience</label>
                  <input
                    type="text"
                    className="form-control"
                    name="experience"
                    value={formData.experience}
                    onChange={handleInputChange}
                    placeholder="e.g., 3-5 years"
                  />
                </div>
                <div className="col-md-4 mb-3">
                  <label className="form-label">Deadline</label>
                  <input
                    type="date"
                    className="form-control"
                    name="deadline"
                    value={formData.deadline}
                    onChange={handleInputChange}
                  />
                </div>
              </div>
            ) : (
              <div className="row">
                <div className="col-md-12">
                  <h3>{jobData.title}</h3>
                  <div className="d-flex flex-wrap gap-2 mb-3">
                    <span className="badge bg-primary">{jobData.type}</span>
                    <span className="badge bg-secondary">
                      {jobData.category}
                    </span>
                    {jobData.isRemote && (
                      <span className="badge bg-success">Remote</span>
                    )}
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="text-muted">Openings</div>
                  <div>{jobData.openings}</div>
                </div>
                <div className="col-md-4">
                  <div className="text-muted">Experience</div>
                  <div>{jobData.experience}</div>
                </div>
                <div className="col-md-4">
                  <div className="text-muted">Deadline</div>
                  <div>{formatDate(jobData.deadline)}</div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="card mb-4">
          <div className="card-header bg-light">
            <h5 className="mb-0">Location</h5>
          </div>
          <div className="card-body">
            {isEditing ? (
              <div className="row">
                <div className="col-md-4 mb-3">
                  <label className="form-label">City</label>
                  <input
                    type="text"
                    className="form-control"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    disabled={formData.isRemote}
                  />
                </div>
                <div className="col-md-4 mb-3">
                  <label className="form-label">State</label>
                  <input
                    type="text"
                    className="form-control"
                    name="state"
                    value={formData.state}
                    onChange={handleInputChange}
                    disabled={formData.isRemote}
                  />
                </div>
                <div className="col-md-4 mb-3">
                  <label className="form-label">Country</label>
                  <input
                    type="text"
                    className="form-control"
                    name="country"
                    value={formData.country}
                    onChange={handleInputChange}
                    disabled={formData.isRemote}
                  />
                </div>
                <div className="col-md-12 mb-3">
                  <div className="form-check">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id="isRemote"
                      name="isRemote"
                      checked={formData.isRemote}
                      onChange={handleInputChange}
                    />
                    <label className="form-check-label" htmlFor="isRemote">
                      This is a remote position
                    </label>
                  </div>
                </div>
              </div>
            ) : (
              <div>
                {jobData.isRemote ? (
                  <div>This is a remote position</div>
                ) : (
                  <div>
                    {[jobData.city, jobData.state, jobData.country]
                      .filter(Boolean)
                      .join(", ")}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="card mb-4">
          <div className="card-header bg-light">
            <h5 className="mb-0">Job Description</h5>
          </div>
          <div className="card-body">
            {isEditing ? (
              <div>
                <div className="mb-3">
                  <label className="form-label">Description</label>
                  <textarea
                    className="form-control"
                    name="description"
                    rows="5"
                    value={formData.description}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Responsibilities</label>
                  <textarea
                    className="form-control"
                    name="responsibilities"
                    rows="5"
                    value={formData.responsibilities}
                    onChange={handleInputChange}
                    placeholder="One responsibility per line"
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Qualifications</label>
                  <textarea
                    className="form-control"
                    name="qualifications"
                    rows="5"
                    value={formData.qualifications}
                    onChange={handleInputChange}
                    placeholder="One qualification per line"
                  />
                </div>
              </div>
            ) : (
              <div>
                <h6>Description</h6>
                <p style={{ whiteSpace: "pre-line" }}>{jobData.description}</p>

                <h6 className="mt-4">Responsibilities</h6>
                <ul>
                  {jobData.responsibilities
                    .split("\n")
                    .filter((line) => line.trim())
                    .map((line, i) => (
                      <li key={i}>{line}</li>
                    ))}
                </ul>

                <h6 className="mt-4">Qualifications</h6>
                <ul>
                  {jobData.qualifications
                    .split("\n")
                    .filter((line) => line.trim())
                    .map((line, i) => (
                      <li key={i}>{line}</li>
                    ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        <div className="card mb-4">
          <div className="card-header bg-light">
            <h5 className="mb-0">Skills</h5>
          </div>
          <div className="card-body">
            {isEditing ? (
              <div>
                <div className="mb-3">
                  <label className="form-label">Required Skills</label>
                  <div className="input-group mb-2">
                    <input
                      type="text"
                      className="form-control"
                      value={newSkill}
                      onChange={(e) => setNewSkill(e.target.value)}
                      placeholder="Add required skill"
                    />
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => handleAddSkill("requiredSkills")}
                    >
                      Add
                    </button>
                  </div>
                  <div className="d-flex flex-wrap gap-2">
                    {formData.requiredSkills.map((skill, index) => (
                      <span key={index} className="badge bg-primary">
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
                <div className="mb-3">
                  <label className="form-label">Preferred Skills</label>
                  <div className="input-group mb-2">
                    <input
                      type="text"
                      className="form-control"
                      value={newSkill}
                      onChange={(e) => setNewSkill(e.target.value)}
                      placeholder="Add preferred skill"
                    />
                    <button
                      type="button"
                      className="btn btn-outline-primary"
                      onClick={() => handleAddSkill("preferredSkills")}
                    >
                      Add
                    </button>
                  </div>
                  <div className="d-flex flex-wrap gap-2">
                    {formData.preferredSkills.map((skill, index) => (
                      <span key={index} className="badge bg-secondary">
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
              </div>
            ) : (
              <div>
                <h6>Required Skills</h6>
                <div className="d-flex flex-wrap gap-2 mb-3">
                  {jobData.requiredSkills.length > 0 ? (
                    jobData.requiredSkills.map((skill, index) => (
                      <span key={index} className="badge bg-primary">
                        {skill}
                      </span>
                    ))
                  ) : (
                    <span className="text-muted">
                      No required skills specified
                    </span>
                  )}
                </div>

                <h6>Preferred Skills</h6>
                <div className="d-flex flex-wrap gap-2">
                  {jobData.preferredSkills.length > 0 ? (
                    jobData.preferredSkills.map((skill, index) => (
                      <span key={index} className="badge bg-secondary">
                        {skill}
                      </span>
                    ))
                  ) : (
                    <span className="text-muted">
                      No preferred skills specified
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="card mb-4">
          <div className="card-header bg-light">
            <h5 className="mb-0">Compensation</h5>
          </div>
          <div className="card-body">
            {isEditing ? (
              <div>
                <div className="form-check mb-3">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    id="showSalary"
                    name="showSalary"
                    checked={formData.showSalary}
                    onChange={handleInputChange}
                  />
                  <label className="form-check-label" htmlFor="showSalary">
                    Include salary information
                  </label>
                </div>
                {formData.showSalary && (
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Minimum Salary (₹)</label>
                      <input
                        type="number"
                        className="form-control"
                        name="minSalary"
                        value={formData.minSalary}
                        onChange={handleInputChange}
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Maximum Salary (₹)</label>
                      <input
                        type="number"
                        className="form-control"
                        name="maxSalary"
                        value={formData.maxSalary}
                        onChange={handleInputChange}
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">Pay Type</label>
                      <select
                        className="form-select"
                        name="payType"
                        value={formData.payType}
                        onChange={handleInputChange}
                      >
                        <option value="Monthly">Monthly</option>
                        <option value="Annually">Annually</option>
                        <option value="Hourly">Hourly</option>
                      </select>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div>
                {jobData.showSalary ? (
                  <div>
                    <strong>Salary Range:</strong> ₹{jobData.minSalary} - ₹
                    {jobData.maxSalary} {jobData.payType}
                  </div>
                ) : (
                  <div className="text-muted">Salary not disclosed</div>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="card">
          <div className="card-header bg-light">
            <h5 className="mb-0">Job Status</h5>
          </div>
          <div className="card-body">
            <div className="row">
              <div className="col-md-4">
                <div className="text-muted">Status</div>
                <span
                  className={`badge ${
                    jobData.status === "Active" ? "bg-success" : "bg-secondary"
                  }`}
                >
                  {jobData.status}
                </span>
              </div>
              <div className="col-md-4">
                <div className="text-muted">Posted On</div>
                <div>{formatDate(jobData.posted)}</div>
              </div>
              <div className="col-md-4">
                <div className="text-muted">Applicants</div>
                <div>{jobData.applicants}</div>
              </div>
            </div>
          </div>
        </div>

        {isEditing && (
          <div className="d-flex justify-content-end gap-2 mt-4">
            <button
              className="btn btn-outline-secondary"
              onClick={handleCancel}
            >
              Cancel
            </button>
            <button className="btn btn-primary" onClick={handleSave}>
              Save Changes
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default JobDetails;
