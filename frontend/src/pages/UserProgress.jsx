import jsPDF from "jspdf";
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api";
import UserProgressLineChart from "../components/Charts/UserProgressLineChart";

const sampleUser = (id) => ({
  _id: id,
  name: id === "admin" ? "Admin User" : `Learner ${id}`,
  role: id === "admin" ? "Admin" : "Learner",
  courses: 3,
  engagement: "High",
  status: "On Track",
  avgCompletion: 72,
  weeklyGrowth: 12,
  assessments: 8,
  courseData: [
    { course: "React Fundamentals", progress: 75 },
    { course: "Node.js Basics", progress: 65 },
    { course: "MongoDB Essentials", progress: 82 }
  ]
});

const UserProgress = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;
    setLoading(true);

    if (!id) {
      setUser(sampleUser("unknown"));
      setLoading(false);
      return () => (mounted = false);
    }

    api
      .get(`/admin/users/${id}`)
      .then((res) => {
        if (!mounted) return;
        if (res.data) {
          setUser(res.data);
        } else {
          // fallback to sensible sample with id reflected
          setUser(sampleUser(id));
        }
        setLoading(false);
      })
      .catch((err) => {
        console.warn("Failed to load user, using sample", err);
        if (!mounted) return;
        setUser(sampleUser(id));
        setError("Could not load user from server — showing fallback data.");
        setLoading(false);
      });

    return () => (mounted = false);
  }, [id]);

  /* ================= PDF DOWNLOAD ================= */

  const downloadReport = () => {
    const doc = new jsPDF();
    let y = 20;

    doc.setFontSize(16);
    doc.text("LMS – USER PROGRESS REPORT", 20, y);
    y += 8;
    doc.line(20, y, 190, y);
    y += 10;

    doc.setFontSize(13);
    doc.text("User Information", 20, y);
    y += 8;

    doc.setFontSize(11);
    doc.text(`Name: ${user.name}`, 25, y); y += 6;
    doc.text(`Role: ${user.role}`, 25, y); y += 6;
    doc.text(`Courses Enrolled: ${user.courses}`, 25, y); y += 6;
    doc.text(`Engagement Level: ${user.engagement}`, 25, y); y += 6;
    doc.text(`Learning Status: ${user.status}`, 25, y); y += 10;

    doc.setFontSize(13);
    doc.text("Performance Metrics", 20, y);
    y += 8;

    doc.setFontSize(11);
    doc.text(`Average Completion: ${user.avgCompletion}%`, 25, y); y += 6;
    doc.text(`Weekly Growth: +${user.weeklyGrowth}%`, 25, y); y += 6;
    doc.text(`Assessments Completed: ${user.assessments}`, 25, y); y += 10;

    doc.setFontSize(13);
    doc.text("Course-wise Progress", 20, y);
    y += 8;

    doc.setFontSize(11);
    doc.text("Course Name", 25, y);
    doc.text("Progress (%)", 120, y);
    doc.text("Status", 160, y);
    y += 5;
    doc.line(25, y, 190, y);
    y += 6;

    user.courseData.forEach(course => {
      doc.text(course.course, 25, y);
      doc.text(`${course.progress}`, 130, y);
      doc.text(course.progress >= 70 ? "Good" : "Needs Attention", 160, y);
      y += 6;
    });

    y += 10;
    doc.setFontSize(9);
    doc.text(`Generated on: ${new Date().toLocaleString()}`, 20, y);

    doc.save(`${(user && user.name) || 'user'}_Progress_Report.pdf`);
  };

  /* ================= UI ================= */

  if (loading) {
    return (
      <div style={page}>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600">Loading user…</div>
      </div>
    );
  }

  return (
    <div style={page}>

      {/* HEADER */}
      <div style={header}>
        <div>
          <h1>User Progress</h1>
          <p style={breadcrumb}>
            Admin → User Management → <strong>{user?.name || 'User'}</strong>
          </p>
        </div>

        <button style={downloadBtn} onClick={downloadReport} disabled={!user}>
          ⬇ Download Report
        </button>
      </div>

      {/* KPI CARDS */}
      {error ? (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800 mb-3">{error}</div>
      ) : null}

      <div style={kpiGrid}>
        <KPI title="Avg Completion" value={`${user?.avgCompletion ?? '—'}%`} color="#2563eb" />
        <KPI title="Weekly Growth" value={`+${user?.weeklyGrowth ?? 0}%`} color="#16a34a" />
        <KPI title="Assessments" value={user?.assessments ?? '—'} color="#7c3aed" />
        <KPI title="Learning Status" value={user?.status ?? '—'} color="#15803d" />
      </div>

      {/* INFO */}
      <div style={infoGrid}>
        <Info label="Name" value={user?.name || '—'} />
        <Info label="Role" value={user?.role || '—'} />
        <Info label="Courses Enrolled" value={user?.courses ?? '—'} />
        <Info label="Engagement Level" value={user?.engagement || '—'} />
      </div>

      {/* ======= FIXED ANALYTICS SECTION ======= */}
      <div style={section}>
        <h2>Weekly Progress Analysis</h2>

        <div style={analyticsGridImproved}>
          {/* Chart */}
          <div style={chartCard}>
            <UserProgressLineChart data={user?.progressHistory || undefined} />
          </div>

          {/* Analytics KPIs */}
          <div style={analyticsKpis}>
            <AnalyticsKPI
              title="Current Week Progress"
              value={`${user?.avgCompletion ?? '—'}%`}
              sub="Week 4 completion"
              color="#2563eb"
            />
            <AnalyticsKPI
              title="Weekly Growth"
              value={`+${user?.weeklyGrowth ?? 0}%`}
              sub="Compared to last week"
              color="#16a34a"
            />
            <AnalyticsKPI
              title="Risk Indicator"
              value={user?.riskLevel || 'Low'}
              sub="Learner is on track"
              color="#15803d"
            />
          </div>
        </div>
      </div>

      {/* COURSE TABLE */}
      <div style={section}>
        <h2>Course-wise Progress</h2>

        <table style={courseTable}>
          <thead>
            <tr>
              <th>Course</th>
              <th style={{ textAlign: "center" }}>Progress</th>
              <th style={{ textAlign: "center" }}>Status</th>
            </tr>
          </thead>

          <tbody>
            {(user?.courseData || []).map(course => (
              <CourseRow
                key={course.course}
                name={course.course}
                progress={course.progress}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

/* ================= COMPONENTS ================= */

const KPI = ({ title, value, color }) => (
  <div style={{ ...kpiCard, borderLeft: `6px solid ${color}` }}>
    <p style={kpiTitle}>{title}</p>
    <h2 style={{ color }}>{value}</h2>
  </div>
);

const Info = ({ label, value }) => (
  <div style={infoCard}>
    <p style={infoLabel}>{label}</p>
    <h3>{value}</h3>
  </div>
);

const AnalyticsKPI = ({ title, value, sub, color }) => (
  <div style={{ ...analyticsKpiCard, borderLeft: `5px solid ${color}` }}>
    <p style={analyticsKpiTitle}>{title}</p>
    <h2 style={{ color }}>{value}</h2>
    <p style={analyticsKpiSub}>{sub}</p>
  </div>
);

const CourseRow = ({ name, progress }) => (
  <tr>
    <td>{name}</td>
    <td style={{ textAlign: "center" }}>
      <div style={progressWrap}>
        <div style={{ ...progressFill, width: `${progress}%` }} />
      </div>
      <span style={progressText}>{progress}%</span>
    </td>
    <td style={{ textAlign: "center" }}>
      <span style={progress >= 70 ? statusGood : statusWarning}>
        {progress >= 70 ? "Good" : "Needs Attention"}
      </span>
    </td>
  </tr>
);

/* ================= STYLES ================= */

const page = {
  background: "transparent",
  padding: 0,
  minHeight: "auto"
};

const header = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: "25px"
};

const breadcrumb = {
  color: "#6b7280",
  fontSize: "14px"
};

const downloadBtn = {
  padding: "10px 18px",
  borderRadius: "10px",
  border: "none",
  background: "#111827",
  color: "#fff",
  cursor: "pointer"
};

const kpiGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(4,1fr)",
  gap: "20px",
  marginBottom: "30px"
};

const kpiCard = {
  background: "#fff",
  padding: "20px",
  borderRadius: "14px",
  boxShadow: "0 6px 18px rgba(0,0,0,0.08)"
};

const kpiTitle = {
  fontSize: "14px",
  color: "#6b7280"
};

const infoGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(4,1fr)",
  gap: "20px"
};

const infoCard = {
  background: "#fff",
  padding: "18px",
  borderRadius: "12px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.06)"
};

const infoLabel = {
  color: "#6b7280",
  fontSize: "13px"
};

const section = {
  marginTop: "40px"
};

const analyticsGridImproved = {
  display: "grid",
  gridTemplateColumns: "2.5fr 1.5fr",
  gap: "30px",
  marginTop: "20px"
};

const chartCard = {
  background: "#fff",
  padding: "25px",
  borderRadius: "16px",
  boxShadow: "0 10px 25px rgba(0,0,0,0.08)"
};

const analyticsKpis = {
  display: "grid",
  gap: "20px"
};

const analyticsKpiCard = {
  background: "#fff",
  padding: "20px",
  borderRadius: "14px",
  boxShadow: "0 6px 18px rgba(0,0,0,0.08)"
};

const analyticsKpiTitle = {
  fontSize: "14px",
  color: "#6b7280"
};

const analyticsKpiSub = {
  fontSize: "13px",
  color: "#9ca3af",
  marginTop: "6px"
};

const courseTable = {
  width: "100%",
  background: "#ffffff",
  borderRadius: "14px",
  marginTop: "20px",
  borderCollapse: "collapse"
};

const progressWrap = {
  background: "#e5e7eb",
  height: "10px",
  borderRadius: "999px",
  width: "70%",
  margin: "0 auto",
  overflow: "hidden"
};

const progressFill = {
  background: "#3b82f6",
  height: "100%"
};

const progressText = {
  display: "block",
  marginTop: "6px",
  fontSize: "13px",
  color: "#374151"
};

const statusGood = {
  background: "#dcfce7",
  color: "#166534",
  padding: "6px 14px",
  borderRadius: "999px",
  fontSize: "13px"
};

const statusWarning = {
  background: "#fef3c7",
  color: "#92400e",
  padding: "6px 14px",
  borderRadius: "999px",
  fontSize: "13px"
};

export default UserProgress;
