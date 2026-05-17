import React from "react";
import { FaLeaf, FaMicrochip, FaUsers, FaArrowRight, FaCheckCircle } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function About() {
  return (
    <div className="min-h-screen bg-white font-sans selection:bg-emerald-100">
      
      {/* HERO SECTION */}
      <section className="relative py-20 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="animate-in fade-in slide-in-from-left-6 duration-700">
            <span className="text-emerald-600 font-black uppercase text-[10px] tracking-[0.3em] bg-emerald-50 px-4 py-2 rounded-full mb-6 inline-block">
              Our Vision
            </span>
            <h1 className="text-5xl md:text-6xl font-black text-slate-900 leading-tight mb-6">
              Empowering <span className="text-emerald-600">La Union</span> through Innovation.
            </h1>
            <p className="text-lg text-slate-500 leading-relaxed font-medium mb-8 max-w-lg">
              WasteTrack isn't just a software; it's a commitment to a cleaner, 
              smarter, and more sustainable future for every household in our Barangay.
            </p>
            <div className="flex gap-4">
              <Link to="/documentation" className="px-8 py-4 bg-slate-900 text-white rounded-2xl font-bold text-sm hover:bg-emerald-600 transition-all flex items-center gap-2">
                Learn How it Works <FaArrowRight size={12}/>
              </Link>
            </div>
          </div>

          <div className="relative group">
            <div className="absolute -inset-4 bg-emerald-100/50 rounded-[40px] blur-2xl group-hover:bg-emerald-200/50 transition-colors duration-500" />
            <div className="relative bg-white border border-slate-100 rounded-[32px] p-8 shadow-2xl shadow-emerald-100/20">
              <h3 className="text-xl font-black text-slate-900 mb-6">The System Lifecycle</h3>
              
              {/* Lifecycle Diagram Trigger */}
              
              
              <div className="space-y-4 mt-8">
                <StatusItem label="Real-time Route Monitoring" />
                <StatusItem label="Automated Resident Notifications" />
                <StatusItem label="Smart Waste Analytics" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CORE PILLARS SECTION */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-black text-slate-900 mb-4 tracking-tight">Why WasteTrack?</h2>
            <p className="text-slate-500 font-medium max-w-xl mx-auto">
              We focus on three core pillars to ensure the success of our waste management program.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <PillarCard 
              icon={<FaLeaf />} 
              title="Environmental Impact" 
              desc="Reducing our carbon footprint by optimizing collection routes and promoting segregation." 
            />
            <PillarCard 
              icon={<FaMicrochip />} 
              title="Data-Driven Decisions" 
              desc="Using real-time analytics to identify peak waste periods and high-priority zones." 
            />
            <PillarCard 
              icon={<FaUsers />} 
              title="Community Centric" 
              desc="Ensuring every resident is informed and every voice is heard through digital feedback." 
            />
          </div>
        </div>
      </section>

      {/* FOOTER CTA */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto bg-emerald-600 rounded-[40px] p-12 text-center text-white relative overflow-hidden shadow-2xl shadow-emerald-200">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <FaLeaf size={120} />
          </div>
          <h2 className="text-3xl font-black mb-4">Be Part of the Solution.</h2>
          <p className="text-emerald-50 mb-8 max-w-md mx-auto font-medium">
            Join the community in monitoring our progress toward a zero-waste Barangay.
          </p>
          <Link to="/" className="inline-block px-10 py-4 bg-white text-emerald-600 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-emerald-50 transition-colors">
            Back to Home
          </Link>
        </div>
      </section>
    </div>
  );
}

/* Helper Components */

function StatusItem({ label }) {
  return (
    <div className="flex items-center gap-3">
      <FaCheckCircle className="text-emerald-500" />
      <span className="text-sm font-bold text-slate-700">{label}</span>
    </div>
  );
}

function PillarCard({ icon, title, desc }) {
  return (
    <div className="bg-white p-10 rounded-[32px] border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300">
      <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center text-2xl mb-6">
        {icon}
      </div>
      <h3 className="text-xl font-black text-slate-900 mb-3 tracking-tight">{title}</h3>
      <p className="text-slate-500 text-sm leading-relaxed font-medium">{desc}</p>
    </div>
  );
}