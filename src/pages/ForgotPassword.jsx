import React, { useState } from "react";
import { forgotPassword } from "../services/api";
import { Link, useNavigate } from "react-router-dom";
import { FaTrash, FaEnvelope, FaChevronLeft, FaPaperPlane } from "react-icons/fa";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");

    try {
      const res = await forgotPassword({ email: email.trim() });
      setMessage(res.data.message);
      setEmail(""); 
      
      // Navigate to reset-password page after a short delay to show success message
      setTimeout(() => {
        navigate("/reset-password", { state: { email: email.trim() } });
      }, 1500);
    } catch (err) {
      setError(err.response?.data?.message || "Error sending token");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f8fafc] px-4 relative overflow-hidden">
      
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-50 rounded-full blur-3xl -z-10 opacity-60" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-slate-100 rounded-full blur-3xl -z-10 opacity-60" />

      <div className="w-full max-w-md bg-white rounded-[2.5rem] shadow-2xl shadow-emerald-900/10 border border-slate-100 overflow-hidden">
        
        {/* Header - Navy & Emerald Theme */}
        <div className="bg-[#0f172a] p-8 text-center">
          <div className="flex justify-center items-center gap-2 text-white mb-2">
            <div className="bg-emerald-500 p-2 rounded-xl">
              <FaTrash size={20} />
            </div>
            <span className="text-xl font-black tracking-tighter uppercase italic">
              Waste<span className="text-emerald-500">Track</span>
            </span>
          </div>
          <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em]">
            Security Portal
          </p>
        </div>

        <div className="p-8 md:p-10">
          <div className="mb-8">
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">Recover Password</h2>
            <p className="text-slate-500 text-sm font-medium mt-2 leading-relaxed">
              Enter your email and we'll send you a recovery token to reset your account.
            </p>
          </div>

          {/* Alert Messages */}
          {message && (
            <div className="bg-emerald-50 border border-emerald-100 text-emerald-700 px-4 py-3 rounded-2xl mb-6 text-sm font-bold flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-emerald-600 rounded-full animate-pulse" />
              {message}
            </div>
          )}
          {error && (
            <div className="bg-rose-50 border border-rose-100 text-rose-600 px-4 py-3 rounded-2xl mb-6 text-sm font-bold flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-rose-600 rounded-full" />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">
                Registered Email
              </label>
              <div className="relative group">
                <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-emerald-500 transition-colors" />
                <input
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all font-medium text-slate-700"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full group bg-emerald-600 text-white py-4 rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl shadow-emerald-200 hover:bg-emerald-700 hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-70 flex items-center justify-center gap-3"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>Send Reset Token <FaPaperPlane className="text-[10px] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" /></>
              )}
            </button>
          </form>

          {/* Back to Login */}
          <div className="mt-8 pt-6 border-t border-slate-50">
            <Link
              to="/login"
              className="flex items-center justify-center gap-2 text-sm font-bold text-slate-400 hover:text-emerald-600 transition-colors group"
            >
              <FaChevronLeft size={10} className="group-hover:-translate-x-1 transition-transform" />
              Back to Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}