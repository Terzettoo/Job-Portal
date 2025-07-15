import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import "./Login.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  // In your submit handler:
  const handleSubmit = (e) => {
    e.preventDefault();
    login(
      {
        name: "Job Seeker Name",
        email: email,
        // other user data
      },
      "jobSeeker"
    );
    navigate("/");
  };

  return (
    <section className="sign-in">
      <div className="sign-in-container">
        <div className="sign-in-content">
          <p className="sign-ask">
            New to Shiv Aurica?
            <a href="/register" rel="noopener noreferrer">
              {" "}
              Register{" "}
            </a>
            here.
          </p>
          <div className="sign-in-header">
            <h1>Login here</h1>
            <p>Your next big opportunity is just a login away.</p>
          </div>

          <form className="sign-in-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="required-label">Email Id</label>
              <input
                type="email"
                placeholder="Enter your Email Id"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="required-label">Password</label>
              <input
                type="password"
                placeholder="Enter Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <a href="#" className="forgot-password">
                Forget Password?
              </a>
            </div>

            <button type="submit" className="sign-in-btn">
              Login
            </button>
          </form>

          <div className="divider">
            <span>Or</span>
          </div>

          <div className="social-sign-in">
            <button type="button" className="social-btn google">
              <img src="/images/upload1.png" alt="Google" />
              <span>Continue with google</span>
            </button>
            <button type="button" className="social-btn apple">
              <img src="/images/apple.png" alt="Apple" />
              <span>Continue with Apple</span>
            </button>
          </div>
        </div>

        <div className="sign-in-image">
          <img src="/images/Rectanglenew.png" alt="Sign In" />
        </div>
      </div>
    </section>
  );
};

export default Login;
