import React, { useState, useEffect, useMemo } from "react";
import Echo from "laravel-echo";
import Pusher from "pusher-js";
import { Card } from "../ui/Card";
import {
  getNotifications,
  markAsRead,
  markAllRead,
  clearLogs,
  deleteNotification
} from "../services/api";
import {
  Bell,
  AlertCircle,
  CheckCircle,
  Check,
  Trash2,
  MoreVertical,
  MapPin,
  Clock,
  Circle,
  Inbox,
  Loader2,
  Wifi,
  WifiOff
} from "lucide-react";

window.Pusher = Pusher;

export default function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [connectionStatus, setConnectionStatus] = useState("connecting");

  const currentUser = JSON.parse(localStorage.getItem('user')); 

  const isWithin24Hours = (timestamp) => {
    if (!timestamp) return false;
    const notificationDate = new Date(timestamp).getTime();
    const twentyFourHoursAgo = Date.now() - 24 * 60 * 60 * 1000;
    return notificationDate > twentyFourHoursAgo;
  };

  /**
   * REAL-TIME LISTENER WITH DEBUGGING
   */
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!currentUser?.id || !token) {
      console.error("DEBUG: Missing User ID or Token. Echo will not initialize.");
      setConnectionStatus("error");
      return;
    }

    console.log(`DEBUG: Initializing Echo for User: ${currentUser.id}`);

    const echo = new Echo({
      broadcaster: "reverb",
      key: import.meta.env.VITE_REVERB_APP_KEY,
      wsHost: import.meta.env.VITE_REVERB_HOST,
      wsPort: import.meta.env.VITE_REVERB_PORT,
      wssPort: import.meta.env.VITE_REVERB_PORT,
      forceTLS: (import.meta.env.VITE_REVERB_SCHEME ?? "https") === "https",
      enabledTransports: ["ws", "wss"],
      authEndpoint: `${import.meta.env.VITE_APP_API_URL}/broadcasting/auth`,
      auth: {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: 'application/json',
        },
      },
    });

    // CONNECTION MONITORING
    echo.connector.pusher.connection.bind('connected', () => {
      console.log("DEBUG: successfully connected to Reverb!");
      setConnectionStatus("connected");
    });

    echo.connector.pusher.connection.bind('disconnected', () => {
      console.warn("DEBUG: Disconnected from Reverb.");
      setConnectionStatus("disconnected");
    });

    echo.connector.pusher.connection.bind('error', (err) => {
      console.error("DEBUG: Connection Error:", err);
      setConnectionStatus("error");
    });

    const channelName = `App.Models.User.${currentUser.id}`;
    
    const channel = echo.private(channelName)
      .subscribed(() => {
        console.log(`DEBUG: Subscribed to private channel: ${channelName}`);
      })
      .listen(".NotificationSent", (e) => {
        console.log("DEBUG: Event Received (.NotificationSent):", e);
        
        setNotifications((prev) => {
          if (prev.some(n => n.id === e.notification.id)) {
            console.log("DEBUG: Duplicate notification ignored.");
            return prev;
          }
          return [e.notification, ...prev].filter(n => isWithin24Hours(n.created_at));
        });
      });

    return () => {
      console.log("DEBUG: Cleaning up Echo...");
      echo.leave(channelName);
      echo.disconnect();
    };
  }, [currentUser?.id]);

  /**
   * INITIAL FETCH
   */
  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        setLoading(true);
        const response = await getNotifications();
        setNotifications(response.data.filter(n => isWithin24Hours(n.created_at)));
      } catch (error) {
        console.error("DEBUG: API Fetch Error:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchNotifications();
  }, []);

  // Action Handlers (Optimistic Updates)
  const handleMarkAllRead = async () => {
    const original = [...notifications];
    setNotifications(prev => prev.map(n => ({ ...n, status: 'read' })));
    try {
      await markAllRead();
    } catch (err) {
      console.error("DEBUG: Mark all read failed", err);
      setNotifications(original);
    }
  };

  const handleRead = async (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, status: 'read' } : n));
    try {
      await markAsRead(id);
    } catch (err) { console.error("DEBUG: Mark read failed", err); }
  };

  const handleDelete = async (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
    try {
      await deleteNotification(id);
    } catch (err) { console.error("DEBUG: Delete failed", err); }
  };

  const stats = useMemo(() => ({
    total: notifications.length,
    unread: notifications.filter(n => n.status === 'new').length,
    today: notifications.filter(n => n.created_at?.startsWith(new Date().toISOString().split('T')[0])).length
  }), [notifications]);

  return (
    <div className="p-8 bg-gray-50/50 min-h-screen space-y-8 font-sans">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h2 className="text-3xl font-black text-gray-900 tracking-tight flex items-center gap-3">
              <Inbox className="text-green-600 w-8 h-8" /> Activity Center
            </h2>
            {/* CONNECTION STATUS BADGE */}
            <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-tighter ${
              connectionStatus === 'connected' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
            }`}>
              {connectionStatus === 'connected' ? <Wifi size={10} /> : <WifiOff size={10} />}
              {connectionStatus}
            </div>
          </div>
          <p className="text-gray-500 font-medium">Real-time system logs (24h Window)</p>
        </div>

        <div className="flex gap-3">
          <button onClick={handleMarkAllRead} className="px-5 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-bold text-gray-700 hover:bg-gray-50 shadow-sm transition-all active:scale-95">
            Mark All Read
          </button>
          <button onClick={() => setNotifications([])} className="px-5 py-2.5 bg-white border border-red-100 rounded-xl text-red-600 text-sm font-bold hover:bg-red-50 shadow-sm transition-all active:scale-95">
            Clear Logs
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <MiniStat label="Total" value={stats.total} icon={<Bell />} color="text-gray-400" bg="bg-gray-100" />
       
       
        <MiniStat label="Today" value={stats.today} icon={<CheckCircle />} color="text-green-600" bg="bg-green-50" />
      </div>

      <Card className="border-none shadow-sm overflow-hidden rounded-3xl">
        <div className="divide-y divide-gray-50">
          {loading ? (
            <div className="p-20 text-center flex flex-col items-center">
              <Loader2 size={40} className="animate-spin text-green-600 mb-4" />
              <p className="text-gray-400 font-bold">Connecting to Reverb...</p>
            </div>
          ) : notifications.length > 0 ? (
            notifications.map((n) => (
              <NotificationItem key={n.id} n={n} onRead={() => handleRead(n.id)} onDelete={() => handleDelete(n.id)} />
            ))
          ) : (
            <div className="p-20 text-center text-gray-400">No recent activity.</div>
          )}
        </div>
      </Card>
    </div>
  );
}

// ... Sub-components (MiniStat, NotificationItem) remain the same as before

// ... MiniStat, FilterTab, and NotificationItem components stay the same
// --- SUB-COMPONENTS (MiniStat, FilterTab, NotificationItem logic remains unchanged) ---
function MiniStat({ label, value, icon, color, bg }) {
  return (
    <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-4">
      <div className={`${bg} ${color} p-3 rounded-2xl`}>{React.cloneElement(icon, { size: 20 })}</div>
      <div>
        <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 leading-none mb-1">{label}</p>
        <h3 className="text-xl font-black text-gray-800">{value}</h3>
      </div>
    </div>
  );
}

function FilterTab({ label, count, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`px-6 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
        active ? "bg-white text-green-700 shadow-sm" : "text-gray-500 hover:text-gray-700"
      }`}
    >
      {label} <span className="ml-1 opacity-50">({count})</span>
    </button>
  );
}

function NotificationItem({ n, onRead, onDelete }) {
  const iconConfig = {
    success: { bg: "bg-green-50", text: "text-green-600", icon: <CheckCircle /> },
    alert: { bg: "bg-orange-50", text: "text-orange-600", icon: <AlertCircle /> },
    info: { bg: "bg-blue-50", text: "text-blue-600", icon: <Bell /> },
  };

  const config = iconConfig[n.type] || iconConfig.info;

  return (
    <div className="p-6 flex justify-between items-start transition-all hover:bg-gray-50/80 group relative">
      {n.status === "new" && (
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-600 rounded-r-full" />
      )}
      <div className="flex gap-5">
        <div 
          onClick={onRead}
          className={`${config.bg} ${config.text} p-3 rounded-2xl h-fit shadow-sm cursor-pointer hover:scale-105 transition-transform`}
        >
          {React.cloneElement(config.icon, { size: 22 })}
        </div>
        <div className="space-y-1">
          <div className="flex items-center gap-3">
            <h4 className={`font-bold text-gray-900 ${n.status === 'new' ? 'text-lg' : 'text-base'}`}>{n.title}</h4>
            {n.status === "new" && <span className="flex h-2 w-2 rounded-full bg-blue-600 animate-pulse" />}
          </div>
          <p className="text-gray-600 text-sm leading-relaxed max-w-2xl">{n.message}</p>
          <div className="flex items-center gap-4 pt-2">
            <div className="flex items-center gap-1.5 text-[11px] font-bold text-gray-400 uppercase tracking-tight"><MapPin size={12} /> {n.location}</div>
            <div className="flex items-center gap-1.5 text-[11px] font-bold text-gray-400 uppercase tracking-tight"><Clock size={12} /> {n.time_ago || n.time}</div>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <button onClick={onDelete} className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors"><Trash2 size={18} /></button>
        <button className="p-2 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-xl transition-colors"><MoreVertical size={18} /></button>
      </div>
    </div>
  );
}