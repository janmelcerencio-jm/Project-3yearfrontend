import React, { useState, useEffect } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import { 
  getSchedulesByDate, 
  createSchedule, 
  updateSchedule, 
  deleteSchedule,
  getUsersByRole
} from "../services/api"; 
import { 
  CalendarPlus, X, Clock, Info, CheckCircle2, 
  AlertCircle, Edit3, Trash2 
} from "lucide-react";

/** ------------------------------------------------------------------
 * SUB-COMPONENTS
 * ------------------------------------------------------------------ */
const LegendItem = ({ dotColor, label, description }) => (
  <div className="flex items-start gap-3">
    <span className={`w-3 h-3 ${dotColor} rounded-full mt-1 shrink-0`}></span>
    <div>
      <p className="text-sm font-bold text-gray-800 leading-none">{label}</p>
      <p className="text-[11px] text-gray-400 mt-0.5">{description}</p>
    </div>
  </div>
);

const StatusBadge = ({ status }) => {
  const styles = {
    Scheduled: "bg-green-100 text-green-700 border-green-200",
    Pending: "bg-orange-100 text-orange-700 border-orange-200",
    Completed: "bg-blue-100 text-blue-700 border-blue-200",
  };
  
  const Icons = {
    Scheduled: <Clock size={12} />,
    Pending: <AlertCircle size={12} />,
    Completed: <CheckCircle2 size={12} />,
  };

  return (
    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter border flex items-center gap-1.5 w-fit ml-auto ${styles[status] || styles.Scheduled}`}>
      {Icons[status] || Icons.Scheduled}
      {status}
    </span>
  );
};

/** ------------------------------------------------------------------
 * MAIN COMPONENT
 * ------------------------------------------------------------------ */
export default function CollectionSchedule() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [modalOpen, setModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [schedules, setSchedules] = useState([]);
  const [isEditing, setIsEditing] = useState(false);

  const [residentsList, setResidentsList] = useState([]);
  const [collectorsList, setCollectorsList] = useState([]);

  // Form state
  const initialFormState = {
    id: "",
    route: "Purok 1",
    residentId: "",
    collectorId: "",
    houseNo: "",
    date: new Date().toISOString().split('T')[0],
    status: "Scheduled",
  };
  const [form, setForm] = useState(initialFormState);

  /** ------------------ FETCH USERS ------------------ */
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const [resResidents, resCollectors] = await Promise.all([
          getUsersByRole("Resident"),
          getUsersByRole("Collector")
        ]);
        setResidentsList(resResidents.data);
        setCollectorsList(resCollectors.data);
      } catch (error) {
        console.error("Error fetching users:", error);
      }
    };
    fetchUsers();
  }, []);

  /** ------------------ FETCH SCHEDULES ------------------ */
  const fetchSchedules = async () => {
    setLoading(true);
    try {
      const formattedDate = selectedDate.toISOString().split('T')[0];
      const response = await getSchedulesByDate(formattedDate);
      setSchedules(response.data);
    } catch (error) {
      console.error("Error fetching schedules:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSchedules();
  }, [selectedDate]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
  };

  /** ------------------ MODAL HANDLERS ------------------ */
  const handleAddClick = () => {
    setIsEditing(false);
    setForm({ ...initialFormState, date: selectedDate.toISOString().split('T')[0] });
    setModalOpen(true);
  };

  const handleEditClick = (item) => {
    // UPDATED: Finding IDs to ensure form dropdowns select the correct User
    const resident = residentsList.find(r => r.name === item.resident_name);
    const collector = collectorsList.find(c => c.name === item.collector_name);

    setIsEditing(true);
    setForm({
      id: item.id || "",
      route: item.route || "Purok 1",
      residentId: resident?.id || "",
      collectorId: collector?.id || "",
      houseNo: item.house_no || "",
      date: item.collection_date || item.date || new Date().toISOString().split('T')[0],
      status: item.status || "Scheduled",
    });
    setModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to remove this schedule?")) {
      try {
        await deleteSchedule(id);
        fetchSchedules();
      } catch (error) {
        alert("Failed to delete schedule.");
      }
    }
  };

  /** ------------------ FORM SUBMIT ------------------ */
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const resident = residentsList.find(r => r.id === parseInt(form.residentId));
      const collector = collectorsList.find(c => c.id === parseInt(form.collectorId));

      // UPDATED PAYLOAD: 
      // We now explicitly send resident_id and collector_id.
      // The Laravel Observer needs these IDs to find the User model.
      const payload = {
        resident_id: resident?.id || null,
        collector_id: collector?.id || null,
        route: form.route,
        resident_name: resident?.name || "", 
        collector_name: collector?.name || "",
        house_no: form.houseNo,
        collection_date: form.date,
        status: form.status,
      };

      if (isEditing) {
        await updateSchedule(form.id, payload);
      } else {
        await createSchedule(payload);
      }

      fetchSchedules(); 
      setModalOpen(false);
    } catch (error) {
      alert("Error: " + (error.response?.data?.message || "Could not save schedule"));
    }
  };

  return (
    <div className="p-8 bg-gray-50/50 min-h-screen space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Collection Schedule</h2>
          <p className="text-gray-500">Smart Waste Management for Barangay La Union.</p>
        </div>
        <button
          onClick={handleAddClick}
          className="flex items-center gap-2 bg-green-600 text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-green-700 transition-all shadow-lg"
        >
          <CalendarPlus size={20} />
          Create New Schedule
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Calendar & Legend */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
            <Calendar onChange={setSelectedDate} value={selectedDate} className="custom-calendar w-full border-none" />
            <div className="mt-8 pt-6 border-t border-gray-100">
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                <span className="p-1 bg-gray-50 rounded-lg"><Info size={14} /></span> Status Legend
              </h4>
              <div className="grid grid-cols-1 gap-3">
                <LegendItem dotColor="bg-green-500" label="Scheduled" description="Route confirmed" />
                <LegendItem dotColor="bg-orange-500" label="Pending" description="Awaiting personnel" />
                <LegendItem dotColor="bg-blue-500" label="Completed" description="Trash collected" />
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Agenda Table */}
        <div className="lg:col-span-8">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-50 font-bold text-lg text-gray-900">
              Agenda for {selectedDate.toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-gray-50/50 text-gray-400 text-[10px] font-bold uppercase tracking-widest border-b border-gray-100">
                  <tr>
                    <th className="px-6 py-4">Purok & House</th>
                    <th className="px-6 py-4">Resident</th>
                    <th className="px-6 py-4">Collector</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {loading ? (
                    <tr><td colSpan="4" className="py-20 text-center text-gray-400 font-medium">Updating agenda...</td></tr>
                  ) : schedules.length > 0 ? (
                    schedules.map(s => (
                      <tr key={s.id} className="group hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="font-bold text-gray-900">{s.route}</div>
                          <div className="text-xs text-gray-500 font-medium">House #{s.house_no}</div>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-700 font-bold">{s.resident_name}</td>
                        <td className="px-6 py-4 text-sm text-gray-400 italic font-medium">{s.collector_name}</td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <StatusBadge status={s.status} />
                            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                              <button onClick={() => handleEditClick(s)} className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-all">
                                <Edit3 size={16} />
                              </button>
                              <button onClick={() => handleDelete(s.id)} className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all">
                                <Trash2 size={16} />
                              </button>
                            </div>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr><td colSpan="4" className="py-20 text-center text-gray-400 font-medium">No schedules found for this date.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Add/Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
          <div className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm" onClick={() => setModalOpen(false)} />
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg p-8 relative animate-in fade-in zoom-in duration-200">
            <button className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 transition-colors" onClick={() => setModalOpen(false)}>
              <X size={24} />
            </button>
            <h3 className="text-2xl font-black text-gray-900 mb-6">{isEditing ? "Edit Schedule" : "New Schedule"}</h3>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="max-h-[60vh] overflow-y-auto pr-2 space-y-4 scrollbar-thin scrollbar-thumb-gray-200 scrollbar-track-transparent">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Route</label>
                    <select name="route" value={form.route} onChange={handleInputChange} className="w-full border border-gray-200 rounded-xl px-4 py-3 bg-gray-50 font-bold outline-none focus:ring-2 focus:ring-green-600">
                      {[1,2,3,4,5,6,7].map(num => <option key={num} value={`Purok ${num}`}>Purok {num}</option>)}
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">House #</label>
                    <input name="houseNo" value={form.houseNo} onChange={handleInputChange} required className="w-full border border-gray-200 rounded-xl px-4 py-3 bg-gray-50 font-bold outline-none focus:ring-2 focus:ring-green-600" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Resident</label>
                    <select name="residentId" value={form.residentId} onChange={handleInputChange} required className="w-full border border-gray-200 rounded-xl px-4 py-3 bg-gray-50 font-bold outline-none focus:ring-2 focus:ring-green-600">
                      <option value="">Select Resident</option>
                      {residentsList.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Collector</label>
                    <select name="collectorId" value={form.collectorId} onChange={handleInputChange} required className="w-full border border-gray-200 rounded-xl px-4 py-3 bg-gray-50 font-bold outline-none focus:ring-2 focus:ring-green-600">
                      <option value="">Select Collector</option>
                      {collectorsList.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Date</label>
                    <input type="date" name="date" value={form.date} onChange={handleInputChange} required className="w-full border border-gray-200 rounded-xl px-4 py-3 bg-gray-50 font-bold outline-none focus:ring-2 focus:ring-green-600" />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Status</label>
                    <select name="status" value={form.status} onChange={handleInputChange} className="w-full border border-gray-200 rounded-xl px-4 py-3 bg-gray-50 font-bold outline-none focus:ring-2 focus:ring-green-600">
                      <option value="Scheduled">Scheduled</option>
                      <option value="Pending">Pending</option>
                      <option value="Completed">Completed</option>
                    </select>
                  </div>
                </div>
              </div>

              <button type="submit" className="w-full bg-green-600 text-white py-4 rounded-2xl font-bold shadow-lg shadow-green-100 hover:bg-green-700 transition-all">
                {isEditing ? "Update Schedule" : "Save Schedule"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}