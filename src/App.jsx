import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import NotificationToast from './components/NotificationToast';
import DemoProtectedRoute from './components/DemoProtectedRoute';

import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import ServicesPage from './pages/ServicesPage';
import JobsPage from './pages/JobsPage';
import JobDetailsPage from './pages/JobDetailsPage';
import InternshipsPage from './pages/InternshipsPage';
import InternshipDetailsPage from './pages/InternshipDetailsPage';
import FreelancePage from './pages/FreelancePage';
import ProjectDetailsPage from './pages/ProjectDetailsPage';
import SkillsPage from './pages/SkillsPage';
import SkillDetailsPage from './pages/SkillDetailsPage';
import CompaniesPage from './pages/CompaniesPage';
import EventsPage from './pages/EventsPage';
import ResumeBuilderPage from './pages/ResumeBuilderPage';
import SettingsPage from './pages/SettingsPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import ProfilePage from './pages/ProfilePage';
import EditProfilePage from './pages/EditProfilePage';
import SavedPage from './pages/SavedPage';
import ApplicationsPage from './pages/ApplicationsPage';
import NotificationsPage from './pages/NotificationsPage';
import NotFoundPage from './pages/NotFoundPage';

import StudentDashboard from './dashboards/StudentDashboard';
import JobSeekerDashboard from './dashboards/JobSeekerDashboard';
import FreelancerDashboard from './dashboards/FreelancerDashboard';
import EmployerDashboard from './dashboards/EmployerDashboard';
import AdminDashboard from './dashboards/AdminDashboard';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Pages */}
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/services" element={<ServicesPage />} />

          {/* Opportunity Modules */}
          <Route path="/jobs" element={<JobsPage />} />
          <Route path="/jobs/:id" element={<JobDetailsPage />} />
          <Route path="/internships" element={<InternshipsPage />} />
          <Route path="/internships/:id" element={<InternshipDetailsPage />} />
          <Route path="/freelance" element={<FreelancePage />} />
          <Route path="/freelance/:id" element={<ProjectDetailsPage />} />
          <Route path="/skills" element={<SkillsPage />} />
          <Route path="/skills/:id" element={<SkillDetailsPage />} />
          <Route path="/companies" element={<CompaniesPage />} />
          <Route path="/companies/:slug" element={<CompaniesPage />} />
          <Route path="/events" element={<EventsPage />} />

          {/* Demo Auth Pages */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />

          {/* Role Dashboards (Frontend Demo Only) */}
          <Route
            path="/dashboard/student"
            element={
              <DemoProtectedRoute>
                <StudentDashboard />
              </DemoProtectedRoute>
            }
          />
          <Route
            path="/dashboard/job-seeker"
            element={
              <DemoProtectedRoute>
                <JobSeekerDashboard />
              </DemoProtectedRoute>
            }
          />
          <Route
            path="/dashboard/freelancer"
            element={
              <DemoProtectedRoute>
                <FreelancerDashboard />
              </DemoProtectedRoute>
            }
          />
          <Route
            path="/dashboard/employer"
            element={
              <DemoProtectedRoute>
                <EmployerDashboard />
              </DemoProtectedRoute>
            }
          />
          <Route
            path="/dashboard/admin"
            element={
              <DemoProtectedRoute>
                <AdminDashboard />
              </DemoProtectedRoute>
            }
          />

          {/* Account & Tracking */}
          <Route
            path="/profile"
            element={
              <DemoProtectedRoute>
                <ProfilePage />
              </DemoProtectedRoute>
            }
          />
          <Route
            path="/profile/edit"
            element={
              <DemoProtectedRoute>
                <EditProfilePage />
              </DemoProtectedRoute>
            }
          />
          <Route path="/saved" element={<SavedPage />} />
          <Route path="/applications" element={<ApplicationsPage />} />
          <Route path="/notifications" element={<NotificationsPage />} />
          <Route
            path="/resume-builder"
            element={
              <DemoProtectedRoute>
                <ResumeBuilderPage />
              </DemoProtectedRoute>
            }
          />
          <Route
            path="/settings"
            element={
              <DemoProtectedRoute>
                <SettingsPage />
              </DemoProtectedRoute>
            }
          />

          {/* 404 */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        <NotificationToast />
      </BrowserRouter>
    </AppProvider>
  );
}
