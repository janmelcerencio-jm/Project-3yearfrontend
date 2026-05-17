import React, { useState } from "react";
import { Link } from "react-router-dom";
import { 
  FaBars, FaTrash, FaFacebookF, FaGoogle, 
  FaArrowRight, FaShieldAlt, FaChartLine, FaClock 
} from "react-icons/fa";

export default function Welcome() {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <div className="min-h-screen w-full bg-[#F8FAFC] flex flex-col font-sans overflow-x-hidden">
      
      {/* Dynamic Background Elements */}
      <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-emerald-50 to-transparent -z-10" />
      <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-200/20 rounded-full blur-3xl -z-10" />

      {/* Modern Top Bar */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-emerald-100 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          
          {/* Logo */}
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="bg-emerald-600 p-2 rounded-xl shadow-lg shadow-emerald-200 transition-transform group-hover:scale-110">
              <FaTrash size={22} className="text-white" />
            </div>
            <span className="text-slate-800 font-black text-xl tracking-tighter uppercase">
              Waste<span className="text-emerald-600">Track</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8 text-sm font-bold text-slate-600">
            <Link to="/about" className="hover:text-emerald-600 transition">About</Link>
            <Link to="/documentation" className="hover:text-emerald-600 transition">Docs</Link>
            <Link to="/contact" className="hover:text-emerald-600 transition">Contact</Link>
            <Link 
              to="/login" 
              className="bg-slate-900 text-white px-6 py-2.5 rounded-xl hover:bg-emerald-600 transition-all shadow-lg shadow-slate-200"
            >
              Sign In
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="md:hidden p-2 text-slate-600 hover:bg-emerald-50 rounded-lg transition"
          >
            <FaBars size={24} />
          </button>
        </div>

        {/* Mobile Dropdown */}
        {dropdownOpen && (
          <div className="absolute top-full left-0 w-full bg-white border-b border-emerald-100 p-4 flex flex-col gap-4 md:hidden animate-in slide-in-from-top duration-300">
            <Link to="/about" className="font-bold text-slate-700 p-2">About</Link>
            <Link to="/documentation" className="font-bold text-slate-700 p-2">Documentation</Link>
            <Link to="/login" className="bg-emerald-600 text-white p-3 rounded-xl text-center font-bold">Get Started</Link>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center text-center px-6 py-20 max-w-5xl mx-auto">
        <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest mb-6 animate-bounce">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          Barangay La Union Official Platform
        </div>

        <h1 className="text-5xl md:text-7xl font-black text-slate-900 mb-6 tracking-tight leading-tight">
          Smart Waste <span className="text-emerald-600 italic">Management</span> for a Greener Tomorrow.
        </h1>

        <p className="text-lg md:text-xl text-slate-500 mb-10 max-w-2xl font-medium leading-relaxed">
          Monitor collections in real-time, streamline reporting, and optimize schedules 
          to keep our community clean and sustainable.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            to="/login"
            className="group bg-emerald-600 text-white font-bold px-10 py-4 rounded-2xl shadow-xl shadow-emerald-200 hover:bg-emerald-700 hover:-translate-y-1 transition-all duration-300 flex items-center gap-2"
          >
            Get Started <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
          </Link>
        
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24 w-full">
          <FeatureCard 
            icon={<FaClock className="text-emerald-600" />} 
            title="Real-time Tracking" 
            desc="Live location updates of collection trucks across all zones." 
          />
          <FeatureCard 
            icon={<FaChartLine className="text-emerald-600" />} 
            title="Smart Analytics" 
            desc="Data-driven reports on waste volume and collection efficiency." 
          />
          <FeatureCard 
            icon={<FaShieldAlt className="text-emerald-600" />} 
            title="Official Security" 
            desc="Authorized access for Barangay officials and staff only." 
          />
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col items-center md:items-start gap-2">
            <div className="flex items-center gap-2 text-white font-bold text-lg uppercase tracking-tighter">
              <FaTrash className="text-emerald-500" /> WasteTrack
            </div>
            <p className="text-xs">© 2026 WasteTrack Systems. All rights reserved.</p>
          </div>

          <div className="flex gap-6">
            <SocialLink href="https://facebook.com" icon={<FaFacebookF />} />
            <SocialLink href="https://google.com" icon={<FaGoogle />} />
          </div>

          <div className="flex items-center gap-2 text-sm font-bold text-white bg-slate-800 px-4 py-2 rounded-xl">
             <span className="text-emerald-500">📞</span> +63 912 345 6789
          </div>
        </div>
      </footer>
    </div>
  );
}

/* Helper Components */
function FeatureCard({ icon, title, desc }) {
  return (
    <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:border-emerald-100 transition-all text-left">
      <div className="bg-emerald-50 w-12 h-12 rounded-xl flex items-center justify-center text-xl mb-4">
        {icon}
      </div>
      <h3 className="text-lg font-black text-slate-800 mb-2">{title}</h3>
      <p className="text-sm text-slate-500 leading-relaxed">{desc}</p>
    </div>
  );
}

function SocialLink({ href, icon }) {
  return (
    <a 
      href={href} 
      className="w-10 h-10 rounded-full border border-slate-700 flex items-center justify-center hover:bg-emerald-600 hover:border-emerald-600 hover:text-white transition-all"
    >
      {icon}
    </a>
  );
}