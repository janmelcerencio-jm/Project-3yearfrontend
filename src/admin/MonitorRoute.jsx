import React, { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, Tooltip } from "react-leaflet";
import L from "leaflet";
import { getCollectors, updateCollectorProfile } from "../services/api";
import { FaTruck, FaEdit, FaUserEdit, FaPhone, FaCar, FaInfoCircle } from "react-icons/fa";
import "leaflet/dist/leaflet.css";

const simpleBlueIcon = new L.Icon({
    iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
    shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
});

export default function MonitorRoute() {
    const [collectors, setCollectors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editingCollector, setEditingCollector] = useState(null);

    const fetchData = async () => {
        try {
            const res = await getCollectors();
            setCollectors(res.data);
            setLoading(false);
        } catch (error) {
            console.error("Failed to fetch collectors", error);
        }
    };

    useEffect(() => {
        fetchData();
        const interval = setInterval(fetchData, 10000); 
        return () => clearInterval(interval);
    }, []);

    const handleUpdate = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        formData.append('_method', 'PUT'); 

        try {
            await updateCollectorProfile(editingCollector.user_id, formData);
            setEditingCollector(null);
            fetchData();
        } catch (error) {
            alert("Update failed.");
        }
    };

    if (loading) return <div className="p-10 text-center font-bold text-slate-400">CONNECTING...</div>;

    return (
        <div className="p-8 bg-gray-50 min-h-screen space-y-8 font-sans">
            <header className="flex justify-between items-center">
                <h1 className="text-3xl font-black text-slate-900 flex items-center gap-3">
                    <FaTruck className="text-blue-600" /> TRUCK COLLECTOR MONITOR
                </h1>
            </header>

            {/* 1. MAP MARKER POPUPS: Contain ALL data (including photo) */}
            <div className="bg-white p-1 rounded-3xl shadow-xl border border-slate-200 h-[500px] overflow-hidden">
                <MapContainer center={[9.7500, 124.3333]} zoom={14} className="h-full w-full">
                    <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                    {collectors.map((c) => (
                        c.latitude && (
                            <Marker key={c.id} position={[c.latitude, c.longitude]} icon={simpleBlueIcon}>
                                <Popup>
                                    <div className="p-2 w-48 font-sans">
                                        <div className="flex flex-col items-center text-center gap-2 mb-3">
                                            {c.profile_photo ? (
                                                <img 
                                                    src={`http://localhost:8090/storage/${c.profile_photo}`} 
                                                    className="w-16 h-16 rounded-full object-cover border-2 border-blue-500 shadow-sm"
                                                    alt="Collector"
                                                />
                                            ) : (
                                                <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 text-xl font-black">
                                                    {c.name.charAt(0)}
                                                </div>
                                            )}
                                            <div>
                                                <h3 className="font-black text-slate-800 text-sm uppercase leading-tight">{c.name}</h3>
                                                <span className={`text-[9px] font-black px-2 py-0.5 rounded-full uppercase ${c.status === 'active' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                                                    {c.status}
                                                </span>
                                            </div>
                                        </div>
                                        
                                        <div className="space-y-1.5 border-t border-slate-100 pt-2">
                                            <div className="flex items-center gap-2 text-[10px] text-slate-600 font-bold">
                                                <FaCar className="text-blue-500" /> {c.vehicle_number}
                                            </div>
                                            <div className="flex items-center gap-2 text-[10px] text-slate-600 font-bold">
                                                <FaPhone className="text-blue-500" /> {c.phone || 'N/A'}
                                            </div>
                                        </div>
                                    </div>
                                </Popup>
                            </Marker>
                        )
                    ))}
                </MapContainer>
            </div>

            {/* 2. TABLE: Text-only data */}
            <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-slate-50 border-b border-slate-100">
                        <tr className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                            <th className="px-8 py-5">Collector</th>
                            <th className="px-8 py-5">Vehicle No.</th>
                            <th className="px-8 py-5">Phone</th>
                            <th className="px-8 py-5">Status</th>
                            <th className="px-8 py-5 text-center">Manage</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                        {collectors.map((c) => (
                            <tr key={c.id} className="hover:bg-blue-50/30 transition-colors">
                                <td className="px-8 py-5 font-bold text-slate-700">{c.name}</td>
                                <td className="px-8 py-5 text-slate-500 font-mono text-sm uppercase">{c.vehicle_number}</td>
                                <td className="px-8 py-5 text-slate-500 text-sm">{c.phone || 'N/A'}</td>
                                <td className="px-8 py-5">
                                    <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase ${c.status === 'active' ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-500'}`}>
                                        {c.status}
                                    </span>
                                </td>
                                <td className="px-8 py-5 text-center">
                                    <button onClick={() => setEditingCollector(c)} className="text-blue-600 p-2 bg-blue-50 rounded-xl hover:bg-blue-600 hover:text-white transition-all">
                                        <FaEdit size={16} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* 3. EDIT MODAL: No profile picture update */}
            {editingCollector && (
                <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-md flex items-center justify-center z-[9999] p-4">
                    <form onSubmit={handleUpdate} className="bg-white p-8 rounded-[2rem] shadow-2xl w-full max-w-sm border border-white">
                        <div className="flex items-center gap-4 mb-8">
                            <div className="p-4 bg-blue-600 rounded-2xl text-white">
                                <FaUserEdit size={24} />
                            </div>
                            <h2 className="text-xl font-black text-slate-800 leading-none">Edit Collector</h2>
                        </div>

                        <div className="space-y-6">
                            <div className="border-b border-slate-100 pb-2">
                                <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1 block">Full Name</label>
                                <input name="name" defaultValue={editingCollector.name} className="w-full py-1 outline-none font-bold text-slate-700 text-lg" required />
                            </div>

                            <div className="border-b border-slate-100 pb-2">
                                <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1 block">Vehicle Plate</label>
                                <input name="vehicle_number" defaultValue={editingCollector.vehicle_number} className="w-full py-1 outline-none font-bold text-slate-700 text-lg uppercase" />
                            </div>

                            <div className="border-b border-slate-100 pb-2">
                                <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1 block">Phone</label>
                                <input name="phone" defaultValue={editingCollector.phone} className="w-full py-1 outline-none font-bold text-slate-700 text-lg" />
                            </div>

                            <div className="border-b border-slate-100 pb-2">
                                <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1 block">Service Status</label>
                                <select name="status" defaultValue={editingCollector.status} className="w-full py-1 outline-none font-bold text-slate-700 bg-transparent uppercase text-sm">
                                    <option value="active">Active</option>
                                    <option value="inactive">Inactive</option>
                                </select>
                            </div>
                        </div>

                        <div className="flex gap-3 mt-10">
                            <button type="button" onClick={() => setEditingCollector(null)} className="flex-1 py-4 bg-slate-50 rounded-2xl font-black text-slate-400 text-[10px] uppercase tracking-widest">Cancel</button>
                            <button type="submit" className="flex-1 py-4 bg-slate-900 rounded-2xl font-black text-white text-[10px] uppercase tracking-widest">Update</button>
                        </div>
                    </form>
                </div>
            )}
        </div>
    );
}