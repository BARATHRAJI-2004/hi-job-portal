import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { ViewProvider, useView } from './context/ViewContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import ViewToggle from './components/Layout/ViewToggle';
import PhoneFrame from './components/Layout/PhoneFrame';
import Navbar from './components/Layout/Navbar';
import Sidebar from './components/Layout/Sidebar';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Sponsors from './pages/Sponsors';

// Job Seeker
import SeekerDashboard from './pages/JobSeeker/Dashboard';
import SeekerProfile from './pages/JobSeeker/Profile';
import JobList from './pages/JobSeeker/JobList';
import AppliedJobs from './pages/JobSeeker/AppliedJobs';

// Employer
import EmployerDashboard from './pages/Employer/Dashboard';
import PostJob from './pages/Employer/PostJob';
import MyJobs from './pages/Employer/MyJobs';
import Applicants from './pages/Employer/Applicants';

// Admin
import AdminDashboard from './pages/Admin/Dashboard';
import ManageUsers from './pages/Admin/ManageUsers';
import ManageJobs from './pages/Admin/ManageJobs';

import './App.css';

function DashboardLayout({ children }) {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" />;

  return (
    <>
      <Navbar />
      <div className="layout-with-sidebar">
        <Sidebar />
        <main className="main-content">
          {children}
        </main>
      </div>
    </>
  );
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Job Seeker */}
      <Route path="/seeker/dashboard" element={<DashboardLayout><SeekerDashboard /></DashboardLayout>} />
      <Route path="/seeker/profile" element={<DashboardLayout><SeekerProfile /></DashboardLayout>} />
      <Route path="/seeker/jobs" element={<DashboardLayout><JobList /></DashboardLayout>} />
      <Route path="/seeker/applied" element={<DashboardLayout><AppliedJobs /></DashboardLayout>} />

      {/* Employer */}
      <Route path="/employer/dashboard" element={<DashboardLayout><EmployerDashboard /></DashboardLayout>} />
      <Route path="/employer/post-job" element={<DashboardLayout><PostJob /></DashboardLayout>} />
      <Route path="/employer/my-jobs" element={<DashboardLayout><MyJobs /></DashboardLayout>} />
      <Route path="/employer/applicants" element={<DashboardLayout><Applicants /></DashboardLayout>} />

      {/* Admin */}
      <Route path="/admin/dashboard" element={<DashboardLayout><AdminDashboard /></DashboardLayout>} />
      <Route path="/admin/users" element={<DashboardLayout><ManageUsers /></DashboardLayout>} />
      <Route path="/admin/jobs" element={<DashboardLayout><ManageJobs /></DashboardLayout>} />

      {/* Sponsors - accessible from dashboard too */}
      <Route path="/sponsors" element={<SponsorsWithLayout />} />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

function SponsorsWithLayout() {
  const { isAuthenticated } = useAuth();
  if (isAuthenticated) {
    return (
      <>
        <Navbar />
        <div className="layout-with-sidebar">
          <Sidebar />
          <main className="main-content">
            <Sponsors />
          </main>
        </div>
      </>
    );
  }
  return (
    <>
      <Navbar />
      <main style={{ padding: '32px 24px', maxWidth: '1200px', margin: '0 auto' }}>
        <Sponsors />
      </main>
    </>
  );
}

function AppContent() {
  const { viewMode } = useView();

  return (
    <>
      <ViewToggle />
      {viewMode === 'mobile' ? (
        <PhoneFrame>
          <AppRoutes />
        </PhoneFrame>
      ) : (
        <AppRoutes />
      )}
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ViewProvider>
          <AppContent />
        </ViewProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
