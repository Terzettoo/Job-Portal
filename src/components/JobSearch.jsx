import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./JobSearch.css";

const JobSearch = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [location, setLocation] = useState("");
  const [experience, setExperience] = useState("");
  const [jobTypeFilter, setJobTypeFilter] = useState([]);
  const [salaryRange, setSalaryRange] = useState([0, 50]);
  const [postedDate, setPostedDate] = useState("");
  const [industry, setIndustry] = useState("");
  const [skills, setSkills] = useState([]);
  const [sortBy, setSortBy] = useState("mostRecent");
  const [currentPage, setCurrentPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);

  const jobsPerPage = 8;

  const allJobs = [
    {
      id: 1,
      title: "Technical Support Specialist",
      type: "FULL-TIME",
      salary: [15, 18],
      company: "Google Inc.",
      location: "Bengaluru, Karnataka",
      logo: "/images/google.png",
      postedDate: "2023-05-15",
      description:
        "Provide technical support for Google's products and services to customers worldwide.",
      skills: ["Customer Support", "Troubleshooting", "Communication"],
      experience: "3-5",
      industry: "IT",
      remote: false,
    },
    {
      id: 2,
      title: "Graphic designer",
      type: "FULL-TIME",
      salary: [12, 15],
      company: "Apple",
      location: "Mumbai, Maharashtra",
      logo: "/images/apple.png",
      postedDate: "2023-06-10",
      description:
        "Create visually stunning designs for Apple's marketing campaigns and products.",
      skills: ["Adobe Creative Suite", "UI Design", "Typography"],
      experience: "0-1",
      industry: "Design",
      remote: true,
    },
    {
      id: 3,
      title: "Project Manager",
      type: "PART-TIME",
      salary: [10, 12],
      company: "Flipkart",
      location: "Hyderabad, Telangana",
      logo: "/images/flipkart.png",
      postedDate: "2023-06-05",
      description:
        "Manage e-commerce projects and coordinate between cross-functional teams.",
      skills: ["Agile", "Scrum", "Leadership"],
      experience: "8-10",
      industry: "E-commerce",
      remote: false,
    },
    {
      id: 4,
      title: "Software engineer",
      type: "FULL-TIME",
      salary: [18, 22],
      company: "IBM",
      location: "Chennai, Tamil Nadu",
      logo: "/images/ibm.png",
      postedDate: "2023-06-12",
      description:
        "Develop and maintain enterprise software solutions for global clients.",
      skills: ["Java", "Python", "SQL"],
      experience: "3-5",
      industry: "IT",
      remote: true,
    },
    {
      id: 5,
      title: "Visual Designer",
      type: "FULL-TIME",
      salary: [11, 14],
      company: "Microsoft",
      location: "Pune, Maharashtra",
      logo: "/images/microsoft.png",
      postedDate: "2023-06-08",
      description:
        "Create visual concepts to communicate ideas that inspire and inform customers.",
      skills: ["Illustration", "Branding", "Prototyping"],
      experience: "3-5",
      industry: "Design",
      remote: false,
    },
    {
      id: 6,
      title: "UI/UX designer",
      type: "FULL-TIME",
      salary: [13, 16],
      company: "Youtube",
      location: "Ahmedabad, Gujarat",
      logo: "/images/youtube.png",
      postedDate: "2023-05-30",
      description:
        "Design user interfaces and experiences for YouTube's web and mobile platforms.",
      skills: ["Figma", "User Research", "Wireframing"],
      experience: "3-5",
      industry: "Design",
      remote: true,
    },
    {
      id: 7,
      title: "Product designer",
      type: "FULL-TIME",
      salary: [14, 17],
      company: "Apple",
      location: "Kochi, Kerala",
      logo: "/images/apple.png",
      postedDate: "2023-06-15",
      description:
        "Design innovative products that enhance user experience and align with brand.",
      skills: ["Industrial Design", "3D Modeling", "Prototyping"],
      experience: "8-10",
      industry: "Design",
      remote: false,
    },
    {
      id: 8,
      title: "Networking engineer",
      type: "FULL-TIME",
      salary: [12, 15],
      company: "Flipkart",
      location: "Jaipur, Rajasthan",
      logo: "/images/flipkart.png",
      postedDate: "2023-06-01",
      description:
        "Maintain and optimize network infrastructure for e-commerce operations.",
      skills: ["Cisco", "Routing", "Firewalls"],
      experience: "3-5",
      industry: "IT",
      remote: false,
    },
    {
      id: 9,
      title: "Marketing manager",
      type: "PART-TIME",
      salary: [9, 11],
      company: "Google Inc.",
      location: "Lucknow, Uttar Pradesh",
      logo: "/images/google.png",
      postedDate: "2023-05-25",
      description:
        "Develop and implement marketing strategies to promote Google's products.",
      skills: ["Digital Marketing", "SEO", "Content Strategy"],
      experience: "8-10",
      industry: "Marketing",
      remote: true,
    },
    {
      id: 10,
      title: "Front end developer",
      type: "FULL-TIME",
      salary: [16, 20],
      company: "Microsoft",
      location: "Indore, Madhya Pradesh",
      logo: "/images/microsoft.png",
      postedDate: "2023-06-14",
      description:
        "Build responsive and interactive web applications using modern frameworks.",
      skills: ["React", "JavaScript", "CSS"],
      experience: "3-5",
      industry: "IT",
      remote: true,
    },
  ];

  const industries = [...new Set(allJobs.map((job) => job.industry))];
  const allSkills = [...new Set(allJobs.flatMap((job) => job.skills))];
  const experienceLevels = ["0-1", "1-3", "3-5", "5-8", "8-10", "10+"];

  const toggleJobType = (type) => {
    if (jobTypeFilter.includes(type)) {
      setJobTypeFilter(jobTypeFilter.filter((t) => t !== type));
    } else {
      setJobTypeFilter([...jobTypeFilter, type]);
    }
  };

  const toggleSkill = (skill) => {
    if (skills.includes(skill)) {
      setSkills(skills.filter((s) => s !== skill));
    } else {
      setSkills([...skills, skill]);
    }
  };

  const handleSalaryChange = (e, index) => {
    const value = parseInt(e.target.value) || 0;
    const newSalaryRange = [...salaryRange];
    newSalaryRange[index] = Math.min(Math.max(value, 0), 50); // Limit between 0 and 50
    setSalaryRange(newSalaryRange);
  };

  const filterJobs = () => {
    return allJobs.filter((job) => {
      // Search term filter
      const matchesSearch =
        searchTerm === "" ||
        job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.skills.some((skill) =>
          skill.toLowerCase().includes(searchTerm.toLowerCase())
        );

      // Location filter
      const matchesLocation =
        location === "" ||
        job.location.toLowerCase().includes(location.toLowerCase()) ||
        (location.toLowerCase() === "remote" && job.remote);

      // Experience filter
      const matchesExperience =
        experience === "" || job.experience === experience;

      // Job type filter
      const matchesJobType =
        jobTypeFilter.length === 0 ||
        jobTypeFilter.includes(job.type.split("-")[0]);

      // Salary filter
      const matchesSalary =
        job.salary[0] >= salaryRange[0] && job.salary[1] <= salaryRange[1];

      // Posted date filter
      const matchesPostedDate =
        postedDate === "" ||
        (postedDate === "24hr" && isWithinDays(job.postedDate, 1)) ||
        (postedDate === "7days" && isWithinDays(job.postedDate, 7)) ||
        (postedDate === "30days" && isWithinDays(job.postedDate, 30));

      // Industry filter
      const matchesIndustry =
        industry === "" ||
        job.industry.toLowerCase() === industry.toLowerCase();

      // Skills filter
      const matchesSkills =
        skills.length === 0 ||
        skills.every((skill) =>
          job.skills.map((s) => s.toLowerCase()).includes(skill.toLowerCase())
        );

      return (
        matchesSearch &&
        matchesLocation &&
        matchesExperience &&
        matchesJobType &&
        matchesSalary &&
        matchesPostedDate &&
        matchesIndustry &&
        matchesSkills
      );
    });
  };

  const isWithinDays = (dateString, days) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays <= days;
  };

  const sortJobs = (jobs) => {
    switch (sortBy) {
      case "mostRecent":
        return [...jobs].sort(
          (a, b) => new Date(b.postedDate) - new Date(a.postedDate)
        );
      case "salaryHigh":
        return [...jobs].sort((a, b) => b.salary[1] - a.salary[1]);
      case "salaryLow":
        return [...jobs].sort((a, b) => a.salary[0] - b.salary[0]);
      case "relevance":
      default:
        return jobs;
    }
  };

  const filteredAndSortedJobs = sortJobs(filterJobs());

  // Get current jobs for pagination
  const indexOfLastJob = currentPage * jobsPerPage;
  const indexOfFirstJob = indexOfLastJob - jobsPerPage;
  const currentJobs = filteredAndSortedJobs.slice(
    indexOfFirstJob,
    indexOfLastJob
  );
  const totalPages = Math.ceil(filteredAndSortedJobs.length / jobsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  const resetFilters = () => {
    setSearchTerm("");
    setLocation("");
    setExperience("");
    setJobTypeFilter([]);
    setSalaryRange([0, 50]);
    setPostedDate("");
    setIndustry("");
    setSkills([]);
    setCurrentPage(1);
  };

  const handleJobClick = (jobId) => {
    navigate(`/jobs/${jobId}`, {
      state: { job: allJobs.find((job) => job.id === jobId) },
    });
  };

  return (
    <section className="job-search">
      <div className="container">
        <div className="search-header">
          <h1>Explore Jobs</h1>
          <p>
            Find full-time, part-time, or freelance jobs that match your skills
            and passion
          </p>
        </div>

        <div className="search-container">
          <div className="search-box">
            <input
              type="text"
              placeholder="Enter Job Title / Company / Skills"
              className="search-input job-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <input
              type="text"
              placeholder="Enter Location"
              className="search-input location-input"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
            <select
              className="search-select experience-select"
              value={experience}
              onChange={(e) => setExperience(e.target.value)}
            >
              <option value="">Experience Level</option>
              {experienceLevels.map((level, index) => (
                <option key={index} value={level}>
                  {level} yrs
                </option>
              ))}
            </select>
            <button className="search-button" onClick={() => setCurrentPage(1)}>
              Search
            </button>
          </div>
        </div>

        <div
          className="filters-toggle"
          onClick={() => setShowFilters(!showFilters)}
        >
          {showFilters ? "Hide Filters" : "Show Filters"}
        </div>

        <div className="job-search-content">
          {(showFilters || window.innerWidth > 1024) && (
            <div className="filters-sidebar">
              <div className="filter-section">
                <h3>Job Type</h3>
                <div className="filter-options">
                  <label className="filter-checkbox">
                    <input
                      type="checkbox"
                      checked={jobTypeFilter.includes("FULL")}
                      onChange={() => toggleJobType("FULL")}
                    />
                    <span>Full-time</span>
                  </label>
                  <label className="filter-checkbox">
                    <input
                      type="checkbox"
                      checked={jobTypeFilter.includes("PART")}
                      onChange={() => toggleJobType("PART")}
                    />
                    <span>Part-time</span>
                  </label>
                </div>
              </div>

              <div className="filter-section">
                <h3>Salary Range (LPA)</h3>
                <div className="salary-range-inputs">
                  <div className="salary-input-group">
                    <label>Min</label>
                    <input
                      type="number"
                      min="0"
                      max="50"
                      value={salaryRange[0]}
                      onChange={(e) => handleSalaryChange(e, 0)}
                      className="salary-input"
                    />
                  </div>
                  <div className="salary-input-group">
                    <label>Max</label>
                    <input
                      type="number"
                      min="0"
                      max="50"
                      value={salaryRange[1]}
                      onChange={(e) => handleSalaryChange(e, 1)}
                      className="salary-input"
                    />
                  </div>
                </div>
              </div>

              <div className="filter-section">
                <h3>Posted Date</h3>
                <select
                  className="filter-select"
                  value={postedDate}
                  onChange={(e) => setPostedDate(e.target.value)}
                >
                  <option value="">Any Time</option>
                  <option value="24hr">Last 24 Hours</option>
                  <option value="7days">Last 7 Days</option>
                  <option value="30days">Last 30 Days</option>
                </select>
              </div>

              <div className="filter-section">
                <h3>Industry</h3>
                <select
                  className="filter-select"
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                >
                  <option value="">All Industries</option>
                  {industries.map((ind, index) => (
                    <option key={index} value={ind}>
                      {ind}
                    </option>
                  ))}
                </select>
              </div>

              <div className="filter-section">
                <h3>Experience</h3>
                <select
                  className="filter-select"
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                >
                  <option value="">All Experience Levels</option>
                  {experienceLevels.map((level, index) => (
                    <option key={index} value={level}>
                      {level} yrs
                    </option>
                  ))}
                </select>
              </div>

              <div className="filter-section">
                <h3>Skills</h3>
                <div className="skills-container">
                  {allSkills.map((skill, index) => (
                    <button
                      key={index}
                      className={`skill-tag ${
                        skills.includes(skill) ? "selected" : ""
                      }`}
                      onClick={() => toggleSkill(skill)}
                    >
                      {skill}
                    </button>
                  ))}
                </div>
              </div>

              <button className="reset-filters" onClick={resetFilters}>
                Reset All Filters
              </button>
            </div>
          )}

          <div className="jobs-main">
            <div className="jobs-header">
              <h2>
                {filteredAndSortedJobs.length}{" "}
                {filteredAndSortedJobs.length === 1 ? "Job" : "Jobs"} Found
              </h2>
              <div className="sort-options">
                <span>Sort by:</span>
                <select
                  className="sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="mostRecent">Most Recent</option>
                  <option value="relevance">Relevance</option>
                  <option value="salaryHigh">Salary (High to Low)</option>
                  <option value="salaryLow">Salary (Low to High)</option>
                </select>
              </div>
            </div>

            <div className="jobs-grid">
              {currentJobs.length > 0 ? (
                currentJobs.map((job) => (
                  <div
                    key={job.id}
                    className="job-card"
                    onClick={() => handleJobClick(job.id)}
                    style={{ cursor: "pointer" }}
                  >
                    <div className="job-header-jobsearch">
                      <h3 className="job-title">{job.title}</h3>
                      <button
                        className="bookmark-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          // Handle bookmark functionality here
                        }}
                      >
                        <img src="/images/bookmark1.png" alt="Bookmark" />
                      </button>
                    </div>

                    <p className="job-description">{job.description}</p>

                    <div className="job-meta">
                      <p className="salary">
                        Salary: ₹{job.salary[0]}L - ₹{job.salary[1]}L PA
                      </p>
                      <p className="experience">
                        Experience: {job.experience} yrs
                      </p>
                    </div>

                    <div className="job-skills">
                      {job.skills.map((skill, index) => (
                        <span key={index} className="skill-badge">
                          {skill}
                        </span>
                      ))}
                    </div>

                    <div className="job-type-container">
                      <span className={`job-type ${job.type.toLowerCase()}`}>
                        {job.type}
                      </span>
                      <span className="posted-date">
                        {formatPostedDate(job.postedDate)}
                      </span>
                    </div>

                    <div className="company-info">
                      <div className="company-logo">
                        <img src={job.logo} alt={job.company} />
                      </div>
                      <div className="company-details">
                        <p className="company-name">
                          <img
                            src="/images/company-icon.png"
                            alt="Company"
                            className="company-icon"
                          />
                          {job.company}
                        </p>
                        <p className="location">
                          <img
                            src="/images/MapPin.png"
                            alt="Location"
                            className="location-icon"
                          />
                          {job.location} {job.remote && "(Remote)"}
                        </p>
                      </div>
                    </div>

                    <div className="job-footer">
                      <button
                        className="apply-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          // Handle apply functionality here
                        }}
                      >
                        Apply Now
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="no-results">
                  <p>
                    No jobs found matching your criteria. Try adjusting your
                    filters.
                  </p>
                  <button className="reset-filters" onClick={resetFilters}>
                    Reset Filters
                  </button>
                </div>
              )}
            </div>

            {filteredAndSortedJobs.length > jobsPerPage && (
              <div className="pagination">
                <button
                  className="prev-btn"
                  onClick={() => paginate(currentPage - 1)}
                  disabled={currentPage === 1}
                >
                  ←
                </button>
                <div className="page-numbers">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                    (number) => (
                      <button
                        key={number}
                        className={currentPage === number ? "current" : ""}
                        onClick={() => paginate(number)}
                      >
                        {number.toString().padStart(2, "0")}
                      </button>
                    )
                  )}
                </div>
                <button
                  className="next-btn"
                  onClick={() => paginate(currentPage + 1)}
                  disabled={currentPage === totalPages}
                >
                  →
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

const formatPostedDate = (dateString) => {
  const date = new Date(dateString);
  const now = new Date();
  const diffTime = Math.abs(now - date);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return "Today";
  if (diffDays === 1) return "Yesterday";
  if (diffDays < 7) return `${diffDays} days ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
  return `${Math.floor(diffDays / 30)} months ago`;
};

export default JobSearch;
