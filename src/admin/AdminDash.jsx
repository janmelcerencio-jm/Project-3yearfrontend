import React, { useState, useEffect, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/Card";
import { 
  Users, Trash2, FileText, Calendar, 
  Loader2, AlertCircle, RefreshCw, CheckCircle2,
  TrendingUp, MapPin, Clock, X, Home, Truck, Eye, ImageIcon
} from "lucide-react";
import { getDashboardStats, getCompletedSchedules } from "../services/api"; // Ensure you added getCompletedSchedules to api.js
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer
} from "recharts";

// Configuration: Adjust port to match your Laravel storage:link URL
const STORAGE_BASE = "http://localhost:8090/storage/";

const getStatusColor = (status) => {
  const COLORS = {
    "pending": "#f59e0b",
    "completed": "#10b981",
    "scheduled": "#6366f1",
  };
  return COLORS[status?.toLowerCase()] || "#94a3b8";
};

export default function AdminDash() {
  const [data, setData] = useState({
    stats: { total_users: 0, total_collections: 0, total_reports: 0, total_schedules: 0 },
    scheduleStatusData: [],
    reportStatusData: [],
  });
  
  const [completedList, setCompletedList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const [selectedSchedule, setSelectedSchedule] = useState(null);

  const fetchAllData = useCallback(async (isRefresh = false) => {
    try {
      if (isRefresh) setRefreshing(true);
      else setLoading(true);

      // Fetch both Stats and the specialized Completed list
      const [statsRes, completedRes] = await Promise.all([
        getDashboardStats(),
        getCompletedSchedules()
      ]);

      if (statsRes.data) setData(statsRes.data);
      if (completedRes.data?.success) setCompletedList(completedRes.data.data);
      
      setError(null);
    } catch (err) {
      setError("Failed to fetch dashboard data.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchAllData();
  }, [fetchAllData]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 gap-4">
        <Loader2 className="w-12 h-12 text-emerald-600 animate-spin" />
        <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Loading Analytics...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50/50 p-4 md:p-8 space-y-8 font-sans text-slate-900">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-4xl font-black tracking-tight text-slate-900">Admin Dashboard</h2>
          <p className="text-slate-500 font-medium">Monitoring all completed waste collection activities.</p>
        </div>
        
        <button 
          onClick={() => fetchAllData(true)} 
          disabled={refreshing}
          className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 rounded-2xl shadow-sm hover:text-emerald-600 transition-all active:scale-95 disabled:opacity-50"
        >
          <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
          <span className="text-sm font-bold uppercase tracking-wider">Sync Updates</span>
        </button>
      </div>

      {error && (
        <div className="bg-red-50 border-l-4 border-red-500 text-red-700 p-4 rounded-r-xl flex items-center gap-3">
          <AlertCircle className="w-5 h-5" />
          <p className="font-bold text-sm">{error}</p>
        </div>
      )}

      {/* STATS CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Users" val={data.stats?.total_users} icon={Users} color="text-blue-600" bg="bg-blue-100/50" />
        <StatCard title="Collections" val={data.stats?.total_collections} icon={Trash2} color="text-emerald-600" bg="bg-emerald-100/50" />
        <StatCard title="Incident Reports" val={data.stats?.total_reports} icon={FileText} color="text-rose-600" bg="bg-rose-100/50" />
        <StatCard title="Active Schedules" val={data.stats?.total_schedules} icon={Calendar} color="text-indigo-600" bg="bg-indigo-100/50" />
      </div>

      {/* MAIN CONTENT GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* COMPLETED LIST */}
        <div className="lg:col-span-2">
          <Card className="rounded-[2.5rem] border-none shadow-xl bg-white overflow-hidden">
            <CardHeader className="p-8 border-b border-slate-50">
              <CardTitle className="text-xl font-black flex items-center gap-2">
                <CheckCircle2 className="text-emerald-500" /> Completed Schedules List
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="max-h-[600px] overflow-y-auto divide-y divide-slate-50">
                {completedList.length > 0 ? (
                  completedList.map((col, i) => (
                    <div 
                      key={i} 
                      onClick={() => setSelectedSchedule(col)}
                      className="flex items-center justify-between p-6 hover:bg-slate-50/80 transition-all group cursor-pointer"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-600 group-hover:bg-emerald-500 group-hover:text-white transition-all">
                          {col.proof_photo ? <Eye size={20} /> : <CheckCircle2 size={20} />}
                        </div>
                        <div>
                          <p className="font-black text-slate-800">{col.resident_name}</p>
                          <span className="flex items-center gap-1 text-[10px] font-bold text-slate-400 uppercase">
                            <MapPin size={12} /> {col.route}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] font-black text-slate-400 uppercase block mb-1">Finished On</span>
                        <p className="text-xs font-bold text-slate-700">{col.collection_date}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="p-20 text-center text-slate-300 font-bold uppercase text-xs italic">
                    No completed records found.
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* DISTRIBUTION PIE */}
        <Card className="rounded-[2.5rem] border-none shadow-xl bg-white p-8 h-fit">
          <CardTitle className="text-xl font-black mb-6">System Health</CardTitle>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie 
                data={data.scheduleStatusData} 
                dataKey="value" 
                innerRadius={60} 
                outerRadius={80} 
                paddingAngle={5}
              >
                {data.scheduleStatusData.map((entry, index) => (
                  <Cell key={index} fill={getStatusColor(entry.name)} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-3 mt-6">
            {data.scheduleStatusData.map((item, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
                <div className="flex items-center gap-2 text-[10px] font-black uppercase text-slate-500">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: getStatusColor(item.name) }} />
                  {item.name}
                </div>
                <span className="text-sm font-black text-slate-800">{item.value}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* --- PROOF MODAL --- */}
      {selectedSchedule && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-[3rem] w-full max-w-2xl overflow-hidden shadow-2xl animate-in zoom-in-95">
            {/* Modal Image Header */}
            <div className="relative h-64 bg-slate-100 border-b">
              {selectedSchedule.proof_photo ? (
                <img 
                  src={`${STORAGE_BASE}${selectedSchedule.proof_photo}`} 
                  className="w-full h-full object-cover"
                  alt="Proof of Service"
                  onError={(e) => { e.target.src = "https://via.placeholder.com/600x400?text=Image+Not+Found"; }}
                />
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-slate-300">
                  <ImageIcon size={64} strokeWidth={1} />
                  <p className="font-bold text-xs uppercase mt-2">No Proof Image Attached</p>
                </div>
              )}
              <button 
                onClick={() => setSelectedSchedule(null)}
                className="absolute top-6 right-6 p-2 bg-white/80 rounded-full hover:bg-white transition-colors shadow-lg"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-10 space-y-6">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-2xl font-black text-slate-900">{selectedSchedule.resident_name}</h3>
                  <p className="text-emerald-600 font-bold text-xs uppercase tracking-widest mt-1">Status: Completed</p>
                </div>
                <div className="px-4 py-2 bg-slate-50 rounded-2xl border border-slate-100 text-right">
                  <p className="text-[9px] font-black text-slate-400 uppercase">Collection Date</p>
                  <p className="text-sm font-bold text-slate-700">{selectedSchedule.collection_date}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <InfoBox label="Route Name" val={selectedSchedule.route} icon={MapPin} color="text-indigo-500" />
                <InfoBox label="House Number" val={selectedSchedule.house_no} icon={Home} color="text-blue-500" />
                <InfoBox label="Assigned Collector" val={selectedSchedule.collector_name} icon={Truck} color="text-emerald-500" />
                <InfoBox label="Activity ID" val={`#LOG-${selectedSchedule.id}`} icon={FileText} color="text-slate-500" />
              </div>

              <button 
                onClick={() => setSelectedSchedule(null)}
                className="w-full py-4 bg-slate-900 text-white rounded-[1.5rem] font-black uppercase text-xs tracking-widest hover:bg-slate-800 transition-all shadow-xl"
              >
                Dismiss
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Sub-components
function StatCard({ title, val, icon: Icon, color, bg }) {
  return (
    <Card className="rounded-[2rem] border-none shadow-lg bg-white p-8 group hover:-translate-y-1 transition-all">
      <div className="flex justify-between items-start">
        <div className={`${bg} ${color} p-4 rounded-2xl group-hover:rotate-6 transition-transform`}>
          <Icon size={24} />
        </div>
        <div className="text-right">
          <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider">{title}</span>
          <h2 className="text-3xl font-black text-slate-800 tracking-tight">{val || 0}</h2>
        </div>
      </div>
    </Card>
  );
}

function InfoBox({ label, val, icon: Icon, color }) {
  return (
    <div className="p-4 bg-slate-50 rounded-2xl flex items-center gap-4 border border-slate-100">
      <div className={`bg-white p-2 rounded-xl shadow-sm ${color}`}><Icon size={18}/></div>
      <div>
        <p className="text-[9px] font-black text-slate-400 uppercase tracking-tight">{label}</p>
        <p className="text-sm font-bold text-slate-800">{val || 'N/A'}</p>
      </div>
    </div>
  );
}