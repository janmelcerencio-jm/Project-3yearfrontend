import React, { useState } from "react";
import { 
  FaPaperPlane, FaPhoneAlt, FaEnvelope, 
  FaMapMarkerAlt, FaClock, FaCheckCircle, FaTrash 
} from "react-icons/fa";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] font-sans selection:bg-emerald-100">
      
      {/* HEADER SECTION */}
      <section className="bg-[#0f172a] py-20 px-6 text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-10 left-10 w-64 h-64 bg-emerald-500 rounded-full blur-3xl" />
        </div>
        
        <div className="max-w-4xl mx-auto relative z-10">
          <div className="flex justify-center items-center gap-3 text-white mb-6">
            <div className="bg-emerald-500 p-2 rounded-xl shadow-lg shadow-emerald-500/20">
              <FaTrash size={20} />
            </div>
            <span className="text-xl font-black tracking-tighter uppercase italic">
              Waste<span className="text-emerald-500">Track</span>
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">
            How can we help you?
          </h1>
          <p className="text-slate-400 text-lg font-medium max-w-2xl mx-auto">
            Have a question about your collection schedule or technical issues? 
            Our team is here to ensure Barangay La Union stays clean and efficient.
          </p>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-6 -mt-16 pb-20 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* LEFT: Contact Info Cards */}
          <div className="space-y-6">
            <ContactInfoCard 
              icon={<FaPhoneAlt />} 
              title="Call Us" 
              detail="+63 (032) 123-4567" 
              subDetail="Mon - Fri, 8AM to 5PM"
            />
            <ContactInfoCard 
              icon={<FaEnvelope />} 
              title="Email Support" 
              detail="support@wastetrack.ph" 
              subDetail="Online support 24/7"
            />
            <ContactInfoCard 
              icon={<FaMapMarkerAlt />} 
              title="Visit Office" 
              detail="Barangay Hall, La Union" 
              subDetail="Trinidad, Bohol"
            />
            
            {/* Quick Operating Hours */}
            <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-xl shadow-slate-200/50">
              <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-6 flex items-center gap-2">
                <FaClock className="text-emerald-500" /> Office Hours
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between text-sm border-b border-slate-50 pb-2">
                  <span className="text-slate-500 font-medium">Monday - Friday</span>
                  <span className="text-slate-900 font-bold">8:00 - 17:00</span>
                </div>
                <div className="flex justify-between text-sm border-b border-slate-50 pb-2">
                  <span className="text-slate-500 font-medium">Saturday</span>
                  <span className="text-slate-900 font-bold">9:00 - 12:00</span>
                </div>
                <div className="flex justify-between text-sm text-rose-500 font-bold">
                  <span>Sunday</span>
                  <span>Closed</span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Contact Form */}
          <div className="lg:col-span-2 bg-white rounded-[2.5rem] shadow-2xl shadow-emerald-900/5 border border-slate-100 p-8 md:p-12">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Full Name</label>
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. Juan Dela Cruz"
                      className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all font-medium text-slate-700 placeholder:text-slate-300"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Email Address</label>
                    <input 
                      type="email" 
                      required
                      placeholder="juan@example.com"
                      className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all font-medium text-slate-700 placeholder:text-slate-300"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Subject</label>
                  <select className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all font-bold text-slate-700 appearance-none cursor-pointer">
                    <option>General Inquiry</option>
                    <option>Technical Issue (Mobile App)</option>
                    <option>Report Missed Collection</option>
                    <option>Feedback/Suggestions</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Your Message</label>
                  <textarea 
                    rows="5"
                    required
                    placeholder="How can we help you today?"
                    className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all font-medium text-slate-700 placeholder:text-slate-300 resize-none"
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  disabled={loading}
                  className="w-full md:w-auto px-12 py-4 bg-emerald-600 text-white rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl shadow-emerald-200 hover:bg-emerald-700 hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-70 flex items-center justify-center gap-3"
                >
                  {loading ? "Sending..." : <>Send Message <FaPaperPlane size={12} /></>}
                </button>
              </form>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center py-12 animate-in fade-in zoom-in duration-500">
                <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-3xl mb-6">
                  <FaCheckCircle />
                </div>
                <h2 className="text-3xl font-black text-slate-900 mb-2">Message Sent!</h2>
                <p className="text-slate-500 max-w-sm mx-auto font-medium">
                  Thank you for reaching out. A WasteTrack representative will respond to your inquiry via email within 24 hours.
                </p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="mt-8 text-emerald-600 font-black text-sm uppercase tracking-widest hover:text-emerald-700 transition"
                >
                  Send another message
                </button>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

function ContactInfoCard({ icon, title, detail, subDetail }) {
  return (
    <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-xl shadow-slate-200/50 flex items-start gap-5 hover:border-emerald-200 transition-colors group">
      <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center text-lg flex-shrink-0 group-hover:bg-emerald-600 group-hover:text-white transition-all">
        {icon}
      </div>
      <div>
        <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">{title}</h4>
        <p className="text-slate-900 font-bold">{detail}</p>
        <p className="text-slate-500 text-xs font-medium">{subDetail}</p>
      </div>
    </div>
  );
}