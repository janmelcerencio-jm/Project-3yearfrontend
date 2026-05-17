// Notifications.jsx
import React, { useState } from "react";
import { FaBell } from "react-icons/fa";

const Notifications = () => {
  const [notifications, setNotifications] = useState([
    { id: 1, message: "Next collection: Zone 2, March 6, 8:00 AM", read: false },
    { id: 2, message: "Missed pickup reported in your area", read: false },
    { id: 3, message: "New recycling campaign starts March 10", read: true },
  ]);

  const markAsRead = (id) => {
    setNotifications(notifications.map(n => n.id === id ? {...n, read: true} : n));
  };

  return (
    <div className="bg-white shadow rounded-lg p-4 mb-6">
      <h2 className="text-xl font-semibold mb-4 flex items-center gap-2"><FaBell /> Notifications</h2>
      <ul className="space-y-2">
        {notifications.map((notif) => (
          <li key={notif.id} className={`border px-3 py-2 rounded flex justify-between items-center ${notif.read ? "bg-gray-100" : "bg-gray-200"}`}>
            <span>{notif.message}</span>
            {!notif.read && (
              <button onClick={() => markAsRead(notif.id)} className="text-blue-500 text-sm hover:underline">
                Mark as read
              </button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Notifications;