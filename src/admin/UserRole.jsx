import React, { useState, useEffect } from "react";
import {
  FaUserPlus, FaEdit, FaTrash, FaSearch, FaUsers, 
  FaUserShield, FaTruck, FaHome, FaTimes, FaCircleNotch
} from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import { getUsers, createUser, updateUser, deleteUser } from "../services/api";

export default function UserRole() {
  const [usersData, setUsersData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [formError, setFormError] = useState("");

  const [newUser, setNewUser] = useState({
    name: "", email: "", phone: "", role: "Resident", status: "Active", password: "password123",
  });

  const [stats, setStats] = useState([
    { label: "Total Users", count: 0, icon: <FaUsers />, color: "bg-blue-600" },
    { label: "Residents", count: 0, icon: <FaHome />, color: "bg-green-600" },
    { label: "Collectors", count: 0, icon: <FaTruck />, color: "bg-amber-500" },
    { label: "Admins", count: 0, icon: <FaUserShield />, color: "bg-red-600" },
  ]);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const response = await getUsers();
      setUsersData(response.data);
      updateStats(response.data);
    } catch (err) {
      console.error("Fetch Error:", err);
    } finally {
      setLoading(false);
    }
  };

  const updateStats = (data) => {
    setStats([
      { label: "Total Users", count: data.length, icon: <FaUsers />, color: "bg-blue-600" },
      { label: "Residents", count: data.filter((u) => u.role === "Resident").length, icon: <FaHome />, color: "bg-green-600" },
      { label: "Collectors", count: data.filter((u) => u.role === "Collector").length, icon: <FaTruck />, color: "bg-amber-500" },
      { label: "Admins", count: data.filter((u) => u.role === "Admin").length, icon: <FaUserShield />, color: "bg-red-600" },
    ]);
  };

  useEffect(() => { fetchUsers(); }, []);

  const filteredUsers = usersData.filter((user) => {
    const matchSearch = user.name.toLowerCase().includes(search.toLowerCase()) || 
                        user.email.toLowerCase().includes(search.toLowerCase());
    const matchRole = roleFilter === "All" || user.role === roleFilter;
    return matchSearch && matchRole;
  });

  const handleSaveUser = async (e) => {
    e.preventDefault();
    setFormError("");

    const data = editingUser || newUser;
    
    if (!data.name || !data.email || !data.phone || (!editingUser && !data.password)) {
      setFormError("All fields must be filled up.");
      return;
    }

    if (!data.email.includes("@")) {
      setFormError("Please enter a valid email containing '@'.");
      return;
    }

    try {
      if (editingUser) {
        await updateUser(editingUser.id, editingUser);
      } else {
        await createUser(newUser);
      }
      fetchUsers();
      resetForm();
    } catch (err) {
      setFormError(err.response?.data?.message || "Error saving user");
    }
  };

  const handleDeleteUser = async (id) => {
    if (!window.confirm("Are you sure?")) return;
    try {
      await deleteUser(id);
      fetchUsers();
    } catch (err) { console.error(err); }
  };

  const resetForm = () => {
    setNewUser({ name: "", email: "", phone: "", role: "Resident", status: "Active", password: "password123" });
    setEditingUser(null);
    setShowModal(false);
    setFormError("");
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen font-sans">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900">User Role Management</h1>
          <p className="text-gray-500">Configure WasteTrack permissions and access levels.</p>
        </div>
        <button
          onClick={() => { setEditingUser(null); setShowModal(true); }}
          className="flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-green-700 shadow-lg transition-transform active:scale-95"
        >
          <FaUserPlus /> Add New User
        </button>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
            <div className={`${stat.color} p-4 rounded-xl text-white text-xl shadow-md`}>{stat.icon}</div>
            <div>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-none mb-1">{stat.label}</p>
              <h2 className="text-2xl font-bold text-gray-800 leading-none">{stat.count}</h2>
            </div>
          </div>
        ))}
      </div>

      {/* TABLE */}
      <div className="bg-white shadow-xl rounded-3xl border border-gray-100 overflow-hidden">
        <div className="p-5 border-b flex flex-col md:flex-row justify-between gap-4 bg-gray-50/50">
          <div className="relative w-full md:w-80">
            <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text" placeholder="Search users..."
              className="pl-10 pr-4 py-2.5 w-full border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-green-500 transition-all font-medium"
              value={search} onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select
            className="px-4 py-2.5 border border-gray-200 rounded-xl bg-white font-bold text-gray-600 outline-none cursor-pointer"
            value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)}
          >
            <option value="All">All Roles</option>
            <option value="Admin">Admin</option>
            <option value="Collector">Collector</option>
            <option value="Resident">Resident</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          {loading ? (
            <div className="py-20 flex justify-center"><FaCircleNotch className="animate-spin text-green-600 text-3xl" /></div>
          ) : (
            <table className="w-full text-left">
              <thead>
                <tr className="text-gray-400 text-[10px] font-black uppercase tracking-widest border-b bg-gray-50/30">
                  <th className="px-8 py-5">User Profile</th>
                  <th className="px-8 py-5">Contact</th>
                  <th className="px-8 py-5">System Role</th>
                  <th className="px-8 py-5">Account Status</th>
                  <th className="px-8 py-5 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-green-50/30 transition-colors">
                    <td className="px-8 py-5">
                      <div className="font-bold text-gray-800">{user.name}</div>
                      <div className="text-xs text-gray-400 font-medium">{user.email}</div>
                    </td>
                    <td className="px-8 py-5 text-sm text-gray-600 font-semibold">{user.phone || '—'}</td>
                    <td className="px-8 py-5">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter ${
                        user.role === 'Admin' ? 'bg-red-100 text-red-700' :
                        user.role === 'Collector' ? 'bg-amber-100 text-amber-700' :
                        'bg-green-100 text-green-700'
                      }`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full ${user.status === 'Active' ? 'bg-green-500 animate-pulse' : 'bg-gray-300'}`}></span>
                        <span className={`text-[10px] font-black uppercase tracking-widest ${user.status === 'Active' ? 'text-green-600' : 'text-gray-400'}`}>
                          {user.status}
                        </span>
                      </div>
                    </td>
                    <td className="px-8 py-5 text-center">
                      <div className="flex justify-center gap-3">
                        <button onClick={() => { setEditingUser(user); setShowModal(true); }} className="text-blue-600 p-2 hover:bg-blue-50 rounded-lg transition-all"><FaEdit /></button>
                        <button onClick={() => handleDeleteUser(user.id)} className="text-red-600 p-2 hover:bg-red-50 rounded-lg transition-all"><FaTrash /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* MODAL (Same as before but ensures status logic works) */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex justify-center items-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={resetForm} />
            <motion.div initial={{ scale: 0.95, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.95, opacity: 0, y: 20 }} className="bg-white rounded-[2rem] w-full max-w-lg shadow-2xl relative z-10 overflow-hidden">
              <div className="bg-green-600 py-8 px-10 text-white relative">
                <h2 className="text-2xl font-black">{editingUser ? "Update User" : "Register New User"}</h2>
                <p className="text-white text-xs font-bold uppercase tracking-widest mt-1">WasteTrack System Directory</p>
                <button type="button" onClick={resetForm} className="absolute right-8 top-8 text-white/50 hover:text-white transition-colors"><FaTimes size={20}/></button>
              </div>

              <form onSubmit={handleSaveUser} className="p-10 space-y-5">
                {formError && (
                  <div className="bg-red-50 text-red-600 p-4 rounded-xl text-xs font-bold uppercase tracking-wide border border-red-100">
                    {formError}
                  </div>
                )}

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest" >Full Name</label>
                  <input 
                    type="text"
                    className="w-full bg-gray-50 border border-gray-200 p-4 rounded-2xl font-bold focus:ring-2 focus:ring-green-500 outline-none transition-all" 
                    value={editingUser ? editingUser.name : newUser.name} 
                    onChange={(e) => editingUser ? setEditingUser({...editingUser, name: e.target.value}) : setNewUser({ ...newUser, name: e.target.value })} 
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Email</label>
                    <input 
                      type="email"
                      className="w-full bg-gray-50 border border-gray-200 p-4 rounded-2xl font-bold text-sm outline-none focus:ring-2 focus:ring-green-500" 
                      value={editingUser ? editingUser.email : newUser.email} 
                      onChange={(e) => editingUser ? setEditingUser({...editingUser, email: e.target.value}) : setNewUser({ ...newUser, email: e.target.value })} 
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Phone</label>
                    <input 
                      type="text"
                      className="w-full bg-gray-50 border border-gray-200 p-4 rounded-2xl font-bold text-sm outline-none focus:ring-2 focus:ring-green-500" 
                      value={editingUser ? editingUser.phone : newUser.phone} 
                      onChange={(e) => editingUser ? setEditingUser({...editingUser, phone: e.target.value}) : setNewUser({ ...newUser, phone: e.target.value })} 
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">System Role</label>
                    <select className="w-full bg-gray-50 border border-gray-200 p-4 rounded-2xl font-bold outline-none cursor-pointer focus:ring-2 focus:ring-green-500" value={editingUser ? editingUser.role : newUser.role} onChange={(e) => editingUser ? setEditingUser({...editingUser, role: e.target.value}) : setNewUser({ ...newUser, role: e.target.value })}>
                      <option value="Resident">Resident</option>
                      <option value="Collector">Collector</option>
                      <option value="Admin">Admin</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Status</label>
                    <select className="w-full bg-gray-50 border border-gray-200 p-4 rounded-2xl font-bold outline-none cursor-pointer focus:ring-2 focus:ring-green-500" value={editingUser ? editingUser.status : newUser.status} onChange={(e) => editingUser ? setEditingUser({...editingUser, status: e.target.value}) : setNewUser({ ...newUser, status: e.target.value })}>
                      <option value="Active">Active</option>
                      <option value="Inactive">Inactive</option>
                    </select>
                  </div>
                </div>

                {!editingUser && (
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Password</label>
                    <input type="password" placeholder="••••••••" className="w-full bg-gray-50 border border-gray-200 p-4 rounded-2xl font-bold outline-none focus:ring-2 focus:ring-green-500" value={newUser.password} onChange={(e) => setNewUser({ ...newUser, password: e.target.value })} />
                  </div>
                )}

                <div className="flex gap-4 pt-4">
                  <button type="button" onClick={resetForm} className="flex-1 px-4 py-4 rounded-2xl font-bold text-gray-400 hover:bg-gray-100 transition-all">Cancel</button>
                  <button type="submit" className="flex-[2] px-6 py-4 bg-green-600 text-white rounded-2xl font-bold hover:bg-green-700 shadow-lg transition-transform active:scale-95">
                    {editingUser ? "Save Changes" : "Create User"}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}