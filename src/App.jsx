import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { LanguageProvider } from './context/LanguageContext';
import { ReportDraftProvider } from './context/ReportDraftContext';
import AuthLayout from './layouts/AuthLayout';
import MainLayout from './layouts/MainLayout';
import ComplaintDetails from './pages/ComplaintDetails';
import ConfirmLocation from './pages/ConfirmLocation';
import Evidence from './pages/Evidence';
import Home from './pages/Home';
import IssueDetails from './pages/IssueDetails';
import Login from './pages/Login';
import MyComplaints from './pages/MyComplaints';
import Notifications from './pages/Notifications';
import Profile from './pages/Profile';
import ReportIssue from './pages/ReportIssue';
import ReviewComplaint from './pages/ReviewComplaint';
import StatusTimeline from './pages/StatusTimeline';
import SubmissionSuccess from './pages/SubmissionSuccess';

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  return children;
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <LanguageProvider>
          <ReportDraftProvider>
            <Routes>
              <Route element={<AuthLayout />}>
                <Route path="/login" element={<Login />} />
              </Route>

              <Route
                element={
                  <ProtectedRoute>
                    <MainLayout />
                  </ProtectedRoute>
                }
              >
                <Route path="/" element={<Home />} />
                <Route path="/report" element={<ReportIssue />} />
                <Route path="/report/details" element={<IssueDetails />} />
                <Route path="/report/location" element={<ConfirmLocation />} />
                <Route path="/report/review" element={<ReviewComplaint />} />
                <Route path="/report/success" element={<SubmissionSuccess />} />
                <Route path="/complaints" element={<MyComplaints />} />
                <Route path="/complaints/:id" element={<ComplaintDetails />} />
                <Route path="/complaints/:id/timeline" element={<StatusTimeline />} />
                <Route path="/complaints/:id/evidence" element={<Evidence />} />
                <Route path="/notifications" element={<Notifications />} />
                <Route path="/profile" element={<Profile />} />
              </Route>

              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </ReportDraftProvider>
        </LanguageProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
