import React from "react";
import "./AddJob.css";

const AddJob = () => {
  return (
    <section className="add-job">
      <div className="container">
        <div className="add-job-content">
          <div className="add-job-header">
            <h1>Post Job</h1>
            <p>
              Reach top talent by posting your job listing. Fill roles faster
              with the right candidates
            </p>
          </div>

          <form className="add-job-form">
            <div className="form-group">
              <label className="required-label">Job Title</label>
              <input type="text" placeholder="Ex. Sales Manager" />
            </div>

            <div className="form-group">
              <label>Job Description</label>
              <textarea rows="6" placeholder="Enter job description"></textarea>
            </div>

            <div className="form-group">
              <label className="required-label">Company Name</label>
              <input type="text" placeholder="Ex. Google" />
            </div>

            <div className="form-group">
              <label className="required-label">Location</label>
              <input type="text" placeholder="Enter location" />
            </div>

            <div className="form-group">
              <label className="required-label">Job Type</label>
              <div className="job-type-options">
                <label className="radio-label">
                  <input type="radio" name="jobType" value="PART-TIME" />
                  <span>PART-TIME</span>
                </label>
                <label className="radio-label">
                  <input type="radio" name="jobType" value="FULL-TIME" />
                  <span>FULL-TIME</span>
                </label>
              </div>
            </div>

            <button type="submit" className="add-detail-btn">
              Post Job
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default AddJob;
