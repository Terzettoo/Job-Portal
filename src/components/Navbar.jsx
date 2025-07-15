import React, { useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Navbar.css";

const Navbar = () => {
  const { user, userType, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const handleEmployerAuth = () => {
    navigate("/employer-login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary sticky-top">
      <div className="container">
        <NavLink className="navbar-brand fw-bold fs-4" to="/">
          SHIV AURICA
        </NavLink>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 ms-5">
            <li className="nav-item">
              <NavLink className="nav-link" to="/">
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/hot-jobs">
                Find Jobs
              </NavLink>
            </li>
            {userType !== "employer" && (
              <li className="nav-item">
                <NavLink className="nav-link" to="/upload-cv">
                  Upload CV
                </NavLink>
              </li>
            )}
            {userType === "employer" && (
              <li className="nav-item">
                <NavLink className="nav-link" to="/post-job">
                  Post Job
                </NavLink>
              </li>
            )}
            <li className="nav-item">
              <NavLink className="nav-link" to="/about-us">
                About Us
              </NavLink>
            </li>
          </ul>

          <div className="d-flex align-items-center">
            {user ? (
              <div className="dropdown">
                <button
                  className="btn btn-outline-black dropdown-toggle d-flex align-items-center border border-black"
                  type="button"
                  id="userDropdown"
                  data-bs-toggle="dropdown"
                >
                  <img
                    src="/images/profile.png"
                    alt="Profile"
                    className="rounded-circle me-2"
                    width="32"
                    height="32"
                  />
                  {user.name || user.email}
                </button>
                <ul className="dropdown-menu dropdown-menu-end">
                  <li>
                    <span className="dropdown-item-text small text-muted">
                      {user.email}
                    </span>
                  </li>
                  <li>
                    <hr className="dropdown-divider" />
                  </li>
                  {userType === "jobSeeker" && (
                    <>
                      <li>
                        <NavLink className="dropdown-item" to="/manage-profile">
                          Manage Profile
                        </NavLink>
                      </li>
                      <li>
                        <NavLink className="dropdown-item" to="/saved-jobs">
                          Saved Jobs
                        </NavLink>
                      </li>
                      <li>
                        <NavLink
                          className="dropdown-item"
                          to="/application-history"
                        >
                          My Applications
                        </NavLink>
                      </li>
                      <li>
                        <NavLink className="dropdown-item" to="/upload-cv">
                          Resume Tracker
                        </NavLink>
                      </li>
                    </>
                  )}
                  {userType === "employer" && (
                    <>
                      <li>
                        <NavLink
                          className="dropdown-item"
                          to="/employer-dashboard"
                        >
                          Dashboard
                        </NavLink>
                      </li>
                      <li>
                        <NavLink
                          className="dropdown-item"
                          to="/employer-profile"
                        >
                          Manage Profile
                        </NavLink>
                      </li>
                    </>
                  )}
                  <li>
                    <button
                      className="dropdown-item text-danger"
                      onClick={handleLogout}
                    >
                      Logout
                    </button>
                  </li>
                </ul>
              </div>
            ) : (
              <>
                <NavLink
                  to="/login"
                  className="btn btn-primary btn-outline-black me-2"
                >
                  Login
                </NavLink>
                <NavLink to="/register" className="btn btn-white me-3 register">
                  Register
                </NavLink>
                <span className="text-Black me-3 d-none d-sm-inline">|</span>
                <button
                  onClick={handleEmployerAuth}
                  className="btn btn-link text-black text-decoration-none p-0"
                >
                  Employer Login
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
