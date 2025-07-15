import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import EmployerAuth from "./components/EmployerAuth";
import ProfileManagement from "./components/Jobseeker/ProfileManagement";
import SavedJobs from "./components/Jobseeker/SavedJobs";
import ApplicationHistory from "./components/Jobseeker/ApplicationHistory";
import EmployerDashboard from "./components/EmployerDashboard";
import EmployerProfile from "./components/EmployerProfile";
import PostJob from "./components/PostJob";
import JobDetails from "./components/JobDetail";
import ManageJobs from "./components/ManageJobs";
import ManageApplications from "./components/ManageApplications";
import CandidateProfile from "./components/CandidateProfile";
import EmpJobDetails from "./components/JobDetails";

// Import all your components
import JobSearch from "./components/JobSearch";
import Login from "./components/Login";
import Register from "./components/Register";
import UploadCV from "./components/UploadCV";
import AboutUs from "./components/AboutUs";
import Hero from "./components/Hero";
import HowItWorks from "./components/HowItWorks";
import JobCategories from "./components/JobCategories";
import FeatureJobs from "./components/FeatureJobs";
import CareerAdvice from "./components/CareerAdvice";
import Subscribe from "./components/Subscribe";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <main className="main-content">
          {" "}
          {/* Add this wrapper */}
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <Hero />
                  <HowItWorks />
                  <JobCategories />
                  <FeatureJobs />
                  <CareerAdvice />
                  <Subscribe />
                </>
              }
            />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/about-us" element={<AboutUs />} />

            {/* Employer Auth - Should NOT be protected */}
            <Route path="/employer-login" element={<EmployerAuth />} />

            {/* Protected Routes */}
            <Route
              path="/upload-cv"
              element={
                <ProtectedRoute requiredUserType="jobSeeker">
                  <UploadCV />
                </ProtectedRoute>
              }
            />

            <Route
              path="/manage-profile"
              element={
                <ProtectedRoute>
                  <ProfileManagement />
                </ProtectedRoute>
              }
            />

            <Route
              path="/saved-jobs"
              element={
                <ProtectedRoute>
                  <SavedJobs />
                </ProtectedRoute>
              }
            />
            <Route
              path="/application-history"
              element={
                <ProtectedRoute>
                  <ApplicationHistory />
                </ProtectedRoute>
              }
            />

            <Route
              path="/hot-jobs"
              element={
                <ProtectedRoute>
                  <JobSearch />
                </ProtectedRoute>
              }
            />

            <Route
              path="/employer-dashboard"
              element={
                <ProtectedRoute requiredUserType="employer">
                  <EmployerDashboard />
                </ProtectedRoute>
              }
            />

            <Route
              path="/employer-profile"
              element={
                <ProtectedRoute requiredUserType="employer">
                  <EmployerProfile />
                </ProtectedRoute>
              }
            />

            <Route
              path="/post-job"
              element={
                <ProtectedRoute requiredUserType="employer">
                  <PostJob />
                </ProtectedRoute>
              }
            />

            <Route
              path="/manage-jobs"
              element={
                <ProtectedRoute requiredUserType="employer">
                  <ManageJobs />
                </ProtectedRoute>
              }
            />

            <Route
              path="/job-details"
              element={
                <ProtectedRoute>
                  <JobDetails />
                </ProtectedRoute>
              }
            />

            <Route
              path="/add-job"
              element={
                <ProtectedRoute requiredUserType="employer">
                  <addJob />
                </ProtectedRoute>
              }
            />

            <Route
              path="/manage-applications"
              element={
                <ProtectedRoute requiredUserType="employer">
                  <ManageApplications />
                </ProtectedRoute>
              }
            />

            <Route
              path="/candidate-profile/:id"
              element={<CandidateProfile />}
            />

            <Route path="/job/:id" element={<EmpJobDetails />} />

            <Route path="/jobs" element={<JobSearch />} />
            <Route path="/jobs/:id" element={<JobDetails />} />
          </Routes>
        </main>
        <Footer />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
