import React, { useState, useEffect } from "react";
import { FaEdit, FaTrash, FaTimes } from "react-icons/fa";
import { getResidents, deleteResident, updateResidentAdmin } from "../services/api";

export default function UserInformation() {
  const [residents, setResidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [purokFilter, setPurokFilter] = useState("All");

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingResident, setEditingResident] = useState(null);
  const [updateLoading, setUpdateLoading] = useState(false);

  const uniquePuroks = ["Purok 1", "Purok 2", "Purok 3", "Purok 4", "Purok 5", "Purok 6", "Purok 7"];

  useEffect(() => {
    fetchResidents();
  }, [search, purokFilter]);

  const fetchResidents = async () => {
    setLoading(true);
    try {
      const response = await getResidents({ search, purok: purokFilter });
      // Logic to handle different Laravel response structures
      setResidents(Array.isArray(response.data) ? response.data : response.data.data || []);
    } catch (error) {
      console.error("Error fetching residents:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setUpdateLoading(true);
    try {
      // ✅ Payload keys must be snake_case to match Laravel $request->validate
      const payload = {
        nickname: editingResident.nickname,
        dob: editingResident.dob,
        gender: editingResident.gender,
        civil_status: editingResident.civilStatus, 
        purok: editingResident.purok,
        house_no: editingResident.houseNo 
      };

      const response = await updateResidentAdmin(editingResident.id, payload);
      
      // ✅ Get the updated resident from the response
      // Use the 'formatResident' structure returned by the backend
      const updatedResident = response.data.data || response.data;

      setResidents(prev => 
        prev.map(res => (res.id === editingResident.id ? updatedResident : res))
      );

      setIsEditModalOpen(false);
      alert("Resident updated successfully!");
    } catch (error) {
      console.error("Update Error:", error.response?.data);
      alert(error.response?.data?.error || "Update failed. Please check backend logs.");
    } finally {
      setUpdateLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to remove this resident record?")) {
      try {
        await deleteResident(id);
        fetchResidents();
      } catch (error) {
        alert("Delete failed.");
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-black text-slate-900 mb-8">Resident Directory</h1>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <input 
            type="text" 
            placeholder="Search name or nickname..." 
            className="flex-1 p-3 rounded-xl border border-slate-200 outline-none focus:border-emerald-500 shadow-sm"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select 
            className="p-3 rounded-xl border border-slate-200 font-bold text-slate-600 bg-white shadow-sm"
            value={purokFilter}
            onChange={(e) => setPurokFilter(e.target.value)}
          >
            <option value="All">All Puroks</option>
            {uniquePuroks.map(p => <option key={p} value={p}>{p}</option>)}
          </select>
        </div>

        {/* Table */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-slate-900 text-white text-[10px] uppercase font-black tracking-widest">
                <tr>
                  <th className="p-5">Name</th>
                  <th className="p-5">Nickname</th>
                  <th className="p-5">Birthday</th>
                  <th className="p-5">Gender</th>
                  <th className="p-5">Civil Status</th>
                  <th className="p-5">Purok</th>
                  <th className="p-5">House No.</th>
                  <th className="p-5 text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loading ? (
                  <tr><td colSpan="8" className="p-10 text-center text-slate-400 font-bold">Loading residents...</td></tr>
                ) : residents.length === 0 ? (
                  <tr><td colSpan="8" className="p-10 text-center text-slate-400 font-bold">No residents found.</td></tr>
                ) : (
                  residents.map((res) => (
                    <tr key={res.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="p-5 font-bold text-slate-800">{res.fullName}</td>
                      <td className="p-5 text-slate-500 italic">{res.nickname || "—"}</td>
                      <td className="p-5 text-slate-500">{res.dob || "—"}</td>
                      <td className="p-5 text-slate-600 font-medium">{res.gender || "—"}</td>
                      <td className="p-5 text-slate-600">{res.civilStatus || "—"}</td>
                      <td className="p-5">
                        <span className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-xs font-black">
                          {res.purok || "—"}
                        </span>
                      </td>
                      <td className="p-5 text-slate-500 font-mono">{res.houseNo || "—"}</td>
                      <td className="p-5 flex justify-center gap-2">
                        <button 
                          onClick={() => { setEditingResident(res); setIsEditModalOpen(true); }} 
                          className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg transition-all"
                        >
                          <FaEdit size={18} />
                        </button>
                        <button 
                          onClick={() => handleDelete(res.id)} 
                          className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-all"
                        >
                          <FaTrash size={18} />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Edit Modal */}
      {isEditModalOpen && editingResident && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200">
            <div className="bg-emerald-600 p-6 text-white flex justify-between items-center">
              <div>
                <h2 className="font-black text-xl leading-tight">Edit Resident</h2>
                <p className="text-emerald-100 text-xs font-bold uppercase tracking-wider">{editingResident.fullName}</p>
              </div>
              <button 
                onClick={() => setIsEditModalOpen(false)}
                className="p-2 hover:bg-emerald-700 rounded-full transition-all"
              >
                <FaTimes />
              </button>
            </div>
            
            <form onSubmit={handleUpdate} className="p-6 grid grid-cols-2 gap-4">
              <div className="col-span-1">
                <label className="text-[10px] font-black uppercase text-slate-400 ml-1">Nickname</label>
                <input 
                  type="text" 
                  className="w-full p-3 bg-slate-50 rounded-xl border border-slate-200 mt-1 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-50" 
                  value={editingResident.nickname || ""} 
                  onChange={e => setEditingResident({...editingResident, nickname: e.target.value})} 
                />
              </div>
              <div className="col-span-1">
                <label className="text-[10px] font-black uppercase text-slate-400 ml-1">Birthday</label>
                <input 
                  type="date" 
                  className="w-full p-3 bg-slate-50 rounded-xl border border-slate-200 mt-1 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-50" 
                  value={editingResident.dob || ""} 
                  onChange={e => setEditingResident({...editingResident, dob: e.target.value})} 
                />
              </div>
              <div className="col-span-1">
                <label className="text-[10px] font-black uppercase text-slate-400 ml-1">Gender</label>
                <select 
                  className="w-full p-3 bg-slate-50 rounded-xl border border-slate-200 mt-1 outline-none focus:border-emerald-500" 
                  value={editingResident.gender || ""} 
                  onChange={e => setEditingResident({...editingResident, gender: e.target.value})}
                >
                  <option value="">Select</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              </div>
              <div className="col-span-1">
                <label className="text-[10px] font-black uppercase text-slate-400 ml-1">Civil Status</label>
                <select 
                  className="w-full p-3 bg-slate-50 rounded-xl border border-slate-200 mt-1 outline-none focus:border-emerald-500" 
                  value={editingResident.civilStatus || ""} 
                  onChange={e => setEditingResident({...editingResident, civilStatus: e.target.value})}
                >
                  <option value="">Select</option>
                  <option value="Single">Single</option>
                  <option value="Married">Married</option>
                  <option value="Widowed">Widowed</option>
                  <option value="Separated">Separated</option>
                </select>
              </div>
              <div className="col-span-1">
                <label className="text-[10px] font-black uppercase text-slate-400 ml-1">Purok</label>
                <select 
                  className="w-full p-3 bg-slate-50 rounded-xl border border-slate-200 mt-1 outline-none focus:border-emerald-500" 
                  value={editingResident.purok || ""} 
                  onChange={e => setEditingResident({...editingResident, purok: e.target.value})}
                >
                  <option value="">Select Purok</option>
                  {uniquePuroks.map(p => <option key={p} value={p}>{p}</option>)}
                </select>
              </div>
              <div className="col-span-1">
                <label className="text-[10px] font-black uppercase text-slate-400 ml-1">House No.</label>
                <input 
                  type="text" 
                  className="w-full p-3 bg-slate-50 rounded-xl border border-slate-200 mt-1 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-50" 
                  value={editingResident.houseNo || ""} 
                  onChange={e => setEditingResident({...editingResident, houseNo: e.target.value})} 
                />
              </div>
              <button 
                type="submit"
                disabled={updateLoading} 
                className="col-span-2 mt-4 p-4 bg-slate-900 text-white rounded-2xl font-black uppercase tracking-widest hover:bg-emerald-600 disabled:bg-slate-300 transition-all shadow-lg"
              >
                {updateLoading ? "Processing..." : "Save Changes"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}