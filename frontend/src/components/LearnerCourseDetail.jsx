import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../api";
import jsPDF from "jspdf";

/* ================= HELPERS ================= */

const PASS_MARK = 60;

const buildFallbackCourse = (enrollment, courseTitle) => {
  return {
    id: enrollment?._id || Math.random().toString(36).slice(2),
    title: courseTitle || "Untitled Course",
    trainer: enrollment?.courseId?.trainerId?.name || "Course Instructor",
    progress: enrollment?.progress ?? 0,
    completed: enrollment?.completed ?? false,
    modules: [
      {
        title: "Getting Started with React",
        lessons: [
          {
            id: "r-l-1",
            title: "React Overview & Key Concepts",
            durationMin: 8,
            explanation:
              "React is a UI library for building interactive UIs using components, props and state. Understanding JSX and main concepts is crucial.",
            resources: [
              { label: "React Docs — Getting Started", link: "https://reactjs.org/docs/getting-started.html" },
              { label: "freeCodeCamp — React (Hands-on)", link: "https://www.freecodecamp.org/learn/front-end-libraries/react/" }
            ]
          },
          {
            id: "r-l-2",
            title: "Hooks: useState & useEffect",
            durationMin: 20,
            explanation:
              "Hooks let you use state and other React features without classes. Use `useState` for local state and `useEffect` for side-effects.",
            resources: [
              { label: "React Docs — Hooks Intro", link: "https://reactjs.org/docs/hooks-intro.html" },
              { label: "freeCodeCamp — React Hooks Overview", link: "https://www.freecodecamp.org/news/react-hooks/" }
            ]
          }
        ]
      },
      {
        title: "Node.js Essentials",
        lessons: [
          {
            id: "n-l-1",
            title: "Node.js Architecture & Event Loop",
            durationMin: 25,
            explanation:
              "Node.js runs JS on the server using V8. The event loop enables asynchronous, non-blocking I/O — key for scalable apps.",
            resources: [
              { label: "Node.js Guides", link: "https://nodejs.org/en/docs/guides/" },
              { label: "Event Loop — Node.js.dev", link: "https://nodejs.dev/en/learn/the-nodejs-event-loop/" }
            ]
          },
          {
            id: "n-l-2",
            title: "Building Simple REST APIs",
            durationMin: 40,
            explanation:
              "Design routes, controllers, and middleware; include validation and error handling for reliable APIs.",
            resources: [
              { label: "Express Guide — Routing", link: "https://expressjs.com/en/guide/routing.html" },
              { label: "freeCodeCamp — Node/Express Tutorials", link: "https://www.freecodecamp.org/news/tag/express/" }
            ]
          }
        ]
      },
      {
        title: "MongoDB Basics",
        lessons: [
          {
            id: "m-l-1",
            title: "Documents & CRUD Operations",
            durationMin: 15,
            explanation:
              "MongoDB stores data as flexible JSON-like documents. Learn insert, find, update and delete operations.",
            resources: [
              { label: "MongoDB Manual — CRUD", link: "https://www.mongodb.com/docs/manual/crud/" },
              { label: "MongoDB University (free courses)", link: "https://university.mongodb.com/" }
            ]
          }
        ]
      }
    ],
    assessment: [
      { q: "What is the purpose of useState in React?", options: ["Style", "Manage state", "Database", "Routing"], answer: 1 }
    ]
  };
};

const percent = (n) => `${Math.round(n)}%`;

const computeProgressFromLessons = (modules, completedSet) => {
  const all = modules.flatMap((m) => m.lessons).length;
  const done = modules.flatMap((m) => m.lessons).filter((l) => completedSet.has(l.id)).length;
  return all === 0 ? 0 : Math.round((done / all) * 100);
};

const toDataUrl = async (url) => {
  try {
    const res = await fetch(url);
    const blob = await res.blob();
    return await new Promise((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result);
      reader.readAsDataURL(blob);
    });
  } catch (e) {
    console.warn("Failed to fetch image for QR", e);
    return null;
  }
};

/* ================= COMPONENT ================= */

