import { NavLink } from "react-router-dom";

export default function AdminSidebar() {
  return (
    <div className="w-64 bg-black text-white min-h-screen p-6">
      <h2 className="text-2xl font-bold mb-10 text-center">
        Admin Panel
      </h2>

      <nav className="space-y-4">
        <NavLink
          to="/admin"
          end
          className={({ isActive }) =>
            `block p-3 rounded ${
              isActive ? "bg-blue-600" : "hover:bg-gray-800"
            }`
          }
        >
          Overview
        </NavLink>

        <NavLink
          to="/admin/users"
          className={({ isActive }) =>
            `block p-3 rounded ${
              isActive ? "bg-blue-600" : "hover:bg-gray-800"
            }`
          }
        >
          Users
        </NavLink>

        <NavLink
          to="/admin/analytics"
          className={({ isActive }) =>
            `block p-3 rounded ${
              isActive ? "bg-blue-600" : "hover:bg-gray-800"
            }`
          }
        >
          Analytics
        </NavLink>
      </nav>
    </div>
  );
}
