// CollectorDash.jsx
import React, { useState } from "react";
import { FaMapMarkedAlt, FaCheckCircle, FaExclamationCircle, FaClock, FaBell, FaEnvelope } from "react-icons/fa";

const CollectorDash = () => {
  // Dummy data
  const [notifications, setNotifications] = useState([
    { id: 1, message: "Missed pickup reported at Zone 2", read: false },
    { id: 2, message: "Schedule change for Zone 3 tomorrow", read: false },
    { id: 3, message: "New urgent report from resident", read: true },
  ]);

  const [routes, setRoutes] = useState([
    { id: 1, zone: "Zone 1", time: "8:00 AM", status: "pending", address: "123 Main St" },
    { id: 2, zone: "Zone 2", time: "10:00 AM", status: "pending", address: "456 Oak Ave" },
    { id: 3, zone: "Zone 3", time: "1:00 PM", status: "pending", address: "789 Pine Rd" },
  ]);

  const markCollected = (id) => {
    setRoutes(routes.map(r => r.id === id ? { ...r, status: "completed" } : r));
  };

  const markNotificationAsRead = (id) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "pending": return <FaClock className="text-yellow-500" />;
      case "completed": return <FaCheckCircle className="text-green-500" />;
      case "missed": return <FaExclamationCircle className="text-red-500" />;
      default: return <FaClock />;
    }
  };

  return (
    <div className="p-6 w-full space-y-6">
      <h1 className="text-2xl font-bold mb-4">Collector Dashboard</h1>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-blue-500 text-white rounded-lg p-4 shadow flex flex-col items-center">
          <FaMapMarkedAlt className="text-3xl mb-2" />
          <p>Today's Routes</p>
          <p className="text-xl font-bold">{routes.length}</p>
        </div>
        <div className="bg-yellow-500 text-white rounded-lg p-4 shadow flex flex-col items-center">
          <FaClock className="text-3xl mb-2" />
          <p>Pending Pickups</p>
          <p className="text-xl font-bold">{routes.filter(r => r.status === "pending").length}</p>
        </div>
        <div className="bg-green-500 text-white rounded-lg p-4 shadow flex flex-col items-center">
          <FaCheckCircle className="text-3xl mb-2" />
          <p>Completed Pickups</p>
          <p className="text-xl font-bold">{routes.filter(r => r.status === "completed").length}</p>
        </div>
        <div className="bg-red-500 text-white rounded-lg p-4 shadow flex flex-col items-center">
          <FaExclamationCircle className="text-3xl mb-2" />
          <p>Missed Pickups</p>
          <p className="text-xl font-bold">{routes.filter(r => r.status === "missed").length}</p>
        </div>
      </div>

      {/* Assigned Routes */}
      <div className="bg-white shadow rounded-lg p-4">
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2"><FaMapMarkedAlt /> Assigned Routes</h2>
        <ul className="space-y-2">
          {routes.map((route) => (
            <li key={route.id} className={`border px-3 py-2 rounded flex justify-between items-center ${
              route.status === "completed" ? "bg-green-100" :
              route.status === "pending" ? "bg-yellow-100" : "bg-red-100"
            }`}>
              <div>
                <p className="font-semibold">{route.zone} - {route.time}</p>
                <p className="text-gray-600">{route.address}</p>
              </div>
              {route.status === "pending" && (
                <button onClick={() => markCollected(route.id)} className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600">
                  Mark as Collected
                </button>
              )}
              {route.status === "completed" && getStatusIcon("completed")}
              {route.status === "missed" && getStatusIcon("missed")}
            </li>
          ))}
        </ul>
      </div>

      {/* Notifications */}
      <div className="bg-white shadow rounded-lg p-4">
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2"><FaBell /> Notifications</h2>
        <ul className="space-y-2">
          {notifications.map((notif) => (
            <li key={notif.id} className={`border px-3 py-2 rounded flex justify-between items-center ${notif.read ? "bg-gray-100" : "bg-gray-200"}`}>
              <span>{notif.message}</span>
              {!notif.read && (
                <button onClick={() => markNotificationAsRead(notif.id)} className="text-blue-500 text-sm hover:underline">
                  Mark as read
                </button>
              )}
            </li>
          ))}
        </ul>
      </div>

      {/* Submit Report */}
      <div className="bg-white shadow rounded-lg p-4">
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2"><FaEnvelope /> Submit Report / Issue</h2>
        <form className="grid grid-cols-1 gap-4">
          <input type="text" placeholder="Title" className="border px-2 py-1 rounded w-full" />
          <textarea placeholder="Description / Issue" className="border px-2 py-1 rounded w-full" rows="4" />
          <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 w-32">Submit</button>
        </form>
      </div>
    </div>
  );
};

export default CollectorDash;