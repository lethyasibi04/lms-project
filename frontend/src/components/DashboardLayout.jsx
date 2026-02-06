import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  BarChart3,
  BookOpen,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Users
} from "lucide-react";

const linkBase =
  "flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition";

export default function DashboardLayout() {
  const navigate = useNavigate();
  const location = useLocation();

  const storedUser = (() => {
    try {
      return JSON.parse(localStorage.getItem("user") || "null");
    } catch {
      return null;
    }
  })();

  const roleRaw = storedUser?.role || localStorage.getItem("role") || "admin";
  const role = typeof roleRaw === "string" ? roleRaw.toLowerCase() : "admin";
  const displayName =
    storedUser?.name ||
    storedUser?.email?.split("@")?.[0] ||
    role?.toUpperCase();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("role");
    navigate("/login");
  };

  const nav = [
    {
      label: "Overview",
      to: "/dashboard/admin",
      roles: ["admin"],
      icon: LayoutDashboard
    },
    { label: "Users", to: "/dashboard/admin/users", roles: ["admin"], icon: Users },
    {
      label: "Analytics",
      to: "/dashboard/admin/analytics",
      roles: ["admin"],
      icon: BarChart3
    },
    {
      label: "Trainer Dashboard",
      to: "/dashboard/trainer",
      roles: ["trainer"],
      icon: GraduationCap
    },
    {
      label: "Learner Overview",
      to: "/dashboard/learner",
      roles: ["learner"],
      icon: LayoutDashboard
    },
    {
      label: "My Courses",
      to: "/dashboard/learner/courses",
      roles: ["learner"],
      icon: BookOpen
    }
  ].filter((item) => item.roles.includes(role));

  const sectionTitle = (() => {
    const p = location.pathname;
    if (p.includes("/dashboard/admin/users")) return "User Management";
    if (p.includes("/dashboard/admin/analytics")) return "Analytics";
    if (p.includes("/dashboard/admin")) return "Admin Dashboard";
    if (p.includes("/dashboard/trainer")) return "Trainer Dashboard";
    if (p.includes("/dashboard/learner/courses")) return "My Courses";
    if (p.includes("/dashboard/learner")) return "Learner Dashboard";
    return "Dashboard";
  })();

  const portalTitle = (() => {
    if (role === "trainer") return "Trainer Portal";
    if (role === "learner") return "Learner Portal";
    return "Admin Portal";
  })();

  return (
    <div className="min-h-screen bg-slate-950">
      <div className="mx-auto flex min-h-screen max-w-[1400px]">
        {/* SIDEBAR */}
        <aside className="hidden w-72 flex-col border-r border-white/10 bg-slate-950 px-4 py-6 text-slate-200 md:flex">
          <div className="flex items-center justify-between px-2">
            <div>
              <p className="text-xs font-semibold tracking-widest text-slate-400">
                LMS
              </p>
              <h1 className="text-lg font-bold tracking-tight">{portalTitle}</h1>
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-3">
            <p className="text-xs text-slate-400">Signed in as</p>
            <p className="mt-1 truncate text-sm font-semibold text-slate-100">
              {displayName}
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Role: <span className="capitalize text-slate-200">{role}</span>
            </p>
          </div>

          <nav className="mt-6 space-y-1">
            {nav.map((item) => {
              const Icon = item.icon;
              if (item.disabled) {
                return (
                  <div
                    key={item.label}
                    className={`${linkBase} cursor-not-allowed opacity-50`}
                    title="Coming soon"
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                    <span className="ml-auto rounded-full bg-white/10 px-2 py-0.5 text-[10px] text-slate-200">
                      soon
                    </span>
                  </div>
                );
              }

              return (
                <NavLink
                  key={item.label}
                  to={item.to}
                  className={({ isActive }) =>
                    `${linkBase} ${
                      isActive
                        ? "bg-white/10 text-white ring-1 ring-white/10"
                        : "text-slate-200 hover:bg-white/5 hover:text-white"
                    }`
                  }
                  end={item.to === "/dashboard/admin"}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </nav>

          <button
            onClick={handleLogout}
            className="mt-auto flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm font-semibold text-slate-100 hover:bg-white/10"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </aside>

        {/* MAIN */}
        <main className="min-w-0 flex-1 bg-slate-50">
          {/* TOP BAR */}
          <div className="sticky top-0 z-10 border-b border-slate-200/70 bg-slate-50/80 px-4 py-4 backdrop-blur md:px-8">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold tracking-widest text-slate-500">
                  DASHBOARD
                </p>
                <h2 className="text-xl font-bold tracking-tight text-slate-900">
                  {sectionTitle}
                </h2>
              </div>

              <button
                onClick={handleLogout}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-900 hover:bg-slate-50 md:hidden"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </button>
            </div>
          </div>

          <div className="px-4 py-6 md:px-8 md:py-8">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
