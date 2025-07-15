import React, { useState } from "react";
import "./UploadCV.css";

const UploadCV = () => {
  const [resume, setResume] = useState(null);
  const [fileName, setFileName] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFileName(file.name);
      setResume({
        name: file.name,
        date: new Date().toLocaleDateString(),
        size: (file.size / (1024 * 1024)).toFixed(2) + " MB",
      });
    }
  };

  const handleUploadClick = () => {
    document.getElementById("fileInput").click();
  };

  const handleRemoveResume = () => {
    setResume(null);
    setFileName(null);
  };

  return (
    <section className="upload-cv">
      <div className="container">
        <div className="upload-content">
          <div className="upload-header">
            <h1>Upload your resume to get the best</h1>
            <p>
              Stand out to top employers and recruiters by uploading your
              resume. Let your skills and experience open the door to your next
              great opportunity
            </p>
          </div>

          <div className="upload-box">
            {resume ? (
              <div className="resume-card">
                <div className="resume-info">
                  <div className="resume-icon">
                    <img src="/images/resume-icon.png" alt="Resume" />
                  </div>
                  <div className="resume-details">
                    <h3>{resume.name}</h3>
                    <div className="resume-meta">
                      <span>Uploaded: {resume.date}</span>
                      <span>{resume.size}</span>
                    </div>
                  </div>
                </div>
                <button className="remove-btn" onClick={handleRemoveResume}>
                  Remove
                </button>
              </div>
            ) : (
              <div className="upload-area" onClick={handleUploadClick}>
                <h3>Click to add files or drop files here</h3>
                <div className="upload-icon">
                  <img src="/images/Vector.png" alt="Upload" />
                </div>
                <p className="placeholder-text">
                  Your latest uploaded resume will be displayed here
                </p>
                <input
                  id="fileInput"
                  type="file"
                  style={{ display: "none" }}
                  onChange={handleFileChange}
                  accept=".pdf,.doc,.docx"
                />
              </div>
            )}

            <div className="upload-options">
              <h3>Upload From</h3>
              <button className="upload-option google">
                <img src="/images/Google_Drive_icon.png" alt="Google" />
                <span>Upload From Google</span>
              </button>
              <button className="upload-option dropbox">
                <img src="/images/upload2.png" alt="Dropbox" />
                <span>Upload From Dropbox</span>
              </button>
            </div>
          </div>

          <div className="upload-benefits">
            <h2>By uploading your resume, you'll also:</h2>
            <ul>
              <li>Receive recommended jobs in your inbox</li>
              <li>Be able to easily apply for thousands of jobs</li>
              <li>Receive a free professional assessment of your resume</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UploadCV;
