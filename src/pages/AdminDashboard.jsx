import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaHome, FaUser, FaMapMarkedAlt, FaCalendarAlt, FaBullhorn,
  FaBell, FaChartBar, FaUsers, FaCog, FaSignOutAlt, FaTrash,
  FaAddressCard, FaUserCircle, FaEnvelope, FaPhone, FaCamera, FaTimes
} from "react-icons/fa";

// Import your sub-components
import AdminDash from "../admin/AdminDash";
import UserRole from "../admin/UserRole";
import MonitorRoute from "../admin/MonitorRoute";
import CollectionSchedule from "../admin/CollectionSchedule";
import Announcement from "../admin/Announcement";
import Notification from "../admin/Notification";
import Reports from "../admin/Reports";
import BarangayProfile from "../admin/BarangayProfile";
import AdminSettings from "../admin/AdminSettings";
import UserInformation from "../admin/UserInformation";
import { updateProfile, getUnreadNotifCount, markAllRead } from "../services/api"; // Added markAllNotificationsRead
import { echo } from "../utils/echo"; 

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [activePage, setActivePage] = useState("Dashboard");
  const [notifCount, setNotifCount] = useState(0); 
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")) || {});
  const [preview, setPreview] = useState(null);

  // REAL-TIME NOTIFICATION LOGIC
  useEffect(() => {
    const fetchCount = async () => {
      try {
        const res = await getUnreadNotifCount();
        setNotifCount(res.data.count || 0);
      } catch (err) {
        console.error("Error fetching notifications", err);
      }
    };
    fetchCount();

    const channel = `App.Models.User.${user.id}`;
    echo.private(channel)
      .listen('.NotificationSent', (data) => {
        setNotifCount((prev) => prev + 1);
      });

    return () => echo.leave(channel);
  }, [user.id]);

  // NEW: Handle resetting notification count
  const handleOpenNotifications = async () => {
    setActivePage("Notifications");
    
    if (notifCount > 0) {
      try {
        setNotifCount(0); // Reset locally for immediate feedback
        await markAllRead(); // Update backend
      } catch (err) {
        console.error("Failed to reset notification count", err);
      }
    }
  };

  const handleLogout = async () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setIsUpdating(true);
    const formData = new FormData(e.target);
    formData.append('_method', 'PUT');

    try {
      const res = await updateProfile(formData);
      const updatedUser = res.data.user;
      setUser(updatedUser);
      localStorage.setItem("user", JSON.stringify(updatedUser));
      setPreview(null);
      setShowProfileModal(false);
      alert("Profile updated successfully!");
    } catch (error) {
      console.error("Update failed", error);
      alert("Failed to update profile.");
    } finally {
      setIsUpdating(false);
    }
  };

  const renderContent = () => {
    switch (activePage) {
      case "Dashboard": return <AdminDash />;
      case "User Role": return <UserRole />;
      case "User Info": return <UserInformation />;
      case "Monitor Route": return <MonitorRoute />;
      case "Collection Schedule": return <CollectionSchedule />;
      case "Announcement": return <Announcement />;
      case "Notifications": return <Notification />;
      case "Reports": return <Reports />;
      case "Barangay Profile Management": return <BarangayProfile />;
      case "Settings": return <AdminSettings />;
      default: return <AdminDash />;
    }
  };

  return (
    <div className="min-h-screen flex bg-[#f8fafc]">
      <aside className="w-72 bg-[#0f172a] text-slate-300 flex flex-col sticky top-0 h-screen shadow-xl">
        <div className="p-6 mb-4 flex items-center gap-3 border-b border-slate-800">
          <div className="bg-emerald-500 p-2 rounded-xl shadow-lg shadow-emerald-500/20">
            <FaTrash size={22} className="text-white" />
          </div>
          <div>
            <h1 className="font-black text-white text-lg tracking-tight uppercase">WasteTrack</h1>
            <p className="text-[10px] text-emerald-500 font-bold tracking-[0.2em] leading-none uppercase">Admin Portal</p>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-1 overflow-y-auto custom-scrollbar">
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-3 mb-2">Main Menu</p>
          <SidebarItem icon={<FaHome />} label="Dashboard" activePage={activePage} setActivePage={setActivePage} />
          <SidebarItem icon={<FaChartBar />} label="Reports" activePage={activePage} setActivePage={setActivePage} />
          
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-3 mt-6 mb-2">Management</p>
          <SidebarItem icon={<FaUser />} label="User Role" activePage={activePage} setActivePage={setActivePage} />
          <SidebarItem icon={<FaAddressCard />} label="User Info" activePage={activePage} setActivePage={setActivePage} />
          <SidebarItem icon={<FaUsers />} label="Barangay Profile Management" activePage={activePage} setActivePage={setActivePage} />
          
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-3 mt-6 mb-2">Operations</p>
          <SidebarItem icon={<FaMapMarkedAlt />} label="Monitor Route" activePage={activePage} setActivePage={setActivePage} />
          <SidebarItem icon={<FaCalendarAlt />} label="Collection Schedule" activePage={activePage} setActivePage={setActivePage} />
          <SidebarItem icon={<FaBullhorn />} label="Announcement" activePage={activePage} setActivePage={setActivePage} />
          
          {/* UPDATED: Sidebar Notification Click Handler */}
          <div 
            onClick={handleOpenNotifications}
            className={`flex items-center gap-4 px-4 py-3 rounded-xl cursor-pointer transition-all duration-200 group ${
              activePage === "Notifications" 
                ? "bg-emerald-600 text-white shadow-lg" 
                : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-100"
            }`}
          >
            <span className={activePage === "Notifications" ? "text-white" : "text-slate-500 group-hover:text-emerald-400"}>
              <FaBell size={18} />
            </span>
            <span className="text-sm font-bold tracking-tight">Notifications</span>
            {notifCount > 0 && (
              <span className="ml-auto bg-rose-500 text-white text-[10px] font-black px-2 py-0.5 rounded-full">
                {notifCount}
              </span>
            )}
          </div>
          
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-3 mt-6 mb-2">System</p>
          <SidebarItem icon={<FaCog />} label="Settings" activePage={activePage} setActivePage={setActivePage} />
        </nav>

        <div className="p-4 border-t border-slate-800">
          <button onClick={handleLogout} className="w-full flex items-center justify-center gap-3 p-3 rounded-xl font-bold text-sm transition-all bg-rose-500/10 text-rose-500 hover:bg-rose-500 hover:text-white">
            <FaSignOutAlt /> Logout
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col h-screen overflow-hidden relative">
        <header className="h-20 bg-white border-b border-slate-200 px-8 flex items-center justify-between sticky top-0 z-30 shadow-sm">
          <div className="flex items-center gap-2">
            <span className="text-slate-400 font-medium">Pages</span>
            <span className="text-slate-400">/</span>
            <span className="text-slate-900 font-bold">{activePage}</span>
          </div>

          <div className="flex items-center gap-6">
            {/* UPDATED: Header Bell Icon Click Handler */}
            <button 
              onClick={handleOpenNotifications}
              className="relative p-2.5 bg-slate-100 text-slate-600 rounded-xl hover:bg-emerald-50 hover:text-emerald-600 transition-all"
            >
              <FaBell size={20} />
              {notifCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-[10px] font-black w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
                  {notifCount}
                </span>
              )}
            </button>

            <div 
              onClick={() => setShowProfileModal(!showProfileModal)} 
              className="flex items-center gap-3 border-l pl-6 border-slate-200 cursor-pointer group"
            >
              <div className="text-right">
                <p className="text-sm font-black text-slate-900 leading-none group-hover:text-emerald-600 transition-colors">{user.name || "Admin"}</p>
                <p className="text-[10px] text-emerald-600 font-bold uppercase mt-1">Online</p>
              </div>
              <div className="w-10 h-10 bg-slate-200 rounded-xl flex items-center justify-center border border-slate-300 overflow-hidden shadow-sm">
                {user.profile_photo ? (
                  <img src={`http://localhost:8090/storage/${user.profile_photo}`} className="w-full h-full object-cover" alt="Profile" />
                ) : (
                  <FaUserCircle size={40} className="text-slate-400" />
                )}
              </div>
            </div>
          </div>

          {/* PROFILE MODAL (remains the same) */}
          {showProfileModal && (
            <div className="absolute right-8 top-20 w-80 bg-white rounded-[2rem] shadow-2xl border border-slate-100 p-6 z-[100] animate-in fade-in zoom-in duration-200">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="font-black text-slate-800 uppercase text-xs tracking-widest">Profile Details</h3>
                    <button onClick={() => {setShowProfileModal(false); setPreview(null);}} className="text-slate-400 hover:text-rose-500 transition-colors"><FaTimes /></button>
                </div>

                <form onSubmit={handleUpdateProfile} className="space-y-4">
                    <div className="flex flex-col items-center mb-6">
                        <div className="relative">
                            <div className="w-24 h-24 rounded-3xl bg-slate-100 overflow-hidden border-4 border-white shadow-md">
                                {preview ? (
                                    <img src={preview} className="w-full h-full object-cover" alt="Preview" />
                                ) : user.profile_photo ? (
                                    <img src={`http://localhost:8090/storage/${user.profile_photo}`} className="w-full h-full object-cover" alt="Profile" />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-slate-300"><FaUserCircle size={60} /></div>
                                )}
                            </div>
                            <label className="absolute -bottom-2 -right-2 p-2.5 bg-emerald-500 rounded-xl text-white cursor-pointer hover:bg-emerald-600 shadow-lg transition-all">
                                <FaCamera size={14} />
                                <input type="file" name="image" className="hidden" onChange={handleImageChange} accept="image/*" />
                            </label>
                        </div>
                    </div>

                    <div className="space-y-3">
                        <div className="group">
                            <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
                            <div className="flex items-center bg-slate-50 rounded-xl px-4 py-2 border border-slate-100 group-focus-within:border-emerald-500 transition-all">
                                <FaUser className="text-slate-300 mr-3" size={12} />
                                <input name="name" defaultValue={user.name} className="bg-transparent w-full text-xs font-bold text-slate-700 outline-none" placeholder="Enter name" required />
                            </div>
                        </div>
                        <div className="group">
                            <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
                            <div className="flex items-center bg-slate-50 rounded-xl px-4 py-2 border border-slate-100 group-focus-within:border-emerald-500 transition-all">
                                <FaEnvelope className="text-slate-300 mr-3" size={12} />
                                <input name="email" defaultValue={user.email} className="bg-transparent w-full text-xs font-bold text-slate-700 outline-none" placeholder="Enter email" required />
                            </div>
                        </div>
                        <div className="group">
                            <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Phone Number</label>
                            <div className="flex items-center bg-slate-50 rounded-xl px-4 py-2 border border-slate-100 group-focus-within:border-emerald-500 transition-all">
                                <FaPhone className="text-slate-300 mr-3" size={12} />
                                <input name="phone" defaultValue={user.phone} className="bg-transparent w-full text-xs font-bold text-slate-700 outline-none" placeholder="Enter phone" />
                            </div>
                        </div>
                    </div>

                    <button 
                      type="submit" 
                      disabled={isUpdating}
                      className={`w-full mt-6 py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-lg transition-all ${
                        isUpdating ? "bg-slate-400 cursor-not-allowed" : "bg-[#0f172a] text-white hover:bg-emerald-600"
                      }`}
                    >
                        {isUpdating ? "Updating..." : "Update Account"}
                    </button>
                </form>
            </div>
          )}
        </header>

        <main className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          <div className="max-w-7xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
}

function SidebarItem({ icon, label, activePage, setActivePage }) {
  const active = activePage === label;
  return (
    <div
      onClick={() => setActivePage(label)}
      className={`flex items-center gap-4 px-4 py-3 rounded-xl cursor-pointer transition-all duration-200 group ${
        active 
          ? "bg-emerald-600 text-white shadow-lg shadow-emerald-900/20" 
          : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-100"
      }`}
    >
      <span className={`${active ? "text-white" : "text-slate-500 group-hover:text-emerald-400"} transition-colors`}>
        {React.cloneElement(icon, { size: 18 })}
      </span>
      <span className="text-sm font-bold tracking-tight">{label}</span>
      {active && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-white shadow-sm" />}
    </div>
  );
}