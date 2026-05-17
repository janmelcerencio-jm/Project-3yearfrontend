import React, { useState } from "react";
import { FaSave, FaLock } from "react-icons/fa";
import { changePassword } from "../services/api"; 

const AdminSettings = () => {
  // activeTab is now static since there's only one section, 
  // but kept for layout consistency if you add tabs back later.
  const [activeTab] = useState("security");
  const [loading, setLoading] = useState(false);
  
  const [passwordData, setPasswordData] = useState({
    current_password: "",
    new_password: "",
    new_password_confirmation: ""
  });

  const handlePasswordChange = async () => {
    if (passwordData.new_password !== passwordData.new_password_confirmation) {
      return alert("Passwords do not match!");
    }
    setLoading(true);
    try {
      await changePassword(passwordData);
      alert("Password updated successfully!");
      setPasswordData({ current_password: "", new_password: "", new_password_confirmation: "" });
    } catch (err) {
      alert(err.response?.data?.message || "Failed to update password.");
    } finally {
      setLoading(false);
    }
  };

  const navItems = [
    { id: "security", label: "Change Password", icon: <FaLock /> },
  ];

  return (
    <div className="p-8 bg-[#f8fafc] min-h-screen">
      <div className="max-w-4xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Settings</h1>
          <p className="text-slate-500 font-medium">Manage your security and account credentials.</p>
        </header>

        <div className="flex flex-col md:flex-row gap-8">
          <aside className="w-full md:w-64 space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                className="w-full flex items-center gap-3 px-5 py-4 rounded-2xl font-bold text-sm bg-emerald-600 text-white shadow-lg shadow-emerald-100 transition-all"
              >
                {item.icon} {item.label}
              </button>
            ))}
          </aside>

          <div className="flex-1">
            <div className={`bg-white rounded-3xl p-8 border border-slate-200 shadow-sm transition-opacity ${loading ? 'opacity-50 pointer-events-none' : 'opacity-100'}`}>
              
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">Security Update</h2>
                  <p className="text-sm text-slate-500">Update your administrative credentials.</p>
                </div>
                <div className="space-y-4">
                  <FormGroup 
                    label="Current Password" 
                    type="password" 
                    value={passwordData.current_password}
                    onChange={(e) => setPasswordData({...passwordData, current_password: e.target.value})}
                  />
                  <FormGroup 
                    label="New Password" 
                    type="password" 
                    value={passwordData.new_password}
                    onChange={(e) => setPasswordData({...passwordData, new_password: e.target.value})}
                  />
                  <FormGroup 
                    label="Confirm New Password" 
                    type="password" 
                    value={passwordData.new_password_confirmation}
                    onChange={(e) => setPasswordData({...passwordData, new_password_confirmation: e.target.value})}
                  />
                </div>
                <button 
                  onClick={handlePasswordChange}
                  className="flex items-center gap-2 px-8 py-3 bg-slate-900 text-white rounded-xl font-bold text-sm hover:bg-emerald-600 transition-all shadow-md"
                >
                  Update Password
                </button>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* REUSABLE UI COMPONENTS */
const FormGroup = ({ label, type = "text", value, onChange, readOnly = false }) => (
  <div className="space-y-2">
    <label className="text-[10px] font-black uppercase tracking-[0.15em] text-slate-400 ml-1">{label}</label>
    <input
      type={type}
      value={value}
      onChange={onChange}
      readOnly={readOnly}
      className={`w-full p-3 border rounded-xl outline-none transition-all font-medium ${
        readOnly 
          ? "bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed italic" 
          : "bg-slate-50 border-slate-200 text-slate-700 focus:ring-2 focus:ring-emerald-500"
      }`}
    />
  </div>
);

export default AdminSettings;