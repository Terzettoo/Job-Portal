import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <h2>SHIV AURICA</h2>
            <p>The best place to discover & apply to the coolest startup jobs.</p>
          </div>

          <div className="footer-links">
            <div className="footer-section">
              <h3>Partner with us</h3>
              <ul>
                <li><a href="#">Partner Overview</a></li>
                <li><a href="#">Job Board API</a></li>
                <li><a href="#">Email Alert Program</a></li>
                <li><a href="#">Job Board Software</a></li>
              </ul>
            </div>

            <div className="footer-section">
              <h3>Career</h3>
              <ul>
                <li><a href="#">About us</a></li>
                <li><a href="#">Why Career</a></li>
                <li><a href="#">Testimonials</a></li>
                <li><a href="#">Promotions</a></li>
                <li><a href="#">Blog</a></li>
                <li><a href="#">Podcasts</a></li>
                <li><a href="#">Forum</a></li>
              </ul>
            </div>

            <div className="footer-section">
              <h3>Jobs</h3>
              <ul>
                <li><a href="#">Design Industry</a></li>
                <li><a href="#">Development Industry</a></li>
                <li><a href="#">Marketing Industry</a></li>
                <li><a href="#">Other Industry</a></li>
              </ul>
            </div>

            <div className="footer-section">
              <h3>Help</h3>
              <ul>
                <li><a href="#">Contact us</a></li>
                <li><a href="#">My account</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2024 SHIV AURICA. All rights reserved.</p>
          <div className="footer-bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 