const LearnerCourseDetail = () => {
  const { id } = useParams(); // expects courseId in route
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [enrollment, setEnrollment] = useState(null);
  const [course, setCourse] = useState(null);
  const [completedLessons, setCompletedLessons] = useState(new Set());
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [savedCertId, setSavedCertId] = useState(null);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      try {
        setLoading(true);
        const res = await api.get(`/learner/course/${id}`);
        if (!mounted) return;
        const enr = res.data;
        setEnrollment(enr);

        const hasModules = enr?.courseId?.courseContent?.modules && enr.courseId.courseContent.modules.length;
        const built = hasModules
          ? {
              id: enr.courseId?._id || id,
              title: enr.courseId?.title || "Course",
              trainer: enr.courseId?.trainerId?.name || "Instructor",
              progress: enr.progress ?? 0,
              completed: enr.completed ?? false,
              modules: enr.courseId.courseContent.modules,
              assessment: enr.courseId.courseContent.assessment || []
            }
          : buildFallbackCourse(enr, enr.courseId?.title);

        setCourse(built);

        const savedLessonIds = new Set(enr?.completedLessons || []);
        setCompletedLessons(savedLessonIds);
        setResult(enr?.assessmentResult ?? null);
        if (enr?.certificateId) setSavedCertId(enr.certificateId);
        setError("");
      } catch (err) {
        console.error("Failed to load course", err);
        const fallback = buildFallbackCourse(null, `Course ${id}`);
        setCourse(fallback);
        setCompletedLessons(new Set());
        setError("Unable to load from server — showing sample content.");
      } finally {
        setLoading(false);
      }
    };

    load();
    return () => (mounted = false);
  }, [id]);

  if (loading) {
    return (
      <div style={page}>
        <div style={card}>
          <h3>Loading course…</h3>
        </div>
      </div>
    );
  }

  if (!course) {
    return (
      <div style={page}>
        <div style={card}>
          <h3>Course not found</h3>
        </div>
      </div>
    );
  }

  const allLessons = course.modules.flatMap((m) => m.lessons);
  const computedProgress = computeProgressFromLessons(course.modules, completedLessons);

  const persistProgress = async (progress, completed) => {
    try {
      await api.patch(`/learner/course/${id}/progress`, {
        progress,
        completed,
        completedLessons: Array.from(completedLessons)
      });
    } catch (err) {
      console.warn("Failed to persist progress", err);
    }
  };

  const toggleLesson = async (lessonId) => {
    const next = new Set(completedLessons);
    if (next.has(lessonId)) next.delete(lessonId);
    else next.add(lessonId);
    setCompletedLessons(next);

    const newProgress = computeProgressFromLessons(course.modules, next);
    const completed = newProgress >= 100;

    setCourse((c) => ({ ...c, progress: newProgress, completed }));
    await persistProgress(newProgress, completed);
  };

  const allDone = computedProgress >= 100;

  const submitAssessment = () => {
    if (!course.assessment.length) return;
    let correct = 0;
    course.assessment.forEach((q, i) => {
      if (answers[i] === q.answer) correct++;
    });
    const score = Math.round((correct / course.assessment.length) * 100);
    const passed = score >= PASS_MARK;
    const outcome = { score, passed, date: new Date().toISOString() };
    setResult(outcome);
    (async () => {
      try {
        await api.patch(`/learner/course/${id}/progress`, {
          assessmentResult: outcome,
          completed: passed,
          progress: passed ? 100 : course.progress
        });
      } catch (err) {
        console.warn("Failed to persist assessment result", err);
      }
    })();
  };

  // -------------------------
  // Download certificate (personalized + persist ID)
  // -------------------------
  const downloadCertificate = async () => {
    try {
      // Learner info from localStorage (set at login)
      const storedUser = JSON.parse(localStorage.getItem("user") || "{}");
      const learnerName = storedUser.name || storedUser.fullName || storedUser.email || "Learner";

      // Unique Certificate ID (enrollment id preferred, fallback to course id)
      const baseId = (enrollment && enrollment._id) || course.id || id;
      const certId = `CERT${baseId}-${Date.now()}`;

      // Use assessment score if available, else use course.progress
      const score = result?.score ?? Math.round(course.progress ?? 0);
      const grade = (() => {
        if (score >= 90) return "A";
        if (score >= 80) return "B";
        if (score >= 70) return "C";
        if (score >= 60) return "D";
        return "F";
      })();

      const doc = new jsPDF("landscape", "pt", "a4");
      const pageWidth = doc.internal.pageSize.getWidth();
      const pageHeight = doc.internal.pageSize.getHeight();

      // Border
      doc.setLineWidth(2);
      doc.rect(40, 40, pageWidth - 80, pageHeight - 80);

      // Title (top center)
      doc.setFont("times", "bold");
      doc.setFontSize(34);
      doc.text("CERTIFICATE OF COMPLETION", pageWidth / 2, 120, { align: "center" });

      // "This is to certify that"
      doc.setFont("times", "normal");
      doc.setFontSize(14);
      doc.text("This is to certify that", pageWidth / 2, 170, { align: "center" });

      // Learner name — prominent and underlined
      const nameText = (learnerName || "Learner").toUpperCase();
      doc.setFont("times", "bold");
      doc.setFontSize(24);
      doc.text(nameText, pageWidth / 2, 210, { align: "center" });
      // underline name
      const nameWidth = doc.getTextWidth(nameText);
      doc.setLineWidth(1);
      doc.line(pageWidth / 2 - nameWidth / 2 - 6, 218, pageWidth / 2 + nameWidth / 2 + 6, 218);

      // Course text
      doc.setFont("times", "normal");
      doc.setFontSize(14);
      doc.text("has successfully completed the course", pageWidth / 2, 250, { align: "center" });

      // Course Title (italic)
      doc.setFont("times", "italic");
      doc.setFontSize(18);
      doc.text(`"${course.title}"`, pageWidth / 2, 280, { align: "center" });

      // Grade centered
      doc.setFont("times", "bold");
      doc.setFontSize(16);
      doc.text(`Grade: ${grade}`, pageWidth / 2, 320, { align: "center" });

      // Date (bottom-left)
      doc.setFont("times", "normal");
      doc.setFontSize(12);
      const dateText = `Date: ${new Date().toLocaleDateString()}`;
      doc.text(dateText, 80, pageHeight - 80);

      // Certificate ID (bottom-left, above date)
      doc.setFontSize(10);
      doc.text(`Certificate ID: ${certId}`, 80, pageHeight - 60);

      // Authorized signature area: stylized signature text with underline
      doc.setFont("times", "italic");
      doc.setFontSize(28);
      const sigName = "Dr. A. Smith";
      doc.text(sigName, pageWidth - 80, pageHeight - 70, { align: "right" });
      doc.setLineWidth(0.7);
      doc.line(pageWidth - 180, pageHeight - 55, pageWidth - 40, pageHeight - 55);
      doc.setFont("times", "normal");
      doc.setFontSize(11);
      doc.text("Authorized Signature", pageWidth - 80, pageHeight - 40, { align: "right" });

      // Save PDF using learner + course + certificate id
      const safeName = (learnerName || "learner").replace(/\s+/g, "_");
      const safeCourse = (course.title || "course").replace(/\s+/g, "_");
      doc.save(`${safeName}_${safeCourse}_Certificate_${certId}.pdf`);

      // Persist certificate ID to enrollment (best-effort; backend stores it)
      try {
        await api.patch(`/learner/course/${id}/progress`, { certificateId: certId });
        setSavedCertId(certId);
      } catch (err) {
        console.warn("Failed to persist certificate ID", err);
      }
    } catch (err) {
      console.error("Certificate download failed", err);
      alert("Failed to generate certificate. Please try again.");
    }
  };

  return (
    <div style={page}>
      <div style={header}>
        <div>
          <h1 style={{ margin: 0 }}>{course.title}</h1>
          <div style={{ color: "#6b7280", fontSize: 13 }}>
            Instructor: <strong>{course.trainer}</strong> • Progress: <strong>{percent(course.progress)}</strong>
          </div>
        </div>
        <div>
          <button style={secondaryBtn} onClick={() => navigate("/dashboard/learner/courses")}>← Back to courses</button>
        </div>
      </div>

      {error && <div style={{ ...card, background: "#fff8f0", color: "#92400e" }}>{error}</div>}

      <div style={card}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <h3 style={{ margin: 0 }}>Course Progress</h3>
            <p style={{ color: "#6b7280", marginTop: 6 }}>Completed {Array.from(completedLessons).length}/{allLessons.length} lessons</p>
          </div>
          <div style={{ minWidth: 220 }}>
            <div style={progressWrap}>
              <div style={{ ...progressFill, width: `${computedProgress}%` }} />
            </div>
            <div style={{ textAlign: "right", color: "#374151", marginTop: 6 }}>{computedProgress}%</div>
          </div>
        </div>
      </div>

      {course.modules.map((module, mi) => (
        <div key={mi} style={card}>
          <h3 style={{ marginTop: 0 }}>{module.title}</h3>
          <div style={{ display: "grid", gap: 10 }}>
            {module.lessons.map((lesson) => (
              <div key={lesson.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid #f1f5f9" }}>
                <div>
                  <div style={{ fontWeight: 600 }}>{lesson.title}</div>
                  <div style={{ fontSize: 12, color: "#6b7280" }}>{lesson.durationMin ? `${lesson.durationMin} min` : "—"} • {lesson.resources?.length || 0} resources</div>
                  <div style={{ marginTop: 8, color: "#374151", fontSize: 13 }}>{lesson.explanation}</div>
                  {lesson.resources?.length ? (
                    <div style={{ marginTop: 8 }}>
                      {lesson.resources.map((r, i) => (
                        <a key={i} href={r.link} target="_blank" rel="noreferrer" style={{ display: "inline-block", marginRight: 8, fontSize: 12, color: "#2563eb" }}>{r.label}</a>
                      ))}
                    </div>
                  ) : null}
                </div>
                <div style={{ textAlign: "right" }}>
                  <button
                    style={{ ...primaryBtnSmall, background: completedLessons.has(lesson.id) ? "#10b981" : "#2563eb" }}
                    onClick={() => toggleLesson(lesson.id)}
                  >
                    {completedLessons.has(lesson.id) ? "Completed" : "Mark complete"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      <div style={{ ...card, opacity: allDone ? 1 : 0.6 }}>
        <h3>Final Assessment</h3>
        {!allDone && <p style={{ color: "#dc2626", fontWeight: "bold" }}>Complete all lessons to unlock assessment</p>}

        {allDone && !result && course.assessment.length > 0 && (
          <div>
            {course.assessment.map((q, i) => (
              <div key={i} style={{ marginBottom: 8 }}>
                <p style={{ margin: "6px 0" }}><strong>{i + 1}. {q.q}</strong></p>
                {q.options.map((opt, oi) => (
                  <label key={oi} style={{ display: "block", marginLeft: 16 }}>
                    <input type="radio" name={`q-${i}`} onChange={() => setAnswers({ ...answers, [i]: oi })} /> {opt}
                  </label>
                ))}
              </div>
            ))}
            <button style={primaryBtn} onClick={submitAssessment}>Submit Assessment</button>
          </div>
        )}

        {result && (
          <div style={result.passed ? passBox : failBox}>
            <h3>{result.passed ? "Assessment Passed" : "Assessment Failed"}</h3>
            <p>Score: {result.score}%</p>
            {result.passed ? (
              <>
                <button style={secondaryBtn} onClick={downloadCertificate}>Download Certificate</button>
                {savedCertId ? <div style={{ marginTop: 8, fontSize: 12, color: "#065f46" }}>Certificate saved: {savedCertId}</div> : null}
              </>
            ) : (
              <button style={secondaryBtn} onClick={() => setResult(null)}>Reattempt</button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

/* ================= STYLES ================= */
const page = { padding: 24, minHeight: "100vh", background: "#f4f6f8" };
const header = { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 };
const card = { background: "#fff", padding: 20, borderRadius: 12, marginBottom: 16 };
const progressWrap = { background: "#eef2ff", height: 10, borderRadius: 999, overflow: "hidden" };
const progressFill = { background: "#2563eb", height: "100%" };
const primaryBtn = { background: "#2563eb", color: "#fff", padding: "8px 12px", borderRadius: 8, border: "none", cursor: "pointer" };
const primaryBtnSmall = { padding: "6px 10px", borderRadius: 8, color: "#fff", border: "none", cursor: "pointer" };
const secondaryBtn = { background: "#6b7280", color: "#fff", padding: "8px 12px", borderRadius: 8, border: "none" };
const passBox = { background: "#dcfce7", padding: 12, borderRadius: 10 };
const failBox = { background: "#fee2e2", padding: 12, borderRadius: 10 };

export default LearnerCourseDetail;