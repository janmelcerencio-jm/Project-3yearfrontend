// MyRoutes.jsx
import React, { useState } from "react";
import { FaCheckCircle, FaExclamationCircle, FaClock, FaExclamationTriangle } from "react-icons/fa";

const MyRoutes = () => {
  const [routes, setRoutes] = useState([
    { id: 1, zone: "Zone 1", time: "8:00 AM", address: "123 Main St", status: "pending" },
    { id: 2, zone: "Zone 2", time: "10:00 AM", address: "456 Oak Ave", status: "pending" },
    { id: 3, zone: "Zone 3", time: "1:00 PM", address: "789 Pine Rd", status: "completed" },
    { id: 4, zone: "Zone 4", time: "3:00 PM", address: "101 Maple St", status: "missed" },
  ]);

  const markCollected = (id) => {
    setRoutes(routes.map(r => r.id === id ? { ...r, status: "completed" } : r));
  };

  const reportIssue = (id) => {
    setRoutes(routes.map(r => r.id === id ? { ...r, status: "missed" } : r));
    alert("Issue reported for this route.");
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "pending":
        return <span className="bg-yellow-200 text-yellow-800 px-2 py-1 rounded flex items-center gap-1"><FaClock /> Pending</span>;
      case "completed":
        return <span className="bg-green-200 text-green-800 px-2 py-1 rounded flex items-center gap-1"><FaCheckCircle /> Completed</span>;
      case "missed":
        return <span className="bg-red-200 text-red-800 px-2 py-1 rounded flex items-center gap-1"><FaExclamationTriangle /> Missed</span>;
      default:
        return null;
    }
  };

  return (
    <div className="bg-white shadow rounded-lg p-4">
      <h2 className="text-xl font-semibold mb-4">My Routes</h2>
      <ul className="space-y-3">
        {routes.map((route) => (
          <li key={route.id} className="border px-3 py-3 rounded flex justify-between items-center">
            <div>
              <p className="font-semibold">{route.zone} - {route.time}</p>
              <p className="text-gray-600">{route.address}</p>
            </div>
            <div className="flex items-center gap-2">
              {getStatusBadge(route.status)}
              {route.status === "pending" && (
                <>
                  <button
                    onClick={() => markCollected(route.id)}
                    className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                  >
                    Mark Collected
                  </button>
                  <button
                    onClick={() => reportIssue(route.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                  >
                    Report Issue
                  </button>
                </>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MyRoutes;