import { Routes, Route, Navigate } from "react-router-dom";
import AdminPanel from "../components/AdminPanel";
import TrainerPanel from "../components/TrainerPanel";
import LearnerPanel from "../components/LearnerPanel";
import LearnerCourses from "../components/LearnerCourses";
import LearnerCourseDetail from "../components/LearnerCourseDetail";

const Dashboard = () => {
  return (
    <Routes>

      {/* ADMIN */}
      <Route path="admin" element={<AdminPanel />} />

      {/* TRAINER */}
      <Route path="trainer" element={<TrainerPanel />} />

      {/* LEARNER HOME */}
      <Route path="learner" element={<LearnerPanel />} />

      {/* LEARNER COURSES LIST */}
      <Route path="learner/courses" element={<LearnerCourses />} />

      {/* ✅ THIS WAS MISSING (MOST IMPORTANT) */}
      <Route
        path="learner/course/:id"
        element={<LearnerCourseDetail />}
      />

      {/* FALLBACK */}
      <Route path="*" element={<Navigate to="/dashboard" />} />

    </Routes>
  );
};

export default Dashboard;
