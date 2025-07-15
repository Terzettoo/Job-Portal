import React from 'react';
import './FeatureJobs.css';

const FeatureJobs = () => {
  const jobs = [
    {
      title: 'Customer Service',
      company: 'Sale, Service & Support',
      location: 'Mumbai',
      type: 'Full Time',
      salary: '₹50k–₹90k/year',
      image: '/images/latest1.png'
    },
    {
      title: 'HR Director',
      company: 'People',
      location: 'Bengaluru',
      type: 'Full Time',
      salary: '₹45k–₹85k/year',
      image: '/images/latest2.png'
    },
    {
      title: 'Full Stack Developer',
      company: 'Engineering',
      location: 'Delhi',
      type: 'Remote',
      salary: '₹40k–₹75k/year',
      image: '/images/latest3.png'
    }
  ];

  return (
    <section className="feature-jobs-section">
      <div className="feature-jobs-container">
        <div className="feature-jobs-header">
          <h2 className="feature-jobs-title">Latest Feature Jobs</h2>
          <button className="feature-jobs-view-btn">View all jobs →</button>
        </div>

        <div className="feature-jobs-grid">
          {jobs.map((job, index) => (
            <div key={index} className="feature-job-card">
              <div className="feature-job-image-container">
                <img src={job.image} alt={job.title} className="feature-job-image" />
              </div>

              <div className="feature-job-content">
                <h3>{job.title}</h3>
                <p><strong>{job.company}</strong></p>
                <div className="feature-job-meta">
                  <span>📍 {job.location}</span>
                  <span>{job.salary}</span>
                </div>
                <span className="feature-job-type">{job.type}</span>
              </div>

              <button className="feature-job-apply">Apply Now</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureJobs;
