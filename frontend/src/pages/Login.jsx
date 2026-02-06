import { useState } from "react";
import api from "../api";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await api.post("/auth/login", { email, password });

      const { token, user } = res.data;

      // ✅ STORE TOKEN
      localStorage.setItem("token", token);

      // ✅ STORE ROLE SEPARATELY (THIS FIXES REDIRECT ISSUE)
      localStorage.setItem("role", user.role);

      // ✅ STORE FULL USER OBJECT
      localStorage.setItem("user", JSON.stringify(user));

      // ✅ ROLE BASED REDIRECT
      if (user.role === "admin") {
        navigate("/dashboard/admin");
      } else if (user.role === "trainer") {
        navigate("/dashboard/trainer");
      } else {
        navigate("/dashboard/learner");
      }

    } catch (err) {
      setError("Invalid email or password");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <h1 className="text-3xl font-extrabold text-slate-900">LMS Portal</h1>
          <p className="mt-2 text-sm text-slate-500">Sign in to your account</p>
        </div>

        <form className="bg-white shadow rounded-xl px-8 py-8" onSubmit={handleLogin}>
          {error && (
            <div className="mb-4 rounded-md bg-rose-50 px-4 py-3 text-sm text-rose-700">
              {error}
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600">Email</label>
              <input
                className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-slate-300"
                placeholder="you@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600">Password</label>
              <input
                className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-slate-300"
                type="password"
                placeholder="Your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="inline-flex items-center gap-2">
                <input type="checkbox" className="rounded" />
                <span className="text-slate-600">Remember me</span>
              </label>
              <Link to="#" className="text-slate-600 hover:underline">Forgot password?</Link>
            </div>

            <div>
              <button
                type="submit"
                className="w-full rounded-md bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-slate-800"
              >
                Sign in
              </button>
            </div>

            <div className="pt-3 text-center text-xs text-slate-500">
              <div>Need an account? <Link to="#" className="text-slate-700 font-semibold hover:underline">Contact admin</Link></div>
              <div className="mt-2 text-xs text-slate-400">Demo: admin@demo / password</div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

/* ===== STYLES ===== */

const page = {
  minHeight: "100vh",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  background: "#f4f6f8"
};

const card = {
  background: "#fff",
  padding: "30px",
  borderRadius: "12px",
  width: "360px",
  boxShadow: "0 10px 25px rgba(0,0,0,0.1)"
};

const input = {
  width: "100%",
  padding: "10px",
  margin: "12px 0",
  borderRadius: "8px",
  border: "1px solid #d1d5db"
};

const btn = {
  width: "100%",
  padding: "10px",
  background: "#2563eb",
  color: "#fff",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer"
};

const errorStyle = {
  color: "red",
  fontSize: "14px"
};

export default Login;
