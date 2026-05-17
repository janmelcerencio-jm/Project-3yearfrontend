// CollectorNotifications.jsx
import React, { useState } from "react";
import { FaBell, FaExclamationTriangle, FaInfoCircle, FaCheckCircle } from "react-icons/fa";

const CollectorNotifications = () => {
  const [notifications, setNotifications] = useState([
    { id: 1, message: "Missed pickup reported at Zone 2", type: "warning", read: false, date: "2026-03-05 08:30" },
    { id: 2, message: "Schedule change for Zone 3 tomorrow", type: "info", read: false, date: "2026-03-05 09:00" },
    { id: 3, message: "New urgent report from resident", type: "alert", read: true, date: "2026-03-05 07:45" },
  ]);

  const markAsRead = (id) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const getIcon = (type) => {
    switch(type) {
      case "warning": return <FaExclamationTriangle className="text-yellow-500" />;
      case "info": return <FaInfoCircle className="text-blue-500" />;
      case "alert": return <FaBell className="text-red-500" />;
      case "success": return <FaCheckCircle className="text-green-500" />;
      default: return <FaInfoCircle />;
    }
  };

  return (
    <div className="bg-white shadow rounded-lg p-4">
      <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
        <FaBell /> Notifications
      </h2>

      <ul className="space-y-2">
        {notifications.map((notif) => (
          <li
            key={notif.id}
            className={`border px-3 py-2 rounded flex justify-between items-center ${
              notif.read ? "bg-gray-100" : "bg-gray-200"
            }`}
          >
            <div className="flex items-center gap-2">
              {getIcon(notif.type)}
              <div>
                <p>{notif.message}</p>
                <p className="text-gray-500 text-sm">{notif.date}</p>
              </div>
            </div>
            {!notif.read && (
              <button
                onClick={() => markAsRead(notif.id)}
                className="text-blue-500 text-sm hover:underline"
              >
                Mark as read
              </button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CollectorNotifications;