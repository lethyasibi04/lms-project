import { useEffect, useState } from "react";
import StatCard from "./StatCard";
import LearnerCharts from "./LearnerCharts";
import { useNavigate } from "react-router-dom";
import {
  BookOpen,
  CheckCircle2,
  ClipboardList,
  Percent
} from "lucide-react";
import api from "../api";

const sampleCourses = [
  {
    id: "r1",
    title: "React: Modern Patterns",
    overview:
      "Build reusable components, manage state with hooks, and structure scalable React apps.",
    progress: 72,
    instructor: "Alice Smith",
    dueDate: new Date(Date.now() + 10 * 24 * 3600 * 1000),
    lastActivity: new Date(Date.now() - 2 * 24 * 3600 * 1000),
    timeSpentHrs: 12.5,
    pendingAssessment: true,
    resources: [
      { label: "React Official Docs (Getting Started)", link: "https://reactjs.org/docs/getting-started.html" },
      { label: "freeCodeCamp — React Course (Hands-on)", link: "https://www.freecodecamp.org/learn/front-end-libraries/react/" },
      { label: "MDN — JavaScript Guide (ES6+)", link: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide" }
    ]
  },
  {
    id: "n1",
    title: "Node.js – Building Reliable APIs",
    overview:
      "Understand the Node.js runtime, asynchronous patterns, and design robust REST APIs.",
    progress: 55,
    instructor: "Mohamed Rahman",
    dueDate: new Date(Date.now() + 24 * 24 * 3600 * 1000),
    lastActivity: new Date(Date.now() - 4 * 24 * 3600 * 1000),
    timeSpentHrs: 9.0,
    pendingAssessment: false,
    resources: [
      { label: "Node.js Official Docs (Guides)", link: "https://nodejs.org/en/docs/guides/" },
      { label: "Event Loop (explanation)", link: "https://nodejs.dev/en/learn/the-nodejs-event-loop/" },
      { label: "freeCodeCamp — Node/Express Content", link: "https://www.freecodecamp.org/news/tag/node/" }
    ]
  },
  {
    id: "m1",
    title: "MongoDB for Developers",
    overview:
      "Practical guide to documents, CRUD operations, schema design and indexing strategies for scalable apps.",
    progress: 82,
    instructor: "Priya Patel",
    dueDate: new Date(Date.now() + 4 * 24 * 3600 * 1000),
    lastActivity: new Date(Date.now() - 1 * 24 * 3600 * 1000),
    timeSpentHrs: 16.2,
    pendingAssessment: false,
    resources: [
      { label: "MongoDB Manual (Official)", link: "https://www.mongodb.com/docs/manual/" },
      { label: "MongoDB University (Free Courses)", link: "https://university.mongodb.com/" },
      { label: "MDN — Working with databases", link: "https://developer.mozilla.org/en-US/docs/Learn/Server-side/Databases" }
    ]
  }
];

const formatDays = (d) => (d <= 0 ? "Due" : `${d}d`);
const daysBetween = (a, b = new Date()) =>
  Math.ceil((new Date(a) - new Date(b)) / (1000 * 60 * 60 * 24));

const LearnerPanel = () => {
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState("");

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      try {
        setLoading(true);
        const res = await api.get("/learner/courses");
        if (!mounted) return;

        const mapped = (res.data || []).map((enrollment) => {
          const course = enrollment.courseId || {};
          return {
            id: course._id || enrollment._id || Math.random().toString(36).slice(2), // prefer course._id
            courseId: course._id || null,
            enrollmentId: enrollment._id,
            title: course.title || "Untitled Course",
            overview: course.courseContent?.overview || "Comprehensive course covering core topics.",
            progress: enrollment.progress ?? 0,
            instructor: course.trainerId?.name || "Course Instructor",
            dueDate: enrollment.dueDate ? new Date(enrollment.dueDate) : null,
            lastActivity: enrollment.lastActivity ? new Date(enrollment.lastActivity) : null,
            timeSpentHrs: enrollment.timeSpentHrs ?? Math.round((Math.random() * 20 + 3) * 10) / 10,
            pendingAssessment: (enrollment.assessmentResult?.passed === false) || (enrollment.progress < 100),
            resources: course.courseContent?.resources || []
          };
        });

        setCourses(mapped.length ? mapped : sampleCourses);
        setFetchError("");
      } catch (err) {
        setCourses(sampleCourses);
        setFetchError("Using sample data — sign in as a learner or start enrolling to view real progress.");
      } finally {
        setLoading(false);
      }
    };

    load();
    return () => (mounted = false);
  }, []);

  const enrolled = courses.length;
  const completed = courses.filter((c) => c.progress >= 100).length;
  const activeCourses = courses.filter((c) => c.progress < 100).length;
  const avgProgress =
    enrolled === 0 ? 0 : Math.round(courses.reduce((s, c) => s + (c.progress || 0), 0) / enrolled);
  const pendingAssessments = courses.filter((c) => c.pendingAssessment).length;
  const totalHours = Math.round(courses.reduce((s, c) => s + (c.timeSpentHrs || 0), 0) * 10) / 10;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
          Learner Dashboard
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Overview of your learning progress, recent activity, and upcoming deliverables.
        </p>
        {fetchError ? (
          <div className="mt-3 rounded-md bg-amber-50 p-3 text-sm text-amber-900 ring-1 ring-amber-100">
            {fetchError}
          </div>
        ) : null}
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Active Courses"
          value={String(activeCourses)}
          tone="blue"
          icon={<BookOpen className="h-5 w-5 text-blue-700" />}
        />
        <StatCard
          title="Completed"
          value={String(completed)}
          tone="emerald"
          icon={<CheckCircle2 className="h-5 w-5 text-emerald-700" />}
        />
        <StatCard
          title="Avg Completion"
          value={`${avgProgress}%`}
          tone={avgProgress >= 70 ? "emerald" : avgProgress >= 50 ? "amber" : "rose"}
          icon={<Percent className="h-5 w-5 text-slate-700" />}
        />
        <StatCard
          title="Pending Assessments"
          value={String(pendingAssessments)}
          tone={pendingAssessments > 0 ? "amber" : "slate"}
          icon={<ClipboardList className="h-5 w-5 text-amber-700" />}
        />
      </div>

      <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
        <div className="flex flex-col items-start justify-between gap-2 md:flex-row md:items-center">
          <div>
            <h2 className="text-sm font-bold text-slate-900">Learning analytics</h2>
            <p className="mt-1 text-xs text-slate-500">Weekly engagement and completion trends</p>
          </div>
          <span className="inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 ring-1 ring-indigo-200">
            Weekly overview
          </span>
        </div>

        <div className="mt-4">
          <LearnerCharts />
        </div>
      </div>

      <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-900">My Courses</h3>
            <p className="mt-1 text-xs text-slate-500">Active enrollments and progress</p>
          </div>
        </div>

        <div className="mt-4 space-y-4">
          {courses.map((c) => (
            <div key={c.id} className="flex items-center justify-between">
              <div className="min-w-0">
                <div className="font-semibold text-slate-900">{c.title}</div>
                <div className="mt-1 text-xs text-slate-500">{c.instructor} • Last activity: {c.lastActivity ? c.lastActivity.toLocaleDateString() : "—"}</div>
                <div className="mt-2 text-sm text-slate-700">{c.overview}</div>

                {c.resources?.length ? (
                  <div className="mt-2 text-xs">
                    <strong>Resources: </strong>
                    {c.resources.map((r, i) => (
                      <a key={i} href={r.link} target="_blank" rel="noreferrer" className="text-indigo-600 hover:underline mr-3">
                        {r.label}
                      </a>
                    ))}
                  </div>
                ) : null}
                <div className="mt-1 text-xs text-slate-500">Due in {c.dueDate ? daysBetween(c.dueDate) : "—"} days</div>
              </div>

              <div className="w-1/3 text-right">
                <div className="flex items-center justify-end gap-4">
                  <div className="w-36">
                    <div className="h-2 rounded-full bg-slate-100">
                      <div
                        className={`h-2 rounded-full ${c.progress >= 70 ? 'bg-emerald-500' : c.progress >=50 ? 'bg-amber-500' : 'bg-rose-500'}`}
                        style={{ width: `${c.progress}%` }}
                      />
                    </div>
                    <div className="mt-1 text-xs text-slate-600 text-right">{c.progress}%</div>
                  </div>

                  <div className="text-right">
                    <div className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold ${c.progress>=100 ? 'bg-emerald-50 text-emerald-700' : c.progress<70 ? 'bg-rose-50 text-rose-700' : 'bg-indigo-50 text-indigo-700'}`}>
                      {c.progress>=100 ? 'Completed' : c.progress<70 ? 'At risk' : 'On track'}
                    </div>
                    <div className="mt-1 text-xs text-slate-500">{c.timeSpentHrs} hrs</div>
                  </div>

                  <button
                    className="ml-3 rounded-md bg-slate-900 px-3 py-1 text-xs font-semibold text-white hover:bg-slate-800"
                    onClick={() => navigate(`/dashboard/learner/course/${c.courseId || c.id}`)}
                  >
                    Continue
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-end">
        <button
          className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-slate-800"
          onClick={() => navigate("/dashboard/learner/courses")}
        >
          View all courses →
        </button>
      </div>
    </div>
  );
};

export default LearnerPanel;