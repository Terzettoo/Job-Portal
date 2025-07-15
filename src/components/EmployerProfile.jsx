import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./EmployerProfile.css";

const EmployerProfile = () => {
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    companyName: "Tech Solutions Inc.",
    websiteUrl: "https://www.techsolutions.com",
    companySize: "51-200",
    industry: "Information Technology",
    description:
      "A leading tech company specializing in innovative software solutions for businesses worldwide.",
    address: "123 Tech Park, Silicon Valley",
    city: "San Francisco",
    state: "California",
    country: "United States",
    contactPerson: "Sarah Johnson",
    designation: "HR Manager",
    contactEmail: "hr@techsolutions.com",
    contactPhone: "+1 (555) 123-4567",
  });

  const [formData, setFormData] = useState({ ...profileData });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setProfileData(formData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData(profileData);
    setIsEditing(false);
  };

  const companySizes = ["1-10", "11-50", "51-200", "201-500", "500+"];
  const industries = [
    "Information Technology",
    "Healthcare",
    "Finance",
    "Education",
    "Manufacturing",
    "Retail",
    "Hospitality",
    "Other",
  ];

  return (
    <div className="employer-profile-container">
      <div className="profile-content">
        <div className="profile-header">
          <div>
            <h1>Company Profile</h1>
            <p className="profile-subtitle">
              Manage your company's public profile
            </p>
          </div>
          <div className="action-buttons">
            {!isEditing ? (
              <button
                className="edit-btn rounded"
                onClick={() => setIsEditing(true)}
              >
                <img src="/images/pencil.png" />
                Edit Profile
              </button>
            ) : (
              <>
                <button className="cancel-btn" onClick={handleCancel}>
                  Cancel
                </button>
                <button className="save-btn" onClick={handleSubmit}>
                  Save Changes
                </button>
              </>
            )}
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Basic Company Info Section */}
          <div className="profile-section">
            <div className="section-header">
              <div className="section-title">
                <i className="icon-building"></i>
                <h2>Basic Company Information</h2>
              </div>
            </div>
            <div className="section-content">
              <div className="form-grid">
                <div className="form-group">
                  <label>Company Name</label>
                  {isEditing ? (
                    <input
                      type="text"
                      name="companyName"
                      value={formData.companyName}
                      onChange={handleInputChange}
                      required
                    />
                  ) : (
                    <div className="display-field">
                      {profileData.companyName}
                    </div>
                  )}
                </div>

                <div className="form-group">
                  <label>Website URL</label>
                  {isEditing ? (
                    <input
                      type="url"
                      name="websiteUrl"
                      value={formData.websiteUrl}
                      onChange={handleInputChange}
                      placeholder="https://"
                    />
                  ) : (
                    <div className="display-field">
                      {profileData.websiteUrl || (
                        <span className="empty-field">Not provided</span>
                      )}
                    </div>
                  )}
                </div>

                <div className="form-group">
                  <label>Company Size</label>
                  {isEditing ? (
                    <select
                      name="companySize"
                      value={formData.companySize}
                      onChange={handleInputChange}
                    >
                      <option value="">Select company size</option>
                      {companySizes.map((size) => (
                        <option key={size} value={size}>
                          {size} employees
                        </option>
                      ))}
                    </select>
                  ) : (
                    <div className="display-field">
                      {profileData.companySize ? (
                        `${profileData.companySize} employees`
                      ) : (
                        <span className="empty-field">Not specified</span>
                      )}
                    </div>
                  )}
                </div>

                <div className="form-group">
                  <label>Industry</label>
                  {isEditing ? (
                    <select
                      name="industry"
                      value={formData.industry}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">Select industry</option>
                      {industries.map((industry) => (
                        <option key={industry} value={industry}>
                          {industry}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <div className="display-field">{profileData.industry}</div>
                  )}
                </div>
              </div>

              <div className="form-group full-width">
                <label>Company Description</label>
                {isEditing ? (
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    rows="4"
                    required
                  />
                ) : (
                  <div className="display-field multiline">
                    {profileData.description}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Company Location Section */}
          <div className="profile-section">
            <div className="section-header">
              <div className="section-title">
                <i className="icon-location"></i>
                <h2>Company Location</h2>
              </div>
            </div>
            <div className="section-content">
              <div className="form-group full-width">
                <label>Head Office Address</label>
                {isEditing ? (
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    required
                  />
                ) : (
                  <div className="display-field">{profileData.address}</div>
                )}
              </div>

              <div className="form-grid">
                <div className="form-group">
                  <label>City</label>
                  {isEditing ? (
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      required
                    />
                  ) : (
                    <div className="display-field">{profileData.city}</div>
                  )}
                </div>

                <div className="form-group">
                  <label>State/Province</label>
                  {isEditing ? (
                    <input
                      type="text"
                      name="state"
                      value={formData.state}
                      onChange={handleInputChange}
                      required
                    />
                  ) : (
                    <div className="display-field">{profileData.state}</div>
                  )}
                </div>

                <div className="form-group">
                  <label>Country</label>
                  {isEditing ? (
                    <input
                      type="text"
                      name="country"
                      value={formData.country}
                      onChange={handleInputChange}
                      required
                    />
                  ) : (
                    <div className="display-field">{profileData.country}</div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Point of Contact Section */}
          <div className="profile-section">
            <div className="section-header">
              <div className="section-title">
                <i className="icon-contact"></i>
                <h2>Point of Contact</h2>
              </div>
            </div>
            <div className="section-content">
              <div className="form-grid">
                <div className="form-group">
                  <label>Full Name</label>
                  {isEditing ? (
                    <input
                      type="text"
                      name="contactPerson"
                      value={formData.contactPerson}
                      onChange={handleInputChange}
                      required
                    />
                  ) : (
                    <div className="display-field">
                      {profileData.contactPerson}
                    </div>
                  )}
                </div>

                <div className="form-group">
                  <label>Designation</label>
                  {isEditing ? (
                    <input
                      type="text"
                      name="designation"
                      value={formData.designation}
                      onChange={handleInputChange}
                      required
                    />
                  ) : (
                    <div className="display-field">
                      {profileData.designation}
                    </div>
                  )}
                </div>

                <div className="form-group">
                  <label>Email</label>
                  {isEditing ? (
                    <input
                      type="email"
                      name="contactEmail"
                      value={formData.contactEmail}
                      onChange={handleInputChange}
                      required
                    />
                  ) : (
                    <div className="display-field">
                      {profileData.contactEmail}
                    </div>
                  )}
                </div>

                <div className="form-group">
                  <label>Phone</label>
                  {isEditing ? (
                    <input
                      type="tel"
                      name="contactPhone"
                      value={formData.contactPhone}
                      onChange={handleInputChange}
                      required
                    />
                  ) : (
                    <div className="display-field">
                      {profileData.contactPhone}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EmployerProfile;
