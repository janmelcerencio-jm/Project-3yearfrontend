// ResidentDash.jsx
import React, { useState } from "react";
import { FaTrash, FaExclamationCircle, FaBell, FaRecycle, FaEnvelope } from "react-icons/fa";

const ResidentDash = () => {
  // Dummy data
  const [notifications, setNotifications] = useState([
    { id: 1, message: "Next collection: Zone 2, March 5, 8:00 AM", read: false },
    { id: 2, message: "Missed pickup reported in your area", read: false },
    { id: 3, message: "New recycling campaign starts March 10", read: true },
  ]);

  const [schedule] = useState([
    { day: "Monday", time: "8:00 AM", zone: "Zone 2" },
    { day: "Thursday", time: "8:00 AM", zone: "Zone 2" },
  ]);

  const markAsRead = (id) => {
    setNotifications(notifications.map(n => n.id === id ? {...n, read: true} : n));
  };

  return (
    <div className="p-6 w-full">
      <h1 className="text-2xl font-bold mb-6">Resident Dashboard</h1>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-green-500 text-white rounded-lg p-4 shadow flex flex-col items-center">
          <FaTrash className="text-3xl mb-2" />
          <p>Next Collection</p>
          <p className="text-xl font-bold">March 5, 8:00 AM</p>
        </div>
        <div className="bg-red-500 text-white rounded-lg p-4 shadow flex flex-col items-center">
          <FaExclamationCircle className="text-3xl mb-2" />
          <p>Missed Pickups</p>
          <p className="text-xl font-bold">1</p>
        </div>
        <div className="bg-blue-500 text-white rounded-lg p-4 shadow flex flex-col items-center">
          <FaEnvelope className="text-3xl mb-2" />
          <p>Pending Requests</p>
          <p className="text-xl font-bold">2</p>
        </div>
        <div className="bg-yellow-500 text-white rounded-lg p-4 shadow flex flex-col items-center">
          <FaRecycle className="text-3xl mb-2" />
          <p>Recycling Stats</p>
          <p className="text-xl font-bold">12 kg</p>
        </div>
      </div>

      {/* Upcoming Schedule */}
      <div className="bg-white shadow rounded-lg p-4 mb-6">
        <h2 className="text-xl font-semibold mb-4">Collection Schedule</h2>
        <ul className="space-y-2">
          {schedule.map((item, idx) => (
            <li key={idx} className="border px-3 py-2 rounded flex justify-between items-center">
              <span>{item.day} - {item.time}</span>
              <span className="text-gray-500">{item.zone}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Submit Request / Complaint */}
      <div className="bg-white shadow rounded-lg p-4 mb-6">
        <h2 className="text-xl font-semibold mb-4">Submit Request / Complaint</h2>
        <form className="grid grid-cols-1 gap-4">
          <input type="text" placeholder="Title" className="border px-2 py-1 rounded w-full" />
          <textarea placeholder="Description" className="border px-2 py-1 rounded w-full" rows="4" />
          <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 w-32">
            Submit
          </button>
        </form>
      </div>

      {/* Notifications */}
      <div className="bg-white shadow rounded-lg p-4">
        <h2 className="text-xl font-semibold mb-4">Notifications</h2>
        <ul className="space-y-2">
          {notifications.map((notif) => (
            <li key={notif.id} className={`border px-3 py-2 rounded flex justify-between items-center ${notif.read ? "bg-gray-100" : "bg-gray-200"}`}>
              <span>{notif.message}</span>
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
    </div>
  );
};

export default ResidentDash;