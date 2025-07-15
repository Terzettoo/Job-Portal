import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import "./Register.css";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    mobile: "",
  });
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock registration - in a real app, you would send this to your backend
    login({
      name: formData.name,
      email: formData.email,
      // Add any other user data you need
    });
    navigate("/"); // Redirect to home after registration
  };

  return (
    <section className="contact">
      <div className="container">
        <div className="contact-content">
          <div className="contact-header">
            <h1>Start Creating Your Job Profile</h1>
            <p>Search & apply to jobs from India's No.1 Job Site</p>
          </div>
          <p className="login-ask">
            Already registered?
            <a href="/login" rel="noopener noreferrer">
              {" "}
              login{" "}
            </a>
            here.
          </p>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label className="required-label">Full Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="What is your name?"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="required-label">Email ID</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Tell us your Email ID"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
                <p className="input-description">
                  We'll send relevant jobs and updates to this email
                </p>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="required-label">Password</label>
                <input
                  type="password"
                  name="password"
                  placeholder="(Minimum 6 characters)"
                  value={formData.password}
                  onChange={handleChange}
                  minLength="6"
                  required
                />
                <p className="input-description">
                  This helps your account stay protected
                </p>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="required-label">Mobile Number</label>
                <input
                  type="tel"
                  name="mobile"
                  placeholder="Enter your mobile number"
                  value={formData.mobile}
                  onChange={handleChange}
                  required
                />
                <p className="input-description">
                  Recruiters will contact you on this number
                </p>
              </div>
            </div>

            <p className="terms-text">
              By clicking Register, you agree to the
              <a href="/terms" target="_blank" rel="noopener noreferrer">
                {" "}
                Terms and Conditions{" "}
              </a>
              &
              <a href="/privacy" target="_blank" rel="noopener noreferrer">
                {" "}
                Privacy Policy{" "}
              </a>
              of Shiv Aurica.com
            </p>

            <button type="submit" className="submit-btn">
              Register Now
            </button>
          </form>

          <div className="contact-details">
            <div className="contact-info">
              <h2>Contact Detail</h2>

              <div className="info-item">
                <span className="icon">📞</span>
                <span>(+91 9274500733)</span>
              </div>
              <div className="info-item">
                <span className="icon">✉️</span>
                <span>contact@shivaurica.com</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Register;
