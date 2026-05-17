import React, { useState } from "react";
import { login } from "../services/api";
import { useNavigate, Link } from "react-router-dom";
import { FaTrash, FaEnvelope, FaLock, FaArrowRight } from "react-icons/fa";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await login(form);
      const user = res.data.user;
      const role = res.data.user.role;

      // Check if the user is a resident or collector
      if (role === "Resident" || role === "Collector") {
        setError("Only admin can login in official website");
        setLoading(false);
        return; // Stop execution here
      }

      // If user is Admin, proceed with login
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(user));
      if (role === "Admin") {
        navigate("/admin-dashboard");
      } else {
        navigate("/login");
      }
      
    } catch (err) {
      setError(err.response?.data?.message || "Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f8fafc] px-4 relative overflow-hidden">
      
      {/* Background Decorative Elements */}
      <div className="absolute top-[-10%] left-[-5%] w-64 h-64 bg-emerald-100 rounded-full blur-3xl opacity-60" />
      <div className="absolute bottom-[-10%] right-[-5%] w-96 h-96 bg-emerald-50 rounded-full blur-3xl opacity-80" />

      <div className="w-full max-w-lg bg-white rounded-[2rem] shadow-2xl shadow-emerald-900/10 overflow-hidden border border-slate-100 z-10">
        
        {/* Brand Header */}
        <div className="bg-[#0f172a] p-10 text-center relative">
          <div className="flex justify-center items-center gap-3 text-white mb-2">
            <div className="bg-emerald-500 p-2.5 rounded-xl shadow-lg shadow-emerald-500/30">
              <FaTrash size={22} />
            </div>
            <span className="text-2xl font-black tracking-tighter uppercase italic">
              Waste<span className="text-emerald-500">Track</span>
            </span>
          </div>
          <p className="text-slate-400 text-xs font-bold uppercase tracking-[0.2em]">
            Barangay La Union Portal
          </p>
        </div>

        {/* Form Body */}
        <div className="p-10 md:p-12">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Welcome Back</h2>
            <p className="text-slate-500 font-medium text-sm mt-1">Please enter your credentials to continue</p>
          </div>

          {error && (
            <div className="bg-rose-50 border border-rose-100 text-rose-600 px-4 py-3 rounded-2xl mb-6 text-sm font-bold flex items-center gap-2 animate-shake">
              <div className="w-1.5 h-1.5 bg-rose-600 rounded-full" />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Email Input */}
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Email Address</label>
              <div className="relative group">
                <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-emerald-500 transition-colors" />
                <input
                  type="email"
                  name="email"
                  placeholder="name@example.com"
                  value={form.email}
                  onChange={handleChange}
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all font-medium text-slate-700 placeholder:text-slate-300"
                  required
                />
              </div>
            </div>

            {/* Password Input */}
            <div className="space-y-2">
              <div className="flex justify-between items-end">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Password</label>
                <Link to="/forgot-password" size="sm" className="text-xs font-bold text-emerald-600 hover:text-emerald-700 transition">
                  Forgot?
                </Link>
              </div>
              <div className="relative group">
                <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-emerald-500 transition-colors" />
                <input
                  type="password"
                  name="password"
                  placeholder="••••••••"
                  value={form.password}
                  onChange={handleChange}
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all font-medium text-slate-700 placeholder:text-slate-300"
                  required
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full group bg-emerald-600 text-white py-4 rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl shadow-emerald-200 hover:bg-emerald-700 hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-70 disabled:translate-y-0 flex items-center justify-center gap-3"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>Sign In <FaArrowRight className="group-hover:translate-x-1 transition-transform" /></>
              )}
            </button>
          </form>

          {/* Footer Links */}
          <div className="mt-10 pt-8 border-t border-slate-50">
            <p className="text-center text-sm font-medium text-slate-500">
              New to WasteTrack?{" "}
              <Link
                to="/signup"
                className="text-emerald-600 font-black hover:text-emerald-700 transition decoration-2"
              >
                Create Account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}