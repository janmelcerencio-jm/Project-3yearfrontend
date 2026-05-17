import React, { useState, useEffect } from "react";
// Added updateBarangayProfile to imports
import { 
  getBarangayProfile, 
  getOfficials, 
  createOfficial, 
  updateOfficial, 
  deleteOfficial,
  updateBarangayProfile 
} from "../services/api"; 
import { 
  FaEdit, FaTrash, FaPlus, FaUserTie, FaUsers, 
  FaMapMarkedAlt, FaPhoneAlt, FaEnvelope, FaHome, FaTimes, FaChartLine
} from "react-icons/fa";

const BarangayProfile = () => {
  const [barangayData, setBarangayData] = useState([]);
  const [officials, setOfficials] = useState([]);
  const [loading, setLoading] = useState(true);

  // --- OFFICIALS MODAL STATE ---
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingOfficial, setEditingOfficial] = useState(null);
  const [formData, setFormData] = useState({ role: "", name: "", contact: "", status: "Active" });

  // --- BARANGAY PROFILE MODAL STATE ---
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [profileFormData, setProfileFormData] = useState({
    name: "", contact_no: "", email: "", population: "", households: "", area: "", waste_coverage: ""
  });

  const loadData = async () => {
    try {
      setLoading(true);
      const [profileRes, officialsRes] = await Promise.all([
        getBarangayProfile(),
        getOfficials()
      ]);
      setBarangayData([profileRes.data]); 
      setOfficials(officialsRes.data);
    } catch (err) {
      console.error("Data load failed", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadData(); }, []);

  // --- HANDLERS FOR OFFICIALS ---
  const handleOpenModal = (official = null) => {
    if (official) {
      setEditingOfficial(official);
      setFormData({ role: official.role, name: official.name, contact: official.contact, status: official.status });
    } else {
      setEditingOfficial(null);
      setFormData({ role: "", name: "", contact: "", status: "Active" });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingOfficial) {
        await updateOfficial(editingOfficial.id, formData);
      } else {
        await createOfficial(formData);
      }
      setIsModalOpen(false);
      loadData();
    } catch (err) {
      alert("Error saving official");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to remove this official?")) {
      try {
        await deleteOfficial(id);
        setOfficials(officials.filter(of => of.id !== id));
      } catch (err) {
        alert("Delete failed");
      }
    }
  };

  // --- HANDLERS FOR BARANGAY INFORMATION ---
  const handleOpenProfileModal = () => {
    const b = barangayData[0];
    setProfileFormData({
      name: b.name,
      contact_no: b.contact_no,
      email: b.email,
      population: b.population,
      households: b.households,
      area: b.area || "142.5",
      waste_coverage: b.waste_coverage || "94%"
    });
    setIsProfileModalOpen(true);
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateBarangayProfile(profileFormData);
      setIsProfileModalOpen(false);
      loadData();
    } catch (err) {
      alert("Error updating Barangay information");
    }
  };

  if (loading) return <div className="p-8 text-emerald-600 font-bold">Connecting to WasteTrack...</div>;

  return (
    <div className="p-8 bg-gray-50/50 min-h-screen space-y-8 font-sans">
      
      {/* HEADER */}
      <div className="flex justify-between items-end border-b border-gray-200 pb-6">
        <div>
          <h1 className="text-3xl font-black text-gray-900 tracking-tight">Barangay Profile</h1>
          <p className="text-gray-500 font-medium tracking-tight">Administrative data and directory management</p>
        </div>
        <button 
          onClick={() => handleOpenModal()}
          className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-2xl font-bold transition-all shadow-lg shadow-emerald-100"
        >
           <FaPlus size={14}/> Add Official
        </button>
      </div>

      {/* SECTION 1: BARANGAY CORE DATA */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-emerald-700">
          <FaMapMarkedAlt />
          <h2 className="font-black uppercase tracking-widest text-sm">General Information</h2>
        </div>
        
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50/50 border-b border-gray-100">
              <tr>
                <th className="px-6 py-4 text-[11px] font-black uppercase text-gray-400">Barangay Name</th>
                <th className="px-6 py-4 text-[11px] font-black uppercase text-gray-400">Contact No.</th>
                <th className="px-6 py-4 text-[11px] font-black uppercase text-gray-400">Email Address</th>
                <th className="px-6 py-4 text-[11px] font-black uppercase text-gray-400 text-center">Population</th>
                <th className="px-6 py-4 text-[11px] font-black uppercase text-gray-400 text-center">Households</th>
                <th className="px-6 py-4 text-[11px] font-black uppercase text-gray-400 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {barangayData.map((b, i) => (
                <tr key={i} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-5 font-bold text-gray-800">{b.name}</td>
                  <td className="px-6 py-5 text-sm text-gray-600">
                    <span className="flex items-center gap-2"><FaPhoneAlt className="text-gray-300" size={12}/> {b.contact_no}</span>
                  </td>
                  <td className="px-6 py-5 text-sm text-gray-600 italic">
                    <span className="flex items-center gap-2"><FaEnvelope className="text-gray-300" size={12}/> {b.email}</span>
                  </td>
                  <td className="px-6 py-5 text-center">
                    <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-black">
                      <FaUsers className="inline mr-1" /> {b.population}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-center">
                    <span className="bg-purple-50 text-purple-700 px-3 py-1 rounded-full text-xs font-black">
                      <FaHome className="inline mr-1" /> {b.households}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <button 
                      onClick={handleOpenProfileModal}
                      className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"
                    >
                      <FaEdit />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* SECTION 2: OFFICIALS TABLE */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-emerald-700">
          <FaUserTie />
          <h2 className="font-black uppercase tracking-widest text-sm">Barangay Council & Staff</h2>
        </div>

        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50/50 border-b border-gray-100">
              <tr>
                <th className="px-6 py-4 text-[11px] font-black uppercase text-gray-400">Position / Role</th>
                <th className="px-6 py-4 text-[11px] font-black uppercase text-gray-400">Full Name</th>
                <th className="px-6 py-4 text-[11px] font-black uppercase text-gray-400">Contact Info</th>
                <th className="px-6 py-4 text-[11px] font-black uppercase text-gray-400">Status</th>
                <th className="px-6 py-4 text-[11px] font-black uppercase text-gray-400 text-right">Management</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {officials.map((of, i) => (
                <tr key={of.id || i} className="group hover:bg-emerald-50/30 transition-all">
                  <td className="px-6 py-4">
                    <span className={`text-[10px] font-black uppercase tracking-tighter px-2 py-1 rounded border ${
                      of.role.includes('Captain') ? 'bg-emerald-100 border-emerald-200 text-emerald-800' : 
                      of.role.includes('Kagawad') ? 'bg-gray-100 border-gray-200 text-gray-600' :
                      'bg-orange-50 border-orange-100 text-orange-700'
                    }`}>
                      {of.role}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-bold text-gray-800">{of.name}</td>
                  <td className="px-6 py-4 text-sm text-gray-500 font-medium">{of.contact}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-600">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                      {of.status || "Active"}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => handleOpenModal(of)} className="p-2 text-gray-400 hover:text-emerald-600 hover:bg-white rounded-lg transition-all shadow-sm border border-transparent hover:border-gray-100">
                        <FaEdit size={14} />
                      </button>
                      <button onClick={() => handleDelete(of.id)} className="p-2 text-gray-400 hover:text-red-600 hover:bg-white rounded-lg transition-all shadow-sm border border-transparent hover:border-gray-100">
                        <FaTrash size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* QUICK STATS FOOTER */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
        <div className="bg-emerald-600 p-6 rounded-3xl text-white shadow-xl shadow-emerald-100">
           <p className="text-[10px] font-black uppercase tracking-widest opacity-70">Total Council Seats</p>
           <h3 className="text-3xl font-black">{officials.length}</h3>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm relative group">
           <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Barangay Area</p>
           <h3 className="text-3xl font-black text-gray-800">{barangayData[0]?.area || "142.5"} <span className="text-sm opacity-50">ha</span></h3>
           <button onClick={handleOpenProfileModal} className="absolute top-4 right-4 text-emerald-600 opacity-0 group-hover:opacity-100 transition-opacity"><FaEdit size={12}/></button>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm relative group">
           <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Waste Collection Coverage</p>
           <h3 className="text-3xl font-black text-gray-800">{barangayData[0]?.waste_coverage || "94%"}</h3>
           <button onClick={handleOpenProfileModal} className="absolute top-4 right-4 text-emerald-600 opacity-0 group-hover:opacity-100 transition-opacity"><FaEdit size={12}/></button>
        </div>
      </div>

      {/* --- MODAL 1: OFFICIALS --- */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
              <h2 className="text-xl font-black text-gray-800">{editingOfficial ? 'Edit Official' : 'Add New Official'}</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600"><FaTimes /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {/* Official inputs (Role, Name, Contact) */}
              <div>
                <label className="block text-[10px] font-black uppercase text-gray-400 mb-1">Position</label>
                <input required className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none" value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})}/>
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase text-gray-400 mb-1">Full Name</label>
                <input required className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})}/>
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase text-gray-400 mb-1">Contact</label>
                <input required className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none" value={formData.contact} onChange={e => setFormData({...formData, contact: e.target.value})}/>
              </div>
              <button type="submit" className="w-full bg-emerald-600 text-white font-bold py-4 rounded-2xl shadow-lg hover:bg-emerald-700 transition-all">Save Official</button>
            </form>
          </div>
        </div>
      )}

      {/* --- MODAL 2: BARANGAY INFORMATION --- */}
      {isProfileModalOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
              <h2 className="text-xl font-black text-gray-800">Edit Barangay Information</h2>
              <button onClick={() => setIsProfileModalOpen(false)} className="text-gray-400 hover:text-gray-600"><FaTimes /></button>
            </div>
            <form onSubmit={handleProfileSubmit} className="p-6 grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <label className="block text-[10px] font-black uppercase text-gray-400 mb-1">Barangay Name</label>
                <input required className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none" value={profileFormData.name} onChange={e => setProfileFormData({...profileFormData, name: e.target.value})}/>
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase text-gray-400 mb-1">Contact No.</label>
                <input required className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none" value={profileFormData.contact_no} onChange={e => setProfileFormData({...profileFormData, contact_no: e.target.value})}/>
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase text-gray-400 mb-1">Email</label>
                <input required className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none" value={profileFormData.email} onChange={e => setProfileFormData({...profileFormData, email: e.target.value})}/>
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase text-gray-400 mb-1">Population</label>
                <input required className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none" value={profileFormData.population} onChange={e => setProfileFormData({...profileFormData, population: e.target.value})}/>
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase text-gray-400 mb-1">Households</label>
                <input required className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none" value={profileFormData.households} onChange={e => setProfileFormData({...profileFormData, households: e.target.value})}/>
              </div>
              {/* NEW FIELDS FOR AREA AND COVERAGE */}
              <div>
                <label className="block text-[10px] font-black uppercase text-gray-400 mb-1">Total Area (ha)</label>
                <input required className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none" value={profileFormData.area} onChange={e => setProfileFormData({...profileFormData, area: e.target.value})}/>
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase text-gray-400 mb-1">Waste Coverage (%)</label>
                <input required className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none" value={profileFormData.waste_coverage} onChange={e => setProfileFormData({...profileFormData, waste_coverage: e.target.value})}/>
              </div>
              <button type="submit" className="col-span-2 mt-2 bg-emerald-600 text-white font-bold py-4 rounded-2xl shadow-lg hover:bg-emerald-700 transition-all">Update Information</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default BarangayProfile;