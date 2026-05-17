import React, { useState, useEffect } from "react";
import { echo } from "../utils/echo"; // 🔥 Import your Echo instance
import { 
  getAnnouncements, 
  createAnnouncement, 
  updateAnnouncement, 
  deleteAnnouncement 
} from "../services/api"; 
import { 
  Pencil, Trash2, Megaphone, Search, 
  Calendar, Users, BarChart3, 
  X, Plus, Loader2
} from "lucide-react";

const Announcement = () => {
  const [announcements, setAnnouncements] = useState([]); 
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false); 
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentId, setCurrentId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    tag: "General",
    target: "All Barangays",
    priority: "Normal"
  });

  // 1. FETCH DATA
  const fetchAnnouncements = async () => {
    try {
      setLoading(true);
      const response = await getAnnouncements();
      const result = response?.data;
      
      if (result && result.announcements) {
        setAnnouncements(result.announcements);
      } else {
        setAnnouncements(Array.isArray(result) ? result : []);
      }
    } catch (error) {
      console.error("API Fetch Error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnnouncements();

    // 🚀 REAL-TIME LISTENER: Bulletin Board
    const channel = echo.channel('announcements')
      .listen('.AnnouncementBroadcast', (e) => {
        console.log("Real-time broadcast received:", e.announcement);
        
        // Add the new announcement to the top of the list instantly
        setAnnouncements((prev) => {
          // Check if it already exists (prevents duplicates if refresh happens)
          const exists = prev.find(a => a.id === e.announcement.id);
          if (exists) {
            // If it exists, update it (useful for edits)
            return prev.map(a => a.id === e.announcement.id ? e.announcement : a);
          }
          return [e.announcement, ...prev];
        });
      });

    return () => {
      echo.leaveChannel('announcements');
    };
  }, []);

  // 2. HANDLERS
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (isEditing) {
        const response = await updateAnnouncement(currentId, formData);
        // Manual update for the person who performed the action
        setAnnouncements(prev => prev.map(a => a.id === currentId ? response.data : a));
      } else {
        const response = await createAnnouncement(formData);
        // Manual add for the person who performed the action (since toOthers() is used)
        setAnnouncements(prev => [response.data, ...prev]);
      }
      closeModal();
    } catch (error) {
      alert("Failed to save announcement.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this announcement?")) {
      try {
        await deleteAnnouncement(id);
        setAnnouncements(prev => prev.filter(a => a.id !== id));
      } catch (error) {
        alert("Delete failed.");
      }
    }
  };

  const handleEditClick = (item) => {
    setFormData({
      title: item.title || "",
      description: item.description || "",
      tag: item.tag || "General",
      target: item.target || "All Barangays",
      priority: item.priority || "Normal"
    });
    setCurrentId(item.id);
    setIsEditing(true);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setIsEditing(false);
    setCurrentId(null);
    setFormData({ title: "", description: "", tag: "General", target: "All Barangays", priority: "Normal" });
  };

  const displayAnnouncements = announcements.filter(item => 
    (item.title || "").toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-8 bg-gray-50/50 min-h-screen font-sans">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10">
        <div>
          <h1 className="text-3xl font-black text-gray-900 tracking-tight flex items-center gap-3">
            <Megaphone className="text-green-600 w-8 h-8" />
            Bulletin Board
          </h1>
          <p className="text-gray-500 mt-1 font-medium">Broadcast updates and community news.</p>
        </div>

        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-green-600 text-white px-6 py-3 rounded-2xl flex items-center gap-2 hover:bg-green-700 transition-all shadow-lg font-bold active:scale-95"
        >
          <Plus size={20} />
          Create Announcement
        </button>
      </div>

      {/* STATS */}
      <div className="mb-10 max-w-sm">
        <StatCard 
          title="Total Announcements" 
          value={announcements.length} 
          icon={<BarChart3 />} 
          color="text-blue-600" 
          bg="bg-blue-50" 
        />
      </div>

      {/* MAIN CONTENT */}
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-50 bg-gray-50/30">
          <div className="relative max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input 
              type="text" 
              placeholder="Search announcements..."
              className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-green-500 outline-none transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="p-6 space-y-4">
          {loading ? (
            <div className="flex flex-col items-center py-20 text-gray-400">
              <Loader2 className="animate-spin mb-2" size={32} />
              <p className="font-bold uppercase text-[10px] tracking-widest">Syncing Board...</p>
            </div>
          ) : displayAnnouncements.length > 0 ? (
            displayAnnouncements.map((item) => (
              <div key={item.id} className="group border border-gray-100 rounded-2xl p-6 hover:border-green-200 hover:bg-green-50/5 transition-all flex flex-col lg:flex-row justify-between gap-6">
                <div className="space-y-3 flex-grow">
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-widest ${item.priority === 'High' ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'}`}>
                      {item.priority || 'Normal'}
                    </span>
                    <span className="bg-green-100 text-green-700 text-[10px] font-black uppercase px-2 py-0.5 rounded">{item.tag || 'General'}</span>
                  </div>
                  <h3 className="font-bold text-xl text-gray-800 group-hover:text-green-700 transition-colors">{item.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
                  <div className="flex items-center gap-6 pt-2">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-gray-400"><Users size={14} /> {item.target}</div>
                      <div className="flex items-center gap-1.5 text-xs font-bold text-gray-400"><Calendar size={14} /> {item.created_at}</div>
                  </div>
                </div>
                <div className="flex lg:flex-col gap-2 justify-center shrink-0">
                  <ActionButton onClick={() => handleEditClick(item)} icon={<Pencil size={18} />} label="Edit" hover="hover:bg-green-50 hover:text-green-600" />
                  <ActionButton onClick={() => handleDelete(item.id)} icon={<Trash2 size={18} />} label="Delete" hover="hover:bg-red-50 hover:text-red-600" />
                </div>
              </div>
            ))
          ) : (
            <div className="py-20 text-center text-gray-400 font-medium italic">No announcements found.</div>
          )}
        </div>
      </div>

      {/* CREATE/EDIT MODAL (Logic remains same as your original) */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-[2rem] w-full max-w-lg shadow-2xl overflow-hidden">
            <div className="p-6 border-b flex justify-between items-center">
              <h2 className="text-xl font-black text-gray-800">{isEditing ? "Edit" : "New"} Post</h2>
              <button onClick={closeModal} className="p-2 hover:bg-gray-100 rounded-full transition-colors"><X size={20} /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="space-y-4">
                <div className="grid gap-1">
                    <label className="text-[10px] font-black uppercase text-gray-400 ml-1">Title</label>
                    <input required name="title" value={formData.title} onChange={handleInputChange} className="w-full p-3 bg-gray-50 border rounded-xl focus:ring-2 focus:ring-green-600 outline-none" placeholder="Announcement Title" />
                </div>
                <div className="grid gap-1">
                    <label className="text-[10px] font-black uppercase text-gray-400 ml-1">Description</label>
                    <textarea required name="description" value={formData.description} onChange={handleInputChange} rows="4" className="w-full p-3 bg-gray-50 border rounded-xl focus:ring-2 focus:ring-green-600 outline-none" placeholder="Message details..." />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-1">
                    <label className="text-[10px] font-black uppercase text-gray-400 ml-1">Priority</label>
                    <select name="priority" value={formData.priority} onChange={handleInputChange} className="w-full p-3 bg-gray-50 border rounded-xl">
                      <option value="Normal">Normal</option>
                      <option value="High">High</option>
                    </select>
                  </div>
                  <div className="grid gap-1">
                    <label className="text-[10px] font-black uppercase text-gray-400 ml-1">Tag</label>
                    <input name="tag" value={formData.tag} onChange={handleInputChange} className="w-full p-3 bg-gray-50 border rounded-xl" placeholder="Health, Waste, etc." />
                  </div>
                </div>
              </div>
              <button 
                type="submit" 
                disabled={submitting}
                className={`w-full py-4 mt-2 bg-green-600 text-white rounded-2xl font-bold transition-all shadow-lg ${submitting ? 'opacity-50' : 'hover:bg-green-700 active:scale-95'}`}
              >
                {submitting ? "Processing..." : isEditing ? "Update Announcement" : "Post Announcement"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

// ... StatCard and ActionButton components remain same ...
function StatCard({ title, value, icon, color, bg }) {
  return (
    <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex justify-between items-center group">
      <div>
        <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest">{title}</p>
        <h2 className="text-3xl font-black text-gray-800 tracking-tight">{value}</h2>
      </div>
      <div className={`${bg} ${color} p-4 rounded-2xl group-hover:rotate-6 transition-transform`}>{icon}</div>
    </div>
  );
}

function ActionButton({ icon, label, hover, onClick }) {
  return (
    <button onClick={onClick} className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-gray-400 font-bold text-xs transition-all ${hover} bg-gray-50/50`}>
      {icon} <span>{label}</span>
    </button>
  );
}

export default Announcement;