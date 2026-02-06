import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import jsPDF from "jspdf";
import api from "../api";
import StatCard from "./StatCard";
import { BookOpen, CheckCircle2 } from "lucide-react";

const LearnerCourses = () => {
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Get learner name from localStorage
  const storedUser = JSON.parse(localStorage.getItem("user") || "{}");
  const learnerName = storedUser.name || storedUser.fullName || "Learner";

  useEffect(() => {
    refreshCourses();
  }, []);

  const refreshCourses = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await api.get("/learner/courses");
      const enrollments = response.data || [];
      
      const courseList = enrollments.map(enrollment => ({
        _id: enrollment.courseId._id,
        name: enrollment.courseId.title,
        trainer: enrollment.courseId.trainerId?.name,
        completed: enrollment.completed || false,
        progress: enrollment.progress || 0
      }));
      
      setCourses(courseList);
    } catch (err) {
      console.error("Failed to load courses", err);
      setError("Failed to load courses from server");
      setCourses([]);
    } finally {
      setLoading(false);
    }
  };

  /* ================= RESET COURSE (DEMO) ================= */
  const resetCourse = async (courseId) => {
    try {
      await api.patch(`/learner/course/${courseId}/progress`, {
        progress: 0,
        completed: false,
        completedLessons: []
      });
      refreshCourses();
    } catch (err) {
      console.warn("Failed to reset course", err);
      setError("Failed to reset course");
    }
  };

  /* ================= CERTIFICATE ================= */

  const downloadCertificate = (course) => {
    const doc = new jsPDF("landscape");
    const w = doc.internal.pageSize.getWidth();
    const h = doc.internal.pageSize.getHeight();

    doc.rect(15, 15, w - 30, h - 30);
    doc.setFont("times", "bold");
    doc.setFontSize(26);
    doc.text("CERTIFICATE OF COMPLETION", w / 2, 40, { align: "center" });

    doc.setFontSize(18);
    doc.text(learnerName, w / 2, 85, { align: "center" });
    doc.text(course.name, w / 2, 115, { align: "center" });

    doc.setFontSize(12);
    doc.setFont("times", "normal");
    doc.text("This is to certify that", w / 2, 65, { align: "center" });
    
    doc.setFont("times", "bold");
    doc.setFontSize(16);
    doc.text(learnerName, w / 2, 80, { align: "center" });
    
    doc.setFont("times", "normal");
    doc.setFontSize(12);
    doc.text("has successfully completed the course", w / 2, 95, { align: "center" });
    
    doc.setFont("times", "italic");
    doc.setFontSize(14);
    doc.text(`"${course.name}"`, w / 2, 115, { align: "center" });
    
    doc.setFont("times", "normal");
    doc.setFontSize(12);
    doc.text(`Date: ${new Date().toLocaleDateString()}`, 30, h - 40);
    doc.text(`Certificate ID: CERT${Date.now()}`, 30, h - 30);
    
    doc.save(`${course.name}_Certificate.pdf`);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
          My Courses
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Continue learning or download certificates for completed courses.
        </p>
      </div>

      {error && (
        <div style={{ background: "#fee2e2", padding: "12px", borderRadius: "8px", color: "#991b1b" }}>
          {error}
        </div>
      )}

      {loading && (
        <div style={{ background: "#f3f4f6", padding: "20px", borderRadius: "12px", textAlign: "center" }}>
          Loading your courses...
        </div>
      )}

      {!loading && courses.length > 0 && (
        <>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <StatCard
              title="Total Courses"
              value={String(courses.length)}
              tone="blue"
              icon={<BookOpen className="h-5 w-5 text-blue-700" />}
            />
            <StatCard
              title="Completed Courses"
              value={String(courses.filter((c) => c.completed).length)}
              tone="emerald"
              icon={<CheckCircle2 className="h-5 w-5 text-emerald-700" />}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {courses.map((course) => {
              const completed = course.completed === true;
              return (
                <div
                  key={course._id}
                  className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-sm font-extrabold text-slate-900">
                      {course.name}
                    </h3>
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${
                        completed
                          ? "bg-emerald-50 text-emerald-700 ring-emerald-200"
                          : "bg-blue-50 text-blue-700 ring-blue-200"
                      }`}
                    >
                      {completed ? "Completed" : "In progress"}
                    </span>
                  </div>

                  <div className="mt-4 space-y-2">
                    {!completed ? (
                      <button
                        className="w-full rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
                        onClick={() =>
                          navigate(`/dashboard/learner/course/${course._id}`)
                        }
                      >
                        Continue learning
                      </button>
                    ) : (
                      <>
                        <button
                          className="w-full rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
                          onClick={() => downloadCertificate(course)}
                        >
                          Download certificate
                        </button>

                        <button
                          className="w-full rounded-xl border border-rose-200 bg-rose-50 px-4 py-2 text-sm font-semibold text-rose-800 hover:bg-rose-100"
                          onClick={() => resetCourse(course._id)}
                          title="Demo only"
                        >
                          Reset progress (demo)
                        </button>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

      {!loading && courses.length === 0 && !error && (
        <div style={{ background: "#f3f4f6", padding: "20px", borderRadius: "12px", textAlign: "center" }}>
          No courses found. Please contact your administrator.
        </div>
      )}
    </div>
  );
};

export default LearnerCourses;
