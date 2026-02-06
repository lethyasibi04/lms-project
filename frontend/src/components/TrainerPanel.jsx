import { useEffect, useState } from "react";
import api from "../api";
import TrainerCharts from "./Charts/TrainerCharts";
import StatCard from "./StatCard";

const TrainerPanel = () => {
  const [view, setView] = useState("dashboard");
  const [selectedLearner, setSelectedLearner] = useState(null);

  const [coursesCount, setCoursesCount] = useState(0);
  const [assessmentsCount, setAssessmentsCount] = useState(0);

  const [learners, setLearners] = useState([
    {
      name: "Learner One",
      course: "Full Stack Web Development",
      progress: "85%",
      status: "On Track"
    },
    {
      name: "Learner Two",
      course: "MongoDB Essentials",
      progress: "42%",
      status: "At Risk"
    }
  ]);

  const [assessments, setAssessments] = useState([
    {
      learner: "Learner One",
      course: "Node.js Basics",
      score: "78%",
      status: "Pending"
    },
    {
      learner: "Learner Three",
      course: "MongoDB Essentials",
      score: "Pending",
      status: "Pending"
    }
  ]);

  /* ================= LOAD BACKEND METRICS (REALISTIC) ================= */

  useEffect(() => {
    let isMounted = true;

    Promise.all([api.get("/trainer/courses"), api.get("/trainer/assessments")])
      .then(([coursesRes, assessmentsRes]) => {
        if (!isMounted) return;
        setCoursesCount(coursesRes.data.length || 0);
        setAssessmentsCount(assessmentsRes.data.length || 0);
      })
      .catch(() => {
        // Fallback silently to demo numbers
      });

    return () => {
      isMounted = false;
    };
  }, []);

  /* ================= ACTION HANDLERS ================= */

  const sendReminder = (name) => {
    alert(`Reminder sent to ${name}`);
  };

  const flagLearner = (index) => {
    const updated = [...learners];
    updated[index].status = "At Risk";
    setLearners(updated);
    alert("Learner flagged as At Risk");
  };

  const approveAssessment = (index) => {
    const updated = [...assessments];
    updated[index].status = "Approved";
    setAssessments(updated);
    alert("Assessment approved. Certificate unlocked.");
  };

  const rejectAssessment = (index) => {
    const updated = [...assessments];
    updated[index].status = "Rejected";
    setAssessments(updated);
    alert("Assessment rejected. Learner must reattempt.");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">Trainer Dashboard</h1>
          <p className="mt-1 text-sm text-slate-600">Manage courses, monitor learners, and evaluate assessments</p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setView("courses")}
            className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-slate-800"
          >
            Manage courses
          </button>
          <button
            onClick={() => setView("assessments")}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-slate-50"
          >
            Review assessments
          </button>
        </div>
      </div>

      {/* KPI ROW */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Courses Assigned" value={String(coursesCount || 4)} tone="blue" />
        <StatCard title="Active Learners" value="58" tone="emerald" />
        <StatCard title="Assessments" value={String(assessmentsCount || 6)} tone="violet" />
        <StatCard title="Pending Reviews" value={String(assessments.filter((a) => a.status === "Pending").length)} tone="amber" />
      </div>

      {/* DASHBOARD */}
      {view === "dashboard" && (
        <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
          <TrainerCharts />
        </div>
      )}

      {/* COURSE MANAGEMENT */}
      {view === "courses" && (
        <Section title="Course Management" back={() => setView("dashboard")}>
          <Table
            headers={["Course", "Completion", "Learners", "Status"]}
            rows={[
              ["Full Stack Web Development", "78%", "25", <Badge type="ongoing">Ongoing</Badge>],
              ["Node.js Basics", "92%", "18", <Badge type="completed">Completed</Badge>],
              ["MongoDB Essentials", "65%", "15", <Badge type="ongoing">Ongoing</Badge>]
            ]}
          />
        </Section>
      )}

      {/* LEARNER MONITORING */}
      {view === "learners" && (
        <Section title="Learner Progress Monitoring" back={() => setView("dashboard")}>
          <Table
            headers={["Learner", "Course", "Progress", "Status", "Actions"]}
            rows={learners.map((l, i) => [
              l.name,
              l.course,
              l.progress,
              <Badge type={l.status === "On Track" ? "good" : "risk"}>{l.status}</Badge>,
              <div style={btnGroup}>
                <ActionBtn onClick={() => setSelectedLearner(l)}>View</ActionBtn>
                <ActionBtn onClick={() => sendReminder(l.name)}>Message</ActionBtn>
                {l.status !== "At Risk" && (
                  <RejectBtn onClick={() => flagLearner(i)}>Flag</RejectBtn>
                )}
              </div>
            ])}
          />
        </Section>
      )}

      {/* ASSESSMENT REVIEW */}
      {view === "assessments" && (
        <Section title="Assessment Review & Evaluation" back={() => setView("dashboard")}>
          <table style={table}>
            <thead>
              <tr>
                <th>Learner</th>
                <th>Course</th>
                <th style={center}>Score</th>
                <th style={center}>Status</th>
                <th style={center}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {assessments.map((a, i) => (
                <tr key={i}>
                  <td>{a.learner}</td>
                  <td>{a.course}</td>
                  <td style={center}>{a.score}</td>
                  <td style={center}><StatusBadge status={a.status} /></td>
                  <td style={center}>
                    {a.status === "Pending" ? (
                      <div style={btnGroup}>
                        <ApproveBtn onClick={() => approveAssessment(i)}>Approve</ApproveBtn>
                        <RejectBtn onClick={() => rejectAssessment(i)}>Reject</RejectBtn>
                      </div>
                    ) : (
                      <span style={locked}>Locked</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Section>
      )}

      {/* LEARNER PROFILE MODAL */}
      {selectedLearner && (
        <div style={modalOverlay}>
          <div style={modal}>
            <h2>{selectedLearner.name}</h2>
            <p><strong>Course:</strong> {selectedLearner.course}</p>
            <p><strong>Progress:</strong> {selectedLearner.progress}</p>
            <p><strong>Status:</strong> {selectedLearner.status}</p>
            <button style={ActionBtnStyle} onClick={() => setSelectedLearner(null)}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

/* ================= REUSABLE COMPONENTS ================= */

const KPI = ({ title, value, onClick }) => (
  <div style={kpiCard} onClick={onClick}>
    <p style={kpiLabel}>{title}</p>
    <h2>{value}</h2>
    <span style={kpiLink}>View details →</span>
  </div>
);

const Section = ({ title, back, children }) => (
  <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
    <div className="flex items-center justify-between mb-4">
      <div>
        {back ? (
          <button onClick={back} className="text-sm text-slate-600 hover:underline">← Back</button>
        ) : null}
        <h2 className="text-lg font-semibold text-slate-900 mt-1">{title}</h2>
      </div>
    </div>
    <div>{children}</div>
  </div>
);

const Table = ({ headers, rows }) => (
  <div className="overflow-x-auto">
    <table className="w-full text-left text-sm">
      <thead className="text-xs uppercase tracking-wider text-slate-500">
        <tr className="border-b border-slate-200">
          {headers.map((h, i) => (
            <th key={i} className="py-3 pr-4">{h}</th>
          ))}
        </tr>
      </thead>
      <tbody className="divide-y divide-slate-100">
        {rows.map((r, i) => (
          <tr key={i} className="hover:bg-slate-50">
            {r.map((c, j) => (
              <td key={j} className={`py-3 pr-4 ${j > 1 ? "text-center" : ""}`}>{c}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const StatusBadge = ({ status }) => (
  <span style={{ ...badgeBase, ...badge[status] }}>{status}</span>
);

const Badge = ({ type, children }) => (
  <span style={{ ...badgeBase, ...courseBadge[type] }}>{children}</span>
);

/* ================= STYLES ================= */

const page = { padding: 0, background: "transparent", minHeight: "auto" };
const subtitle = { color: "#6b7280", marginBottom: "25px" };

const kpiGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(4,1fr)",
  gap: "20px",
  marginBottom: "35px"
};

const kpiCard = {
  background: "#fff",
  padding: "20px",
  borderRadius: "14px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
  cursor: "pointer"
};

const kpiLabel = { color: "#6b7280", fontSize: "14px" };
const kpiLink = { fontSize: "12px", color: "#2563eb" };

const section = {
  background: "#fff",
  padding: "25px",
  borderRadius: "16px",
  boxShadow: "0 6px 18px rgba(0,0,0,0.08)"
};

const table = { width: "100%", borderCollapse: "collapse", marginTop: "20px" };
const center = { textAlign: "center" };
const btnGroup = { display: "flex", justifyContent: "center", gap: "8px" };

const badgeBase = {
  padding: "6px 14px",
  borderRadius: "999px",
  fontSize: "13px",
  fontWeight: "600"
};

const badge = {
  Pending: { background: "#fef3c7", color: "#92400e" },
  Approved: { background: "#dcfce7", color: "#166534" },
  Rejected: { background: "#fee2e2", color: "#991b1b" }
};

const courseBadge = {
  ongoing: { background: "#fef3c7", color: "#92400e" },
  completed: { background: "#dcfce7", color: "#166534" },
  good: { background: "#dcfce7", color: "#166534" },
  risk: { background: "#fee2e2", color: "#991b1b" }
};

const ActionBtn = ({ children, ...props }) => (
  <button {...props} style={actionBtn}>{children}</button>
);

const ApproveBtn = ({ children, ...props }) => (
  <button {...props} style={approveBtn}>{children}</button>
);

const RejectBtn = ({ children, ...props }) => (
  <button {...props} style={rejectBtn}>{children}</button>
);

const actionBtn = {
  background: "#2563eb",
  color: "#fff",
  border: "none",
  padding: "6px 14px",
  borderRadius: "8px"
};

const approveBtn = {
  background: "#16a34a",
  color: "#fff",
  border: "none",
  padding: "6px 14px",
  borderRadius: "8px"
};

const rejectBtn = {
  background: "#dc2626",
  color: "#fff",
  border: "none",
  padding: "6px 14px",
  borderRadius: "8px"
};

const locked = { color: "#9ca3af", fontWeight: "600" };

const backBtn = {
  background: "transparent",
  border: "none",
  color: "#2563eb",
  cursor: "pointer",
  fontWeight: "600",
  marginBottom: "12px"
};

const modalOverlay = {
  position: "fixed",
  inset: 0,
  background: "rgba(0,0,0,0.4)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center"
};

const modal = {
  background: "#fff",
  padding: "30px",
  borderRadius: "16px",
  width: "400px",
  textAlign: "center"
};

const ActionBtnStyle = {
  marginTop: "20px",
  background: "#2563eb",
  color: "#fff",
  border: "none",
  padding: "8px 16px",
  borderRadius: "10px"
};

export default TrainerPanel;
