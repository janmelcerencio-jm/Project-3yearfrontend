import React, { useState } from "react";
import { 
  FaBook, FaSearch, FaChevronRight, FaTruck, 
  FaUserShield, FaMobileAlt, FaQuestionCircle, FaFileDownload 
} from "react-icons/fa";

export default function Documentation() {
  const [activeDoc, setActiveDoc] = useState("getting-started");

  const categories = [
    {
      group: "General",
      items: [
        { id: "getting-started", label: "Getting Started", icon: <FaBook /> },
        { id: "faq", label: "Frequently Asked Questions", icon: <FaQuestionCircle /> },
      ]
    },
    {
      group: "Admin Portal",
      items: [
        { id: "managing-users", label: "Managing User Roles", icon: <FaUserShield /> },
        { id: "reports", label: "Generating Analytics", icon: <FaTruck /> },
      ]
    },
    {
      group: "Collector App",
      items: [
        { id: "mobile-sync", label: "Mobile Data Syncing", icon: <FaMobileAlt /> },
        { id: "route-nav", label: "Route Navigation", icon: <FaChevronRight /> },
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-white flex flex-col md:flex-row font-sans">
      
      {/* LEFT SIDEBAR: Navigation */}
      <aside className="w-full md:w-72 bg-slate-50 border-r border-slate-200 p-6 flex flex-col sticky top-0 h-screen">
        <div className="flex items-center gap-2 mb-8 px-2">
          <div className="bg-emerald-600 p-1.5 rounded-lg text-white">
            <FaBook size={18} />
          </div>
          <span className="font-black text-slate-800 tracking-tight uppercase text-sm">Docs Center</span>
        </div>

        {/* Search Bar */}
        <div className="relative mb-8 px-2">
          <FaSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 size-3" />
          <input 
            type="text" 
            placeholder="Search guides..." 
            className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-xs outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
          />
        </div>

        <nav className="flex-1 space-y-6 overflow-y-auto">
          {categories.map((cat, i) => (
            <div key={i} className="px-2">
              <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-3">{cat.group}</h3>
              <div className="space-y-1">
                {cat.items.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveDoc(item.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-bold transition-all ${
                      activeDoc === item.id 
                      ? "bg-white text-emerald-600 shadow-sm border border-slate-200" 
                      : "text-slate-500 hover:text-slate-900"
                    }`}
                  >
                    <span className={activeDoc === item.id ? "text-emerald-500" : "text-slate-300"}>
                      {item.icon}
                    </span>
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </nav>

        <div className="mt-auto p-4 bg-emerald-600 rounded-2xl text-white">
           <p className="text-[10px] font-bold opacity-80 uppercase mb-1">Need help?</p>
           <p className="text-xs font-medium mb-3 leading-relaxed text-emerald-50">Can't find what you're looking for?</p>
           <button className="w-full py-2 bg-white/20 hover:bg-white/30 rounded-lg text-[10px] font-black transition-all">
             Contact Support
           </button>
        </div>
      </aside>

      {/* RIGHT SIDE: Content */}
      <main className="flex-1 overflow-y-auto bg-white p-8 md:p-16">
        <div className="max-w-3xl mx-auto">
          
          {activeDoc === "getting-started" && (
            <article className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="mb-10">
                <span className="text-emerald-600 font-black uppercase text-[10px] tracking-widest bg-emerald-50 px-3 py-1 rounded-full">Guides</span>
                <h1 className="text-4xl md:text-5xl font-black text-slate-900 mt-4 mb-6 tracking-tight">Getting Started</h1>
                <p className="text-lg text-slate-500 leading-relaxed font-medium">
                  Welcome to the WasteTrack System. This platform is designed to help Barangay La Union manage 
                  waste collection efficiently. Follow this guide to set up your account and start monitoring.
                </p>
              </div>

              <section className="space-y-8">
                <div className="p-8 bg-slate-50 rounded-3xl border border-slate-100 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-10">
                    <FaBook size={80} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center text-sm font-black italic">1</span>
                    Account Verification
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-4">
                    Before you can access the dashboard, your email must be verified by the Super Admin. 
                    Contact the Barangay Secretary to ensure your role is assigned correctly.
                  </p>
                </div>

                <div className="p-8 bg-slate-50 rounded-3xl border border-slate-100">
                  <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center text-sm font-black italic">2</span>
                    System Overview
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-6">
                    WasteTrack uses a dual-app architecture to ensure high data accuracy between collectors and admins.
                  </p>
                  
                  {/* Informative Diagram Trigger */}
                  

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                    <div className="bg-white p-4 rounded-2xl border border-slate-200">
                      <p className="font-bold text-slate-800 text-xs mb-1 uppercase">Admin Portal</p>
                      <p className="text-[11px] text-slate-500">Used for scheduling, reporting, and staff management via Desktop.</p>
                    </div>
                    <div className="bg-white p-4 rounded-2xl border border-slate-200">
                      <p className="font-bold text-slate-800 text-xs mb-1 uppercase">Collector App</p>
                      <p className="text-[11px] text-slate-500">Mobile app for truck drivers to log weight and mark routes as complete.</p>
                    </div>
                  </div>
                </div>

                <div className="p-8 bg-slate-900 rounded-3xl shadow-xl shadow-slate-200 text-white">
                   <div className="flex justify-between items-start mb-6">
                     <div>
                       <h3 className="text-xl font-bold mb-1">Download User Manual</h3>
                       <p className="text-slate-400 text-xs font-medium italic">Available in English and Filipino (PDF, 4.2MB)</p>
                     </div>
                     <FaFileDownload size={24} className="text-emerald-500" />
                   </div>
                   <button className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 transition-all rounded-2xl font-black text-sm uppercase tracking-widest shadow-lg shadow-emerald-900/40">
                     Download Full Guide
                   </button>
                </div>
              </section>
            </article>
          )}

          {/* Placeholder for other active docs */}
          {activeDoc !== "getting-started" && (
            <div className="h-[60vh] flex flex-col items-center justify-center text-center">
              <div className="bg-slate-100 p-6 rounded-full mb-6 text-slate-300">
                <FaBook size={48} />
              </div>
              <h2 className="text-2xl font-black text-slate-900 mb-2">{activeDoc.replace('-', ' ').toUpperCase()}</h2>
              <p className="text-slate-500 max-w-xs">This guide is currently being updated by the administrative team. Check back soon!</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}