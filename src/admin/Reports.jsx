import React, { useState, useEffect } from "react";
import { 
  FaDownload, FaEye, FaTrash, FaEdit, FaTimes, FaUser, FaTruck 
} from "react-icons/fa";
import { getMyReports, updateReportStatus } from "../services/api";
import Swal from "sweetalert2";

const Reports = () => {
  const [allReports, setAllReports] = useState([]);
  const [filteredReports, setFilteredReports] = useState([]);
  const [activeFilter, setActiveFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [selectedReport, setSelectedReport] = useState(null);
  const [showViewModal, setShowViewModal] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await getMyReports();
      const localDeletedIds = JSON.parse(localStorage.getItem("deletedReports") || "[]");
      const visibleReports = res.data.filter(report => !localDeletedIds.includes(report.id));
      
      setAllReports(visibleReports);
      setFilteredReports(visibleReports);
    } catch (error) {
      console.error("Fetch Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilter = (status) => {
    setActiveFilter(status);
    setFilteredReports(status === "All" ? allReports : allReports.filter(r => r.status?.toLowerCase() === status.toLowerCase()));
  };

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Remove from view?",
      text: "This hides the report locally but keeps it in the database.",
      icon: "info",
      showCancelButton: true,
      confirmButtonColor: "#ef4444", 
      confirmButtonText: "Yes, hide it"
    });

    if (result.isConfirmed) {
      const localDeletedIds = JSON.parse(localStorage.getItem("deletedReports") || "[]");
      localStorage.setItem("deletedReports", JSON.stringify([...localDeletedIds, id]));
      const updated = allReports.filter(r => r.id !== id);
      setAllReports(updated);
      setFilteredReports(activeFilter === "All" ? updated : updated.filter(r => r.status === activeFilter));
      Swal.fire("Hidden", "Report removed from view.", "success");
    }
  };

  const handleEditStatus = async (report) => {
    const { value: newStatus } = await Swal.fire({
      title: "Update Status",
      input: "select",
      inputOptions: {
        pending: "Pending",
        in_progress: "In Progress",
        resolved: "Resolved",
        rejected: "Rejected",
      },
      inputValue: report.status,
      showCancelButton: true,
    });

    if (newStatus) {
      try {
        await updateReportStatus(report.id, newStatus);
        fetchData();
        Swal.fire("Success", "Status updated.", "success");
      } catch (error) {
        Swal.fire("Error", "Update failed.", "error");
      }
    }
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'pending': return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'in_progress': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'resolved': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'rejected': return 'bg-rose-100 text-rose-700 border-rose-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="p-8 bg-[#f8fafc] min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">System Reports</h1>
          <p className="text-slate-500 font-medium italic italic">WasteTrack Complaint Management</p>
        </div>
        <div className="flex gap-2">
        
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-12">
        {["All", "pending", "in_progress", "resolved", "rejected"].map((filter) => (
          <div 
            key={filter}
            onClick={() => handleFilter(filter)}
            className={`cursor-pointer p-6 rounded-[2rem] border-2 transition-all ${
              activeFilter === filter ? 'bg-white border-emerald-500 shadow-xl scale-105' : 'bg-white/50 border-transparent shadow-sm hover:border-slate-200'
            }`}
          >
            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">{filter}</p>
            <h3 className="text-3xl font-black text-slate-800">
              {filter === "All" ? allReports.length : allReports.filter(r => r.status?.toLowerCase() === filter.toLowerCase()).length}
            </h3>
          </div>
        ))}
      </div>

      {/* Table Section */}
      <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50">
                <th className="px-8 py-5 text-[11px] font-black uppercase text-slate-400">Resident</th>
                <th className="px-8 py-5 text-[11px] font-black uppercase text-slate-400">Reported Collector</th>
                <th className="px-8 py-5 text-[11px] font-black uppercase text-slate-400">Issue Details</th>
                <th className="px-8 py-5 text-[11px] font-black uppercase text-slate-400 text-center">Status</th>
                <th className="px-8 py-5 text-[11px] font-black uppercase text-slate-400 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredReports.map((report) => (
                <tr key={report.id} className="hover:bg-slate-50/30 transition-all group">
                  <td className="px-8 py-6">
                    {/* Reporter: Prefers report.user, falls back to schedule resident name */}
                    <p className="font-bold text-slate-700 text-sm">{report.user?.name || report.schedule?.resident_name || 'Resident'}</p>
                    <span className="text-[10px] text-slate-300 font-black uppercase tracking-widest">#REP-{report.id}</span>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-2">
                        <FaTruck className="text-emerald-500" size={12}/>
                        <div>
                            {/* Collector: Pulled from the associated schedule */}
                            <p className="font-bold text-slate-800 text-sm">
                                {report.schedule?.collector_name || 'Unassigned'}
                            </p>
                            <p className="text-[9px] text-slate-400 font-bold uppercase tracking-tighter">
                                Schedule ID: {report.schedule_id}
                            </p>
                        </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <p className="font-bold text-slate-800 text-sm">{report.type}</p>
                    <span className="text-[10px] px-2 py-0.5 bg-slate-100 rounded text-slate-500 font-black uppercase">{report.category}</span>
                  </td>
                  <td className="px-8 py-6 text-center">
                    <span className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase border-b-2 ${getStatusColor(report.status)}`}>
                      {report.status}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => { setSelectedReport(report); setShowViewModal(true); }} className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl hover:bg-emerald-600 hover:text-white transition-all"><FaEye/></button>
                      <button onClick={() => handleEditStatus(report)} className="p-2.5 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-600 hover:text-white transition-all"><FaEdit/></button>
                      <button onClick={() => handleDelete(report.id)} className="p-2.5 bg-rose-50 text-rose-600 rounded-xl hover:bg-rose-600 hover:text-white transition-all"><FaTrash/></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail View Modal */}
      {showViewModal && selectedReport && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-900/40 backdrop-blur-md">
          <div className="bg-white rounded-[3rem] max-w-4xl w-full p-10 relative shadow-2xl overflow-hidden">
            <button onClick={() => setShowViewModal(false)} className="absolute top-8 right-8 text-slate-300 hover:text-slate-600"><FaTimes size={24}/></button>
            <div className="flex flex-col md:flex-row gap-10">
              {/* Image Column */}
              <div className="md:w-1/2">
                <div className="aspect-square rounded-[2rem] overflow-hidden border-4 border-slate-50 shadow-inner">
                  <img 
                    src={`http://localhost:8090/storage/${selectedReport.image_path}`} 
                    className="w-full h-full object-cover" 
                    alt="trash evidence" 
                    onError={(e) => { e.target.src = "https://via.placeholder.com/400?text=No+Image+Available" }}
                  />
                </div>
              </div>

              {/* Info Column */}
              <div className="md:w-1/2 flex flex-col justify-center">
                <h2 className="text-3xl font-black text-slate-900 mb-6">{selectedReport.type}</h2>
                
                <div className="space-y-4">
                    {/* Resident Info Card */}
                    <div className="p-4 bg-slate-50 rounded-2xl flex items-center gap-4 border border-slate-100">
                        <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-slate-400"><FaUser/></div>
                        <div>
                            <p className="text-[10px] font-black text-slate-400 uppercase">Resident (Reporter)</p>
                            <p className="font-bold text-slate-700">{selectedReport.user?.name || selectedReport.schedule?.resident_name}</p>
                        </div>
                    </div>

                    {/* Collector Info Card */}
                    <div className="p-4 bg-emerald-50 rounded-2xl flex items-center gap-4 border border-emerald-100">
                        <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-emerald-500"><FaTruck/></div>
                        <div>
                            <p className="text-[10px] font-black text-emerald-400 uppercase">Collector (Reported)</p>
                            <p className="font-bold text-slate-800">{selectedReport.schedule?.collector_name || 'Unassigned'}</p>
                        </div>
                    </div>
                </div>

                <div className="mt-6 bg-slate-50 p-6 rounded-3xl border border-slate-100">
                  <p className="text-[10px] font-black text-slate-400 uppercase mb-2">Description</p>
                  <p className="text-slate-600 text-sm leading-relaxed italic">"{selectedReport.description || "No description provided."}"</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Reports;