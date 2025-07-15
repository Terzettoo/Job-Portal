import React from 'react';
import CountUp from 'react-countup';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-container">
        <h1 className="hero-title">Explore Open Career <br /> Opportunities</h1>
        <p className="hero-subtitle">5 lakh+ jobs for you to explore</p>

        {/* Search Section */}
        <div className="search-container">
          <div className="search-box">
            <input
              type="text"
              placeholder="Enter Job Title / Company name"
              className="search-input job-input"
            />
            <select className="search-select experience-select">
              <option value="">Select Experience</option>
              <option value="fresher">Fresher</option>
              <option value="1year">1 Year</option>
              <option value="2years">2 Years</option>
              <option value="3years">3 Years</option>
              <option value="4years">4 Years</option>
              <option value="5years">5 Years</option>
              <option value="6years">6 Years</option>
              <option value="7years">7 Years</option>
            </select>
            <input
              type="text"
              placeholder="Enter Location"
              className="search-input location-input"
            />
            <button className="search-button">Search</button>
          </div>
        </div>

        {/* Statistics */}
        <div className="statistics">
          <div className="stat-item-with-image">
            <img src="/images/icon1(3).png" alt="Jobs" className="stat-icon" />
            <div className="stat-text">
              <span className="stat-number">
                <CountUp end={25000} duration={2.5} separator="," />
              </span>
              <span className="stat-label">Job Listed</span>
            </div>
          </div>
          <div className="stat-item-with-image">
            <img src="/images/icon1(5).png" alt="Companies" className="stat-icon" />
            <div className="stat-text">
              <span className="stat-number">
                <CountUp end={15000} duration={2.5} separator="," />
              </span>
              <span className="stat-label">Companies</span>
            </div>
          </div>
          <div className="stat-item-with-image">
            <img src="/images/icon1(4).png" alt="New Jobs" className="stat-icon" />
            <div className="stat-text">
              <span className="stat-number">
                <CountUp end={18000} duration={2.5} separator="," />
              </span>
              <span className="stat-label">Successful Hires</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
