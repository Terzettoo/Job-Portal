import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./EmployerAuth.css";
import { AuthContext } from "../context/AuthContext";
import { useContext } from "react";

const EmployerAuth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    companyName: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
    companyWebsite: "",
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // In your submit handler:
  const { login } = useContext(AuthContext);
  const handleSubmit = (e) => {
    e.preventDefault();
    login(
      {
        name: formData.companyName,
        email: formData.email,
        // other employer data
      },
      "employer"
    );
    navigate("/employer-dashboard");
  };

  return (
    <section className="employer-auth">
      <div className="auth-container">
        <div className="auth-header">
          <h1>{isLogin ? "Employer Login" : "Create Employer Account"}</h1>
          <p>
            {isLogin
              ? "Access your employer dashboard to post jobs and manage candidates"
              : "Start hiring top talent for your company"}
          </p>
        </div>

        <div className="auth-toggle">
          <button
            className={`toggle-btn ${isLogin ? "active" : ""}`}
            onClick={() => setIsLogin(true)}
          >
            Login
          </button>
          <button
            className={`toggle-btn ${!isLogin ? "active" : ""}`}
            onClick={() => setIsLogin(false)}
          >
            Register
          </button>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          {!isLogin && (
            <div className="form-group">
              <label className="required-label">Company Name</label>
              <input
                type="text"
                name="companyName"
                placeholder="Enter your company name"
                value={formData.companyName}
                onChange={handleChange}
                required
              />
            </div>
          )}

          <div className="form-group">
            <label className="required-label">Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your work email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label className="required-label">Password</label>
            <input
              type="password"
              name="password"
              placeholder={
                isLogin
                  ? "Enter your password"
                  : "Create password (min 8 characters)"
              }
              value={formData.password}
              onChange={handleChange}
              minLength="8"
              required
            />
          </div>

          {!isLogin && (
            <>
              <div className="form-group">
                <label className="required-label">Confirm Password</label>
                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirm your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="required-label">Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="Enter company contact number"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Company Website (Optional)</label>
                <input
                  type="url"
                  name="companyWebsite"
                  placeholder="https://yourcompany.com"
                  value={formData.companyWebsite}
                  onChange={handleChange}
                />
              </div>
            </>
          )}

          {isLogin && (
            <div className="form-options">
              <div className="remember-me">
                <input type="checkbox" id="remember" />
                <label htmlFor="remember">Remember me</label>
              </div>
              <a href="/forgot-password" className="forgot-password">
                Forgot password?
              </a>
            </div>
          )}

          <button type="submit" className="auth-submit-btn">
            {isLogin ? "Login" : "Create Account"}
          </button>
        </form>

        <div className="auth-footer">
          {isLogin ? (
            <p>
              Don't have an account?{" "}
              <button onClick={() => setIsLogin(false)}>Register here</button>
            </p>
          ) : (
            <p>
              Already registered?{" "}
              <button onClick={() => setIsLogin(true)}>Login here</button>
            </p>
          )}
        </div>
      </div>

      <div className="auth-image">
        <img src="/images/employer-auth.jpg" alt="Employer" />
      </div>
    </section>
  );
};

export default EmployerAuth;
