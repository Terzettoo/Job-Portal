import React, { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import "./ProfileManagement.css";

const ProfileManagement = () => {
  const [profile, setProfile] = useState({
    basicInfo: {
      fullName: "",
      profilePhoto: "",
      dob: "",
      gender: "",
      location: { city: "", state: "", country: "" },
      currentAddress: "",
    },
    education: [],
    workExperience: [],
    skills: {
      technical: [],
      soft: [],
    },
    certifications: [],
    languages: [],
    careerPreferences: {
      jobLocations: [],
      jobType: "",
      expectedSalary: "",
      availableFrom: "",
      preferredRoles: [],
    },
    socialLinks: {
      linkedIn: "",
      github: "",
      portfolio: "",
      others: [],
    },
    achievements: [],
  });

  const [isEditing, setIsEditing] = useState(false);
  const [activeSection, setActiveSection] = useState("basic");
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    const mockProfile = {
      basicInfo: {
        fullName: user?.name || "",
        profilePhoto: "/images/profile.png",
        dob: "1990-01-01",
        gender: "Prefer not to say",
        location: { city: "Mumbai", state: "Maharashtra", country: "India" },
        currentAddress: "123 Main Street, Mumbai",
      },
      education: [
        {
          degree: "B.Tech Computer Science",
          field: "Computer Science",
          institute: "IIT Bombay",
          startYear: "2015",
          endYear: "2019",
          grade: "8.5 CGPA",
        },
      ],
      workExperience: [
        {
          title: "Frontend Developer",
          company: "Tech Solutions Inc.",
          location: "Bangalore",
          startDate: "2020-06-01",
          endDate: "2023-05-31",
          currentlyWorking: false,
          description: "Developed React applications and maintained codebase",
        },
      ],
      skills: {
        technical: [
          { name: "JavaScript", level: "Expert" },
          { name: "React", level: "Expert" },
        ],
        soft: [{ name: "Communication", level: "Advanced" }],
      },
      certifications: [
        {
          name: "AWS Certified Developer",
          organization: "Amazon Web Services",
          issueDate: "2022-01-15",
          expiryDate: "2025-01-15",
          credentialId: "AWS123456",
        },
      ],
      languages: [
        {
          name: "English",
          read: true,
          write: true,
          speak: true,
          proficiency: "Fluent",
        },
      ],
      careerPreferences: {
        jobLocations: ["Mumbai", "Bangalore", "Remote"],
        jobType: "Full-time",
        expectedSalary: "15,00,000",
        availableFrom: "2023-07-01",
        preferredRoles: ["Frontend Developer", "UI Engineer"],
      },
      socialLinks: {
        linkedIn: "linkedin.com/in/username",
        github: "github.com/username",
        portfolio: "myportfolio.com",
        others: [],
      },
      achievements: [
        {
          title: "Best Hackathon Project",
          description: "Won first prize in college hackathon",
          year: "2018",
        },
      ],
    };
    setProfile(mockProfile);
  }, [user]);

  const handleInputChange = (section, field, value) => {
    setProfile((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value,
      },
    }));
  };

  const handleNestedInputChange = (section, parentField, field, value) => {
    setProfile((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [parentField]: {
          ...prev[section][parentField],
          [field]: value,
        },
      },
    }));
  };

  const addArrayItem = (section, item) => {
    setProfile((prev) => ({
      ...prev,
      [section]: [...prev[section], item],
    }));
  };

  const removeArrayItem = (section, index) => {
    setProfile((prev) => ({
      ...prev,
      [section]: prev[section].filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Profile updated:", profile);
    setIsEditing(false);
  };

  // Basic Information Form
  const BasicInfoForm = () => (
    <ProfileSection title="Basic Information">
      <div className="row">
        <div className="col-md-6 mb-3">
          <label className="form-label">Full Name</label>
          <input
            type="text"
            className="form-control"
            value={profile.basicInfo.fullName}
            onChange={(e) =>
              handleInputChange("basicInfo", "fullName", e.target.value)
            }
          />
        </div>
        <div className="col-md-6 mb-3">
          <label className="form-label">Profile Photo</label>
          <input
            type="file"
            className="form-control"
            onChange={(e) =>
              handleInputChange(
                "basicInfo",
                "profilePhoto",
                URL.createObjectURL(e.target.files[0])
              )
            }
          />
        </div>
      </div>
      <div className="row">
        <div className="col-md-6 mb-3">
          <label className="form-label">Date of Birth</label>
          <input
            type="date"
            className="form-control"
            value={profile.basicInfo.dob}
            onChange={(e) =>
              handleInputChange("basicInfo", "dob", e.target.value)
            }
          />
        </div>
        <div className="col-md-6 mb-3">
          <label className="form-label">Gender</label>
          <select
            className="form-select"
            value={profile.basicInfo.gender}
            onChange={(e) =>
              handleInputChange("basicInfo", "gender", e.target.value)
            }
          >
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
            <option value="Prefer not to say">Prefer not to say</option>
          </select>
        </div>
      </div>
      <div className="row">
        <div className="col-md-4 mb-3">
          <label className="form-label">City</label>
          <input
            type="text"
            className="form-control"
            value={profile.basicInfo.location.city}
            onChange={(e) =>
              handleNestedInputChange(
                "basicInfo",
                "location",
                "city",
                e.target.value
              )
            }
          />
        </div>
        <div className="col-md-4 mb-3">
          <label className="form-label">State</label>
          <input
            type="text"
            className="form-control"
            value={profile.basicInfo.location.state}
            onChange={(e) =>
              handleNestedInputChange(
                "basicInfo",
                "location",
                "state",
                e.target.value
              )
            }
          />
        </div>
        <div className="col-md-4 mb-3">
          <label className="form-label">Country</label>
          <input
            type="text"
            className="form-control"
            value={profile.basicInfo.location.country}
            onChange={(e) =>
              handleNestedInputChange(
                "basicInfo",
                "location",
                "country",
                e.target.value
              )
            }
          />
        </div>
      </div>
      <div className="mb-3">
        <label className="form-label">Current Address</label>
        <textarea
          className="form-control"
          rows="3"
          value={profile.basicInfo.currentAddress}
          onChange={(e) =>
            handleInputChange("basicInfo", "currentAddress", e.target.value)
          }
        />
      </div>
    </ProfileSection>
  );

  // Basic Information View
  const BasicInfoView = () => (
    <ProfileSection title="Basic Information">
      <div className="row">
        <div className="col-md-6 mb-3">
          <h6>Full Name</h6>
          <p>{profile.basicInfo.fullName || "Not specified"}</p>
        </div>
        <div className="col-md-6 mb-3">
          <h6>Date of Birth</h6>
          <p>{profile.basicInfo.dob || "Not specified"}</p>
        </div>
      </div>
      <div className="row">
        <div className="col-md-6 mb-3">
          <h6>Gender</h6>
          <p>{profile.basicInfo.gender || "Not specified"}</p>
        </div>
        <div className="col-md-6 mb-3">
          <h6>Location</h6>
          <p>
            {profile.basicInfo.location.city || "City"},{" "}
            {profile.basicInfo.location.state || "State"},{" "}
            {profile.basicInfo.location.country || "Country"}
          </p>
        </div>
      </div>
      <div className="mb-3">
        <h6>Current Address</h6>
        <p>{profile.basicInfo.currentAddress || "Not specified"}</p>
      </div>
    </ProfileSection>
  );

  // Education Form
  const EducationForm = () => (
    <ProfileSection title="Education Details">
      {profile.education.map((edu, index) => (
        <div key={index} className="education-item mb-3 p-3 border rounded">
          <div className="row">
            <div className="col-md-6 mb-2">
              <label className="form-label">Degree</label>
              <input
                type="text"
                className="form-control"
                value={edu.degree}
                onChange={(e) => {
                  const updated = [...profile.education];
                  updated[index].degree = e.target.value;
                  setProfile((prev) => ({ ...prev, education: updated }));
                }}
              />
            </div>
            <div className="col-md-6 mb-2">
              <label className="form-label">Field of Study</label>
              <input
                type="text"
                className="form-control"
                value={edu.field}
                onChange={(e) => {
                  const updated = [...profile.education];
                  updated[index].field = e.target.value;
                  setProfile((prev) => ({ ...prev, education: updated }));
                }}
              />
            </div>
          </div>
          <div className="row">
            <div className="col-md-6 mb-2">
              <label className="form-label">University/Institute</label>
              <input
                type="text"
                className="form-control"
                value={edu.institute}
                onChange={(e) => {
                  const updated = [...profile.education];
                  updated[index].institute = e.target.value;
                  setProfile((prev) => ({ ...prev, education: updated }));
                }}
              />
            </div>
            <div className="col-md-3 mb-2">
              <label className="form-label">Start Year</label>
              <input
                type="text"
                className="form-control"
                value={edu.startYear}
                onChange={(e) => {
                  const updated = [...profile.education];
                  updated[index].startYear = e.target.value;
                  setProfile((prev) => ({ ...prev, education: updated }));
                }}
              />
            </div>
            <div className="col-md-3 mb-2">
              <label className="form-label">End Year</label>
              <input
                type="text"
                className="form-control"
                value={edu.endYear}
                onChange={(e) => {
                  const updated = [...profile.education];
                  updated[index].endYear = e.target.value;
                  setProfile((prev) => ({ ...prev, education: updated }));
                }}
              />
            </div>
          </div>
          <div className="mb-2">
            <label className="form-label">Grade/CGPA/Percentage</label>
            <input
              type="text"
              className="form-control"
              value={edu.grade}
              onChange={(e) => {
                const updated = [...profile.education];
                updated[index].grade = e.target.value;
                setProfile((prev) => ({ ...prev, education: updated }));
              }}
            />
          </div>
          <button
            type="button"
            className="btn btn-outline-danger btn-sm"
            onClick={() => removeArrayItem("education", index)}
          >
            Remove
          </button>
        </div>
      ))}
      <button
        type="button"
        className="btn btn-outline-primary mt-2"
        onClick={() =>
          addArrayItem("education", {
            degree: "",
            field: "",
            institute: "",
            startYear: "",
            endYear: "",
            grade: "",
          })
        }
      >
        Add Education
      </button>
    </ProfileSection>
  );

  // Education View
  const EducationView = () => (
    <ProfileSection title="Education">
      {profile.education.length > 0 ? (
        profile.education.map((edu, index) => (
          <div key={index} className="education-item mb-3 p-3 border rounded">
            <h5>{edu.degree}</h5>
            <p className="text-muted">{edu.field}</p>
            <p>{edu.institute}</p>
            <p>
              {edu.startYear} - {edu.endYear}
            </p>
            <p>Grade: {edu.grade}</p>
          </div>
        ))
      ) : (
        <p>No education details added yet</p>
      )}
    </ProfileSection>
  );

  // Work Experience Form
  const WorkExperienceForm = () => (
    <ProfileSection title="Work Experience">
      {profile.workExperience.map((exp, index) => (
        <div key={index} className="experience-item mb-3 p-3 border rounded">
          <div className="row">
            <div className="col-md-6 mb-2">
              <label className="form-label">Job Title</label>
              <input
                type="text"
                className="form-control"
                value={exp.title}
                onChange={(e) => {
                  const updated = [...profile.workExperience];
                  updated[index].title = e.target.value;
                  setProfile((prev) => ({ ...prev, workExperience: updated }));
                }}
              />
            </div>
            <div className="col-md-6 mb-2">
              <label className="form-label">Company Name</label>
              <input
                type="text"
                className="form-control"
                value={exp.company}
                onChange={(e) => {
                  const updated = [...profile.workExperience];
                  updated[index].company = e.target.value;
                  setProfile((prev) => ({ ...prev, workExperience: updated }));
                }}
              />
            </div>
          </div>
          <div className="row">
            <div className="col-md-6 mb-2">
              <label className="form-label">Location</label>
              <input
                type="text"
                className="form-control"
                value={exp.location}
                onChange={(e) => {
                  const updated = [...profile.workExperience];
                  updated[index].location = e.target.value;
                  setProfile((prev) => ({ ...prev, workExperience: updated }));
                }}
              />
            </div>
            <div className="col-md-3 mb-2">
              <label className="form-label">Start Date</label>
              <input
                type="date"
                className="form-control"
                value={exp.startDate}
                onChange={(e) => {
                  const updated = [...profile.workExperience];
                  updated[index].startDate = e.target.value;
                  setProfile((prev) => ({ ...prev, workExperience: updated }));
                }}
              />
            </div>
            <div className="col-md-3 mb-2">
              <label className="form-label">End Date</label>
              <input
                type="date"
                className="form-control"
                value={exp.endDate}
                disabled={exp.currentlyWorking}
                onChange={(e) => {
                  const updated = [...profile.workExperience];
                  updated[index].endDate = e.target.value;
                  setProfile((prev) => ({ ...prev, workExperience: updated }));
                }}
              />
              <div className="form-check mt-1">
                <input
                  className="form-check-input"
                  type="checkbox"
                  checked={exp.currentlyWorking}
                  onChange={(e) => {
                    const updated = [...profile.workExperience];
                    updated[index].currentlyWorking = e.target.checked;
                    setProfile((prev) => ({
                      ...prev,
                      workExperience: updated,
                    }));
                  }}
                />
                <label className="form-check-label">
                  Currently working here
                </label>
              </div>
            </div>
          </div>
          <div className="mb-2">
            <label className="form-label">Job Description</label>
            <textarea
              className="form-control"
              rows="2"
              value={exp.description}
              onChange={(e) => {
                const updated = [...profile.workExperience];
                updated[index].description = e.target.value;
                setProfile((prev) => ({ ...prev, workExperience: updated }));
              }}
            />
          </div>
          <button
            type="button"
            className="btn btn-outline-danger btn-sm"
            onClick={() => removeArrayItem("workExperience", index)}
          >
            Remove
          </button>
        </div>
      ))}
      <button
        type="button"
        className="btn btn-outline-primary mt-2"
        onClick={() =>
          addArrayItem("workExperience", {
            title: "",
            company: "",
            location: "",
            startDate: "",
            endDate: "",
            currentlyWorking: false,
            description: "",
          })
        }
      >
        Add Experience
      </button>
    </ProfileSection>
  );

  // Work Experience View
  const WorkExperienceView = () => (
    <ProfileSection title="Work Experience">
      {profile.workExperience.length > 0 ? (
        profile.workExperience.map((exp, index) => (
          <div key={index} className="experience-item mb-3 p-3 border rounded">
            <h5>{exp.title}</h5>
            <p className="text-muted">
              {exp.company}, {exp.location}
            </p>
            <p>
              {exp.startDate} - {exp.currentlyWorking ? "Present" : exp.endDate}
            </p>
            <p>{exp.description}</p>
          </div>
        ))
      ) : (
        <p>No work experience added yet</p>
      )}
    </ProfileSection>
  );

  // Skills Form
  const SkillsForm = () => (
    <ProfileSection title="Skills">
      <div className="mb-3">
        <h5 className="mb-2">Technical Skills</h5>
        {profile.skills.technical.map((skill, index) => (
          <div key={index} className="skill-item mb-2 p-2 border rounded">
            <div className="row">
              <div className="col-md-6 mb-1">
                <label className="form-label">Skill Name</label>
                <input
                  type="text"
                  className="form-control"
                  value={skill.name}
                  onChange={(e) => {
                    const updated = [...profile.skills.technical];
                    updated[index].name = e.target.value;
                    setProfile((prev) => ({
                      ...prev,
                      skills: { ...prev.skills, technical: updated },
                    }));
                  }}
                />
              </div>
              <div className="col-md-6 mb-1">
                <label className="form-label">Proficiency Level</label>
                <select
                  className="form-select"
                  value={skill.level}
                  onChange={(e) => {
                    const updated = [...profile.skills.technical];
                    updated[index].level = e.target.value;
                    setProfile((prev) => ({
                      ...prev,
                      skills: { ...prev.skills, technical: updated },
                    }));
                  }}
                >
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                  <option value="Expert">Expert</option>
                </select>
              </div>
            </div>
            <button
              type="button"
              className="btn btn-outline-danger btn-sm mt-1"
              onClick={() => {
                const updated = [...profile.skills.technical];
                updated.splice(index, 1);
                setProfile((prev) => ({
                  ...prev,
                  skills: { ...prev.skills, technical: updated },
                }));
              }}
            >
              Remove
            </button>
          </div>
        ))}
        <button
          type="button"
          className="btn btn-outline-primary btn-sm"
          onClick={() => {
            const updated = [
              ...profile.skills.technical,
              { name: "", level: "Intermediate" },
            ];
            setProfile((prev) => ({
              ...prev,
              skills: { ...prev.skills, technical: updated },
            }));
          }}
        >
          Add Technical Skill
        </button>
      </div>

      <div className="mb-3">
        <h5 className="mb-2">Soft Skills</h5>
        {profile.skills.soft.map((skill, index) => (
          <div key={index} className="skill-item mb-2 p-2 border rounded">
            <div className="row">
              <div className="col-md-6 mb-1">
                <label className="form-label">Skill Name</label>
                <input
                  type="text"
                  className="form-control"
                  value={skill.name}
                  onChange={(e) => {
                    const updated = [...profile.skills.soft];
                    updated[index].name = e.target.value;
                    setProfile((prev) => ({
                      ...prev,
                      skills: { ...prev.skills, soft: updated },
                    }));
                  }}
                />
              </div>
              <div className="col-md-6 mb-1">
                <label className="form-label">Proficiency Level</label>
                <select
                  className="form-select"
                  value={skill.level}
                  onChange={(e) => {
                    const updated = [...profile.skills.soft];
                    updated[index].level = e.target.value;
                    setProfile((prev) => ({
                      ...prev,
                      skills: { ...prev.skills, soft: updated },
                    }));
                  }}
                >
                  <option value="Basic">Basic</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </select>
              </div>
            </div>
            <button
              type="button"
              className="btn btn-outline-danger btn-sm mt-1"
              onClick={() => {
                const updated = [...profile.skills.soft];
                updated.splice(index, 1);
                setProfile((prev) => ({
                  ...prev,
                  skills: { ...prev.skills, soft: updated },
                }));
              }}
            >
              Remove
            </button>
          </div>
        ))}
        <button
          type="button"
          className="btn btn-outline-primary btn-sm"
          onClick={() => {
            const updated = [
              ...profile.skills.soft,
              { name: "", level: "Intermediate" },
            ];
            setProfile((prev) => ({
              ...prev,
              skills: { ...prev.skills, soft: updated },
            }));
          }}
        >
          Add Soft Skill
        </button>
      </div>
    </ProfileSection>
  );

  // Skills View
  const SkillsView = () => (
    <ProfileSection title="Skills">
      <div className="mb-3">
        <h5>Technical Skills</h5>
        {profile.skills.technical.length > 0 ? (
          <div className="d-flex flex-wrap gap-2">
            {profile.skills.technical.map((skill, index) => (
              <span key={index} className="badge bg-primary">
                {skill.name} ({skill.level})
              </span>
            ))}
          </div>
        ) : (
          <p>No technical skills added yet</p>
        )}
      </div>
      <div className="mb-3">
        <h5>Soft Skills</h5>
        {profile.skills.soft.length > 0 ? (
          <div className="d-flex flex-wrap gap-2">
            {profile.skills.soft.map((skill, index) => (
              <span key={index} className="badge bg-secondary">
                {skill.name} ({skill.level})
              </span>
            ))}
          </div>
        ) : (
          <p>No soft skills added yet</p>
        )}
      </div>
    </ProfileSection>
  );

  // Languages Form
  const LanguagesForm = () => (
    <ProfileSection title="Languages Known">
      {profile.languages.map((lang, index) => (
        <div key={index} className="language-item mb-3 p-3 border rounded">
          <div className="row">
            <div className="col-md-4 mb-2">
              <label className="form-label">Language</label>
              <input
                type="text"
                className="form-control"
                value={lang.name}
                onChange={(e) => {
                  const updated = [...profile.languages];
                  updated[index].name = e.target.value;
                  setProfile((prev) => ({ ...prev, languages: updated }));
                }}
              />
            </div>
            <div className="col-md-4 mb-2">
              <label className="form-label">Proficiency</label>
              <select
                className="form-select"
                value={lang.proficiency}
                onChange={(e) => {
                  const updated = [...profile.languages];
                  updated[index].proficiency = e.target.value;
                  setProfile((prev) => ({ ...prev, languages: updated }));
                }}
              >
                <option value="Basic">Basic</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Fluent">Fluent</option>
                <option value="Native">Native</option>
              </select>
            </div>
          </div>
          <div className="form-check form-check-inline">
            <input
              className="form-check-input"
              type="checkbox"
              checked={lang.read}
              onChange={(e) => {
                const updated = [...profile.languages];
                updated[index].read = e.target.checked;
                setProfile((prev) => ({ ...prev, languages: updated }));
              }}
            />
            <label className="form-check-label">Read</label>
          </div>
          <div className="form-check form-check-inline">
            <input
              className="form-check-input"
              type="checkbox"
              checked={lang.write}
              onChange={(e) => {
                const updated = [...profile.languages];
                updated[index].write = e.target.checked;
                setProfile((prev) => ({ ...prev, languages: updated }));
              }}
            />
            <label className="form-check-label">Write</label>
          </div>
          <div className="form-check form-check-inline">
            <input
              className="form-check-input"
              type="checkbox"
              checked={lang.speak}
              onChange={(e) => {
                const updated = [...profile.languages];
                updated[index].speak = e.target.checked;
                setProfile((prev) => ({ ...prev, languages: updated }));
              }}
            />
            <label className="form-check-label">Speak</label>
          </div>
          <button
            type="button"
            className="btn btn-outline-danger btn-sm mt-2"
            onClick={() => removeArrayItem("languages", index)}
          >
            Remove
          </button>
        </div>
      ))}
      <button
        type="button"
        className="btn btn-outline-primary mt-2"
        onClick={() =>
          addArrayItem("languages", {
            name: "",
            proficiency: "Fluent",
            read: true,
            write: true,
            speak: true,
          })
        }
      >
        Add Language
      </button>
    </ProfileSection>
  );

  // Languages View
  const LanguagesView = () => (
    <ProfileSection title="Languages Known">
      {profile.languages.length > 0 ? (
        profile.languages.map((lang, index) => (
          <div key={index} className="language-item mb-2 p-3 border rounded">
            <h5>{lang.name}</h5>
            <p>Proficiency: {lang.proficiency}</p>
            <div className="d-flex gap-3">
              {lang.read && <span>Read</span>}
              {lang.write && <span>Write</span>}
              {lang.speak && <span>Speak</span>}
            </div>
          </div>
        ))
      ) : (
        <p>No languages added yet</p>
      )}
    </ProfileSection>
  );

  // Career Preferences Form
  const CareerPreferencesForm = () => (
    <ProfileSection title="Career Preferences">
      <div className="mb-2">
        <label className="form-label">
          Preferred Job Locations (Add multiple)
        </label>
        <div className="d-flex flex-wrap gap-2 mb-2">
          {profile.careerPreferences.jobLocations.map((loc, index) => (
            <div
              key={index}
              className="badge bg-primary d-flex align-items-center"
            >
              {loc}
              <button
                type="button"
                className="btn-close btn-close-white ms-2"
                aria-label="Close"
                onClick={() => {
                  const updated = [...profile.careerPreferences.jobLocations];
                  updated.splice(index, 1);
                  setProfile((prev) => ({
                    ...prev,
                    careerPreferences: {
                      ...prev.careerPreferences,
                      jobLocations: updated,
                    },
                  }));
                }}
              />
            </div>
          ))}
        </div>
        <div className="input-group">
          <input
            type="text"
            className="form-control"
            placeholder="Add location"
            id="locationInput"
          />
          <button
            className="btn btn-outline-secondary"
            type="button"
            onClick={() => {
              const input = document.getElementById("locationInput");
              if (input.value.trim()) {
                const updated = [
                  ...profile.careerPreferences.jobLocations,
                  input.value.trim(),
                ];
                setProfile((prev) => ({
                  ...prev,
                  careerPreferences: {
                    ...prev.careerPreferences,
                    jobLocations: updated,
                  },
                }));
                input.value = "";
              }
            }}
          >
            Add
          </button>
        </div>
      </div>

      <div className="mb-2">
        <label className="form-label">Preferred Job Type</label>
        <select
          className="form-select"
          value={profile.careerPreferences.jobType}
          onChange={(e) =>
            handleInputChange("careerPreferences", "jobType", e.target.value)
          }
        >
          <option value="">Select</option>
          <option value="Full-time">Full-time</option>
          <option value="Part-time">Part-time</option>
          <option value="Contract">Contract</option>
          <option value="Internship">Internship</option>
          <option value="Remote">Remote</option>
        </select>
      </div>

      <div className="mb-2">
        <label className="form-label">Expected Salary (₹ per annum)</label>
        <input
          type="text"
          className="form-control"
          value={profile.careerPreferences.expectedSalary}
          onChange={(e) =>
            handleInputChange(
              "careerPreferences",
              "expectedSalary",
              e.target.value
            )
          }
        />
      </div>

      <div className="mb-2">
        <label className="form-label">Available to Join From</label>
        <input
          type="date"
          className="form-control"
          value={profile.careerPreferences.availableFrom}
          onChange={(e) =>
            handleInputChange(
              "careerPreferences",
              "availableFrom",
              e.target.value
            )
          }
        />
      </div>

      <div className="mb-2">
        <label className="form-label">
          Preferred Job Roles/Industries (Add multiple)
        </label>
        <div className="d-flex flex-wrap gap-2 mb-2">
          {profile.careerPreferences.preferredRoles.map((role, index) => (
            <div
              key={index}
              className="badge bg-primary d-flex align-items-center"
            >
              {role}
              <button
                type="button"
                className="btn-close btn-close-white ms-2"
                aria-label="Close"
                onClick={() => {
                  const updated = [...profile.careerPreferences.preferredRoles];
                  updated.splice(index, 1);
                  setProfile((prev) => ({
                    ...prev,
                    careerPreferences: {
                      ...prev.careerPreferences,
                      preferredRoles: updated,
                    },
                  }));
                }}
              />
            </div>
          ))}
        </div>
        <div className="input-group">
          <input
            type="text"
            className="form-control"
            placeholder="Add role"
            id="roleInput"
          />
          <button
            className="btn btn-outline-secondary"
            type="button"
            onClick={() => {
              const input = document.getElementById("roleInput");
              if (input.value.trim()) {
                const updated = [
                  ...profile.careerPreferences.preferredRoles,
                  input.value.trim(),
                ];
                setProfile((prev) => ({
                  ...prev,
                  careerPreferences: {
                    ...prev.careerPreferences,
                    preferredRoles: updated,
                  },
                }));
                input.value = "";
              }
            }}
          >
            Add
          </button>
        </div>
      </div>
    </ProfileSection>
  );

  // Career Preferences View
  const CareerPreferencesView = () => (
    <ProfileSection title="Career Preferences">
      <div className="mb-2">
        <h6>Preferred Job Locations</h6>
        {profile.careerPreferences.jobLocations.length > 0 ? (
          <div className="d-flex flex-wrap gap-2">
            {profile.careerPreferences.jobLocations.map((loc, index) => (
              <span key={index} className="badge bg-primary">
                {loc}
              </span>
            ))}
          </div>
        ) : (
          <p>No preferred locations specified</p>
        )}
      </div>

      <div className="mb-2">
        <h6>Preferred Job Type</h6>
        <p>{profile.careerPreferences.jobType || "Not specified"}</p>
      </div>

      <div className="mb-2">
        <h6>Expected Salary</h6>
        <p>{profile.careerPreferences.expectedSalary || "Not specified"}</p>
      </div>

      <div className="mb-2">
        <h6>Available From</h6>
        <p>{profile.careerPreferences.availableFrom || "Not specified"}</p>
      </div>

      <div className="mb-2">
        <h6>Preferred Roles</h6>
        {profile.careerPreferences.preferredRoles.length > 0 ? (
          <div className="d-flex flex-wrap gap-2">
            {profile.careerPreferences.preferredRoles.map((role, index) => (
              <span key={index} className="badge bg-primary">
                {role}
              </span>
            ))}
          </div>
        ) : (
          <p>No preferred roles specified</p>
        )}
      </div>
    </ProfileSection>
  );

  // Social Links Form
  const SocialLinksForm = () => (
    <ProfileSection title="Social & Portfolio Links">
      <div className="row">
        <div className="col-md-6 mb-2">
          <label className="form-label">LinkedIn Profile URL</label>
          <div className="input-group">
            <span className="input-group-text">linkedin.com/in/</span>
            <input
              type="text"
              className="form-control"
              value={
                profile.socialLinks.linkedIn?.replace("linkedin.com/in/", "") ||
                ""
              }
              onChange={(e) =>
                handleInputChange(
                  "socialLinks",
                  "linkedIn",
                  `linkedin.com/in/${e.target.value}`
                )
              }
            />
          </div>
        </div>
        <div className="col-md-6 mb-2">
          <label className="form-label">GitHub Profile URL</label>
          <div className="input-group">
            <span className="input-group-text">github.com/</span>
            <input
              type="text"
              className="form-control"
              value={
                profile.socialLinks.github?.replace("github.com/", "") || ""
              }
              onChange={(e) =>
                handleInputChange(
                  "socialLinks",
                  "github",
                  `github.com/${e.target.value}`
                )
              }
            />
          </div>
        </div>
      </div>
      <div className="mb-2">
        <label className="form-label">Personal Website/Portfolio</label>
        <input
          type="url"
          className="form-control"
          value={profile.socialLinks.portfolio || ""}
          onChange={(e) =>
            handleInputChange("socialLinks", "portfolio", e.target.value)
          }
        />
      </div>
      <div className="mb-2">
        <label className="form-label">
          Other Links (Behance, Dribbble, etc.)
        </label>
        {(profile.socialLinks.others || []).map((link, index) => (
          <div key={index} className="input-group mb-2">
            <input
              type="url"
              className="form-control"
              value={link || ""}
              onChange={(e) => {
                const updated = [...(profile.socialLinks.others || [])];
                updated[index] = e.target.value;
                setProfile((prev) => ({
                  ...prev,
                  socialLinks: { ...prev.socialLinks, others: updated },
                }));
              }}
            />
            <button
              className="btn btn-outline-danger"
              type="button"
              onClick={() => {
                const updated = [...(profile.socialLinks.others || [])];
                updated.splice(index, 1);
                setProfile((prev) => ({
                  ...prev,
                  socialLinks: { ...prev.socialLinks, others: updated },
                }));
              }}
            >
              Remove
            </button>
          </div>
        ))}
        <button
          type="button"
          className="btn btn-outline-primary mt-2"
          onClick={() => {
            const updated = [...(profile.socialLinks.others || []), ""];
            setProfile((prev) => ({
              ...prev,
              socialLinks: { ...prev.socialLinks, others: updated },
            }));
          }}
        >
          Add Another Link
        </button>
      </div>
    </ProfileSection>
  );

  // Social Links View
  const SocialLinksView = () => (
    <ProfileSection title="Social Links">
      <div className="mb-2">
        <h6>LinkedIn</h6>
        {profile.socialLinks?.linkedIn ? (
          <a
            href={`https://${profile.socialLinks.linkedIn}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary"
          >
            {profile.socialLinks.linkedIn}
          </a>
        ) : (
          <p className="text-muted">Not specified</p>
        )}
      </div>

      <div className="mb-2">
        <h6>GitHub</h6>
        {profile.socialLinks?.github ? (
          <a
            href={`https://${profile.socialLinks.github}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary"
          >
            {profile.socialLinks.github}
          </a>
        ) : (
          <p className="text-muted">Not specified</p>
        )}
      </div>

      <div className="mb-2">
        <h6>Portfolio</h6>
        {profile.socialLinks?.portfolio ? (
          <a
            href={
              profile.socialLinks.portfolio.startsWith("http")
                ? profile.socialLinks.portfolio
                : `https://${profile.socialLinks.portfolio}`
            }
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary"
          >
            {profile.socialLinks.portfolio}
          </a>
        ) : (
          <p className="text-muted">Not specified</p>
        )}
      </div>

      {profile.socialLinks?.others?.filter((link) => link).length > 0 && (
        <div className="mb-2">
          <h6>Other Links</h6>
          <ul className="list-unstyled">
            {profile.socialLinks.others
              .filter((link) => link)
              .map((link, index) => (
                <li key={index} className="mb-1">
                  <a
                    href={link.startsWith("http") ? link : `https://${link}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary"
                  >
                    {link}
                  </a>
                </li>
              ))}
          </ul>
        </div>
      )}
    </ProfileSection>
  );

  // Achievements Form
  const AchievementsForm = () => (
    <ProfileSection title="Achievements & Projects">
      {profile.achievements.map((ach, index) => (
        <div key={index} className="achievement-item mb-3 p-3 border rounded">
          <div className="row">
            <div className="col-md-6 mb-2">
              <label className="form-label">Title</label>
              <input
                type="text"
                className="form-control"
                value={ach.title}
                onChange={(e) => {
                  const updated = [...profile.achievements];
                  updated[index].title = e.target.value;
                  setProfile((prev) => ({ ...prev, achievements: updated }));
                }}
              />
            </div>
            <div className="col-md-6 mb-2">
              <label className="form-label">Year</label>
              <input
                type="text"
                className="form-control"
                value={ach.year}
                onChange={(e) => {
                  const updated = [...profile.achievements];
                  updated[index].year = e.target.value;
                  setProfile((prev) => ({ ...prev, achievements: updated }));
                }}
              />
            </div>
          </div>
          <div className="mb-2">
            <label className="form-label">Description</label>
            <textarea
              className="form-control"
              rows="2"
              value={ach.description}
              onChange={(e) => {
                const updated = [...profile.achievements];
                updated[index].description = e.target.value;
                setProfile((prev) => ({ ...prev, achievements: updated }));
              }}
            />
          </div>
          <div className="mb-2">
            <label className="form-label">Project Link (if applicable)</label>
            <input
              type="url"
              className="form-control"
              value={ach.link || ""}
              onChange={(e) => {
                const updated = [...profile.achievements];
                updated[index].link = e.target.value;
                setProfile((prev) => ({ ...prev, achievements: updated }));
              }}
            />
          </div>
          <button
            type="button"
            className="btn btn-outline-danger btn-sm"
            onClick={() => removeArrayItem("achievements", index)}
          >
            Remove
          </button>
        </div>
      ))}
      <button
        type="button"
        className="btn btn-outline-primary mt-2"
        onClick={() =>
          addArrayItem("achievements", {
            title: "",
            description: "",
            year: "",
            link: "",
          })
        }
      >
        Add Achievement/Project
      </button>
    </ProfileSection>
  );

  // Achievements View
  const AchievementsView = () => (
    <ProfileSection title="Achievements">
      {profile.achievements.length > 0 ? (
        profile.achievements.map((ach, index) => (
          <div key={index} className="achievement-item mb-3 p-3 border rounded">
            <h5>{ach.title}</h5>
            <p className="text-muted">{ach.year}</p>
            <p>{ach.description}</p>
            {ach.link && (
              <a href={ach.link} target="_blank" rel="noopener noreferrer">
                View Project
              </a>
            )}
          </div>
        ))
      ) : (
        <p>No achievements added yet</p>
      )}
    </ProfileSection>
  );

  // Certifications Form
  const CertificationsForm = () => (
    <ProfileSection title="Certifications">
      {profile.certifications.map((cert, index) => (
        <div key={index} className="certification-item mb-3 p-3 border rounded">
          <div className="row">
            <div className="col-md-6 mb-2">
              <label className="form-label">Certification Name</label>
              <input
                type="text"
                className="form-control"
                value={cert.name}
                onChange={(e) => {
                  const updated = [...profile.certifications];
                  updated[index].name = e.target.value;
                  setProfile((prev) => ({ ...prev, certifications: updated }));
                }}
              />
            </div>
            <div className="col-md-6 mb-2">
              <label className="form-label">Issuing Organization</label>
              <input
                type="text"
                className="form-control"
                value={cert.organization}
                onChange={(e) => {
                  const updated = [...profile.certifications];
                  updated[index].organization = e.target.value;
                  setProfile((prev) => ({ ...prev, certifications: updated }));
                }}
              />
            </div>
          </div>
          <div className="row">
            <div className="col-md-4 mb-2">
              <label className="form-label">Issue Date</label>
              <input
                type="date"
                className="form-control"
                value={cert.issueDate}
                onChange={(e) => {
                  const updated = [...profile.certifications];
                  updated[index].issueDate = e.target.value;
                  setProfile((prev) => ({ ...prev, certifications: updated }));
                }}
              />
            </div>
            <div className="col-md-4 mb-2">
              <label className="form-label">Expiry Date</label>
              <input
                type="date"
                className="form-control"
                value={cert.expiryDate}
                onChange={(e) => {
                  const updated = [...profile.certifications];
                  updated[index].expiryDate = e.target.value;
                  setProfile((prev) => ({ ...prev, certifications: updated }));
                }}
              />
            </div>
            <div className="col-md-4 mb-2">
              <label className="form-label">Credential ID</label>
              <input
                type="text"
                className="form-control"
                value={cert.credentialId}
                onChange={(e) => {
                  const updated = [...profile.certifications];
                  updated[index].credentialId = e.target.value;
                  setProfile((prev) => ({ ...prev, certifications: updated }));
                }}
              />
            </div>
          </div>
          <button
            type="button"
            className="btn btn-outline-danger btn-sm"
            onClick={() => removeArrayItem("certifications", index)}
          >
            Remove
          </button>
        </div>
      ))}
      <button
        type="button"
        className="btn btn-outline-primary mt-2"
        onClick={() =>
          addArrayItem("certifications", {
            name: "",
            organization: "",
            issueDate: "",
            expiryDate: "",
            credentialId: "",
          })
        }
      >
        Add Certification
      </button>
    </ProfileSection>
  );

  // Certifications View
  const CertificationsView = () => (
    <ProfileSection title="Certifications">
      {profile.certifications.length > 0 ? (
        profile.certifications.map((cert, index) => (
          <div
            key={index}
            className="certification-item mb-3 p-3 border rounded"
          >
            <h5>{cert.name}</h5>
            <p className="text-muted">{cert.organization}</p>
            <p>Issued: {cert.issueDate}</p>
            {cert.expiryDate && <p>Expires: {cert.expiryDate}</p>}
            {cert.credentialId && <p>Credential ID: {cert.credentialId}</p>}
          </div>
        ))
      ) : (
        <p>No certifications added yet</p>
      )}
    </ProfileSection>
  );

  // Render active section based on mode (edit/view)
  const renderActiveSection = () => {
    if (isEditing) {
      switch (activeSection) {
        case "basic":
          return <BasicInfoForm />;
        case "education":
          return <EducationForm />;
        case "experience":
          return <WorkExperienceForm />;
        case "skills":
          return <SkillsForm />;
        case "certifications":
          return <CertificationsForm />;
        case "languages":
          return <LanguagesForm />;
        case "preferences":
          return <CareerPreferencesForm />;
        case "social":
          return <SocialLinksForm />;
        case "achievements":
          return <AchievementsForm />;
        default:
          return null;
      }
    } else {
      switch (activeSection) {
        case "basic":
          return <BasicInfoView />;
        case "education":
          return <EducationView />;
        case "experience":
          return <WorkExperienceView />;
        case "skills":
          return <SkillsView />;
        case "certifications":
          return <CertificationsView />;
        case "languages":
          return <LanguagesView />;
        case "preferences":
          return <CareerPreferencesView />;
        case "social":
          return <SocialLinksView />;
        case "achievements":
          return <AchievementsView />;
        default:
          return null;
      }
    }
  };

  return (
    <div className="profile-management-container">
      {/* Mobile Navigation */}
      <div className="d-block d-md-none mobile-profile-nav mb-4">
        <div className="profile-card-mobile text-center mb-3">
          <img
            src={profile.basicInfo.profilePhoto}
            alt="Profile"
            className="profile-img rounded-circle mb-2"
          />
          <h5>{profile.basicInfo.fullName || "Your Name"}</h5>
        </div>

        <div className="profile-sections-mobile">
          <select
            className="form-select"
            value={activeSection}
            onChange={(e) => setActiveSection(e.target.value)}
          >
            <option value="basic">Basic Information</option>
            <option value="education">Education</option>
            <option value="experience">Work Experience</option>
            <option value="skills">Skills</option>
            <option value="certifications">Certifications</option>
            <option value="languages">Languages</option>
            <option value="preferences">Career Preferences</option>
            <option value="social">Social Links</option>
            <option value="achievements">Achievements</option>
          </select>
        </div>

        <div className="text-center mt-3">
          <button
            className="btn btn-outline-primary btn-sm"
            onClick={() => setIsEditing(!isEditing)}
          >
            {isEditing ? "Cancel Editing" : "Edit Profile"}
          </button>
        </div>
      </div>

      <div className="row">
        {/* Desktop Sidebar */}
        <div className="col-md-3 d-none d-md-block">
          <div className="profile-sidebar">
            <div className="profile-card text-center mb-4">
              <img
                src={profile.basicInfo.profilePhoto}
                alt="Profile"
                className="profile-img rounded-circle mb-3"
              />
              <h4>{profile.basicInfo.fullName || "Your Name"}</h4>
              <p className="text-muted">Job Seeker</p>
              <button
                className="btn btn-outline-primary btn-sm"
                onClick={() => setIsEditing(!isEditing)}
              >
                {isEditing ? "Cancel Editing" : "Edit Profile"}
              </button>
            </div>

            <nav className="profile-sections">
              {[
                { id: "basic", label: "Basic Information" },
                { id: "education", label: "Education" },
                { id: "experience", label: "Work Experience" },
                { id: "skills", label: "Skills" },
                { id: "certifications", label: "Certifications" },
                { id: "languages", label: "Languages" },
                { id: "preferences", label: "Career Preferences" },
                { id: "social", label: "Social Links" },
                { id: "achievements", label: "Achievements" },
              ].map((section) => (
                <button
                  key={section.id}
                  className={`section-btn ${
                    activeSection === section.id ? "active" : ""
                  }`}
                  onClick={() => setActiveSection(section.id)}
                >
                  {section.label}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="col-md-9">
          <div className="profile-content-container">
            {isEditing ? (
              <form onSubmit={handleSubmit}>
                {renderActiveSection()}
                <div className="text-end mt-3">
                  <button type="submit" className="btn btn-primary">
                    Save Changes
                  </button>
                </div>
              </form>
            ) : (
              <div>{renderActiveSection()}</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// Helper component for consistent section styling
const ProfileSection = ({ title, children }) => {
  return (
    <div className="profile-section">
      <h3 className="section-title mb-3">{title}</h3>
      {children}
    </div>
  );
};

export default ProfileManagement;
