import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import UserProgress from "./pages/UserProgress";
import LearnerCourseDetail from "./components/LearnerCourseDetail";
import ProtectedRoute from "./components/ProtectedRoute";
import DashboardLayout from "./components/DashboardLayout";
import DashboardIndexRedirect from "./components/DashboardIndexRedirect";
import AdminPanel from "./components/AdminPanel";
import AdminAnalytics from "./pages/AdminAnalytics";
import AdminUsers from "./pages/AdminUsers";
import TrainerPanel from "./components/TrainerPanel";
import LearnerPanel from "./components/LearnerPanel";
import LearnerCourses from "./components/LearnerCourses";

function App() {
  return (
    <Routes>
      {/* PUBLIC */}
      <Route path="/login" element={<Login />} />

      {/* DASHBOARD (ALL ROLES) */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<DashboardIndexRedirect />} />

        {/* ADMIN */}
        <Route path="admin" element={<AdminPanel />} />
        <Route path="admin/analytics" element={<AdminAnalytics />} />
        <Route path="admin/users" element={<AdminUsers />} />
        <Route path="admin/users/:id" element={<UserProgress />} />

        {/* TRAINER */}
        <Route path="trainer" element={<TrainerPanel />} />

        {/* LEARNER */}
        <Route path="learner" element={<LearnerPanel />} />
        <Route path="learner/courses" element={<LearnerCourses />} />
        <Route path="learner/course/:id" element={<LearnerCourseDetail />} />
      </Route>

      {/* FALLBACK */}
      <Route path="*" element={<Navigate to="/login" />} />
    </Routes>
  );
}

export default App;
