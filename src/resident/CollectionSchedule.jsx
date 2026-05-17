// CollectionSchedule.jsx
import React, { useState } from "react";
import { FaCheckCircle, FaExclamationCircle, FaClock } from "react-icons/fa";

const CollectionSchedule = () => {
  // Dummy data for resident's zone
  const [schedule] = useState([
    { day: "Monday", time: "8:00 AM", status: "upcoming" },
    { day: "Thursday", time: "8:00 AM", status: "upcoming" },
    { day: "Last Monday", time: "8:00 AM", status: "completed" },
    { day: "Last Thursday", time: "8:00 AM", status: "missed" },
  ]);

  const getStatusIcon = (status) => {
    switch (status) {
      case "upcoming":
        return <FaClock className="text-yellow-500" />;
      case "completed":
        return <FaCheckCircle className="text-green-500" />;
      case "missed":
        return <FaExclamationCircle className="text-red-500" />;
      default:
        return <FaClock />;
    }
  };

  return (
    <div className="p-6 w-full max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-6">Your Collection Schedule</h1>

      {/* Next Collection */}
      <div className="bg-blue-500 text-white rounded-lg p-4 mb-6 shadow flex items-center justify-between">
        <div>
          <p className="text-sm">Next Collection</p>
          <p className="text-xl font-bold">Monday, March 6 - 8:00 AM</p>
        </div>
        <FaClock className="text-3xl" />
      </div>

      {/* Weekly Schedule */}
      <div className="bg-white shadow rounded-lg p-4">
        <h2 className="text-xl font-semibold mb-4">Weekly Schedule</h2>
        <ul className="space-y-2">
          {schedule.map((item, idx) => (
            <li
              key={idx}
              className={`border px-3 py-2 rounded flex justify-between items-center ${
                item.status === "upcoming"
                  ? "bg-yellow-100"
                  : item.status === "completed"
                  ? "bg-green-100"
                  : "bg-red-100"
              }`}
            >
              <span>{item.day} - {item.time}</span>
              <span>{getStatusIcon(item.status)}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default CollectionSchedule;