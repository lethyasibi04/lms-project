import { Navigate } from "react-router-dom";

export default function DashboardIndexRedirect() {
  const storedUser = (() => {
    try {
      return JSON.parse(localStorage.getItem("user") || "null");
    } catch {
      return null;
    }
  })();

  const role = storedUser?.role || localStorage.getItem("role") || "admin";

  if (role === "trainer") return <Navigate to="trainer" replace />;
  if (role === "learner") return <Navigate to="learner" replace />;
  return <Navigate to="admin" replace />;
}

