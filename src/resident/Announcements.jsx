// Announcements.jsx
import React, { useState } from "react";
import { FaBullhorn } from "react-icons/fa";

const Announcements = () => {
  const [announcements] = useState([
    { id: 1, title: "Community Cleanup Drive", date: "March 8", content: "Join us for the barangay cleanup drive at 7:00 AM." },
    { id: 2, title: "Recycling Awareness Program", date: "March 12", content: "Attend the recycling workshop at the community hall." },
  ]);

  return (
    <div className="bg-white shadow rounded-lg p-4 mb-6">
      <h2 className="text-xl font-semibold mb-4 flex items-center gap-2"><FaBullhorn /> Announcements</h2>
      <ul className="space-y-2">
        {announcements.map((ann) => (
          <li key={ann.id} className="border px-3 py-2 rounded">
            <p className="font-semibold">{ann.title} <span className="text-gray-500 text-sm">({ann.date})</span></p>
            <p className="text-gray-700">{ann.content}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Announcements